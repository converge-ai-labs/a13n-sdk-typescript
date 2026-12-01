import { clientSignal, type Client } from "../client.js";
import { UnexpectedResponseError } from "../errors.js";
import type { RealtimeSessionTicket } from "../public-models.js";
import { abortable } from "../transport.js";
import {
  connectTransport,
  deferred,
  type RealtimeConnectOptions,
  type RealtimeConnection,
} from "./core.js";

export interface BrowserRealtimeOptions extends RealtimeConnectOptions {
  /** Caller-owned microphone input. Its tracks are not stopped by the SDK. */
  audio?: MediaStream;
  onTrack?: (event: RTCTrackEvent) => void;
  peerConnection?: (configuration: RTCConfiguration) => RTCPeerConnection;
}
export type BrowserRealtimeConnection = RealtimeConnection & {
  readonly peer: RTCPeerConnection;
};

/** Redeem a WebRTC ticket using the standard browser peer connection and a Service control socket. */
export async function connect(
  client: Client,
  ticket: RealtimeSessionTicket,
  options: BrowserRealtimeOptions = {},
): Promise<BrowserRealtimeConnection> {
  const signal = clientSignal(client, options.signal);
  signal.throwIfAborted();
  const peer = (
    options.peerConnection ?? ((config) => new RTCPeerConnection(config))
  )({
    iceServers: (ticket.ice_servers ?? []).map(
      ({ urls, username, credential }) => ({
        urls: typeof urls === "string" ? urls : [...urls],
        ...(username == null ? {} : { username }),
        ...(credential == null ? {} : { credential }),
      }),
    ),
  });
  let socket: RealtimeConnection | undefined;
  let connected: ReturnType<typeof waitForMedia> | undefined;
  const track = options.onTrack;
  if (track) peer.addEventListener("track", track);
  try {
    const tracks = options.audio?.getAudioTracks() ?? [];
    if (tracks.length)
      for (const track of tracks) peer.addTrack(track, options.audio!);
    else peer.addTransceiver("audio", { direction: "recvonly" });
    const offerDeadline = AbortSignal.any([
      signal,
      AbortSignal.timeout(10_000),
    ]);
    await abortable(
      (async () => {
        await peer.setLocalDescription(await peer.createOffer());
        await waitForIce(peer, offerDeadline);
      })(),
      offerDeadline,
    );
    const offer = peer.localDescription?.sdp;
    if (!offer)
      throw new UnexpectedResponseError("WebRTC offer contains no SDP.");
    const mediaDeadline = AbortSignal.timeout(
      options.handshakeTimeoutMs ?? 30_000,
    );
    connected = waitForMedia(peer, AbortSignal.any([signal, mediaDeadline]));
    void connected.promise.catch(() => {});
    socket = await connectTransport(
      client.serviceUrl,
      ticket,
      (id, wait) => client.runs(id).result(wait),
      { ...options, signal },
      {
        offer,
        answer: (sdp) => peer.setRemoteDescription({ type: "answer", sdp }),
      },
    );
    await Promise.race([
      connected.promise,
      socket.closed.then(() => {
        throw new UnexpectedResponseError(
          "Realtime closed before WebRTC media connected.",
        );
      }),
    ]);
    const closePeer = () => {
      if (track) peer.removeEventListener("track", track);
      peer.close();
    };
    void socket.closed.then(closePeer);
    return Object.assign(socket, { peer });
  } catch (error) {
    socket?.close();
    if (track) peer.removeEventListener("track", track);
    peer.close();
    throw error;
  } finally {
    connected?.close();
  }
}
function waitForIce(peer: RTCPeerConnection, signal: AbortSignal) {
  if (peer.iceGatheringState === "complete") return Promise.resolve();
  const ready = deferred<void>();
  const state = () => {
    if (peer.iceGatheringState === "complete") ready.resolve();
  };
  peer.addEventListener("icegatheringstatechange", state);
  return abortable(ready.promise, signal).finally(() =>
    peer.removeEventListener("icegatheringstatechange", state),
  );
}
function waitForMedia(peer: RTCPeerConnection, signal: AbortSignal) {
  const outcome = deferred<void>();
  const state = () => {
    if (peer.connectionState === "connected") outcome.resolve();
    if (peer.connectionState === "failed" || peer.connectionState === "closed")
      outcome.reject(
        new UnexpectedResponseError("WebRTC media failed to connect."),
      );
  };
  peer.addEventListener("connectionstatechange", state);
  state();
  return {
    promise: abortable(outcome.promise, signal),
    close: () => peer.removeEventListener("connectionstatechange", state),
  };
}
export type { RealtimeConnection, RealtimeEvent } from "./core.js";
