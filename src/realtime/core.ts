import { A13nError, isRecord, UnexpectedResponseError } from "../errors.js";
import type { RealtimeSessionTicket, Run } from "../public-models.js";
import type { WaitOptions } from "../resources/interaction.js";
import { abortable } from "../transport.js";

export function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

export type RealtimeEvent =
  | { type: "accepted"; run_id: string; thread_id: string; session_id: string }
  | {
      type: "ready";
      accepts_text: boolean;
      supports_interruption: boolean;
      audio_input_hz?: number;
      audio_output_hz?: number;
    }
  | { type: "sealed"; run_id: string; status: string; reason?: string }
  | { type: "answer"; sdp: string }
  | {
      type: "approval_required";
      call_id: string;
      name: string;
      arguments: string;
    }
  | { type: "approval_expired"; call_id: string }
  | { type: "limit_warning"; remaining_seconds: number }
  | {
      type: "transcript";
      message_id: string;
      role: string;
      text: string;
      final: boolean;
    }
  | { type: "playback_position"; offset: number }
  | {
      type:
        | "barge_in"
        | "interrupted"
        | "playback_start"
        | "playback_end"
        | "input_discontinuity";
    }
  | { type: "draining"; code: string }
  | { type: "ending"; reason: string }
  | { type: "error"; message: string; code?: string; recoverable?: boolean }
  | { type: "pcm"; pcm: ArrayBuffer }
  | { type: "unknown"; eventType: string; raw: Record<string, unknown> };
type Ready = Extract<RealtimeEvent, { type: "ready" }>;
export interface RealtimeConnectOptions extends WaitOptions {
  /** Defaults to the standard WebSocket constructor. Useful for non-browser hosts and tests. */
  webSocket?: (url: string, protocols: string[]) => WebSocket;
  /** Opening and control-ready deadline, in milliseconds. */
  handshakeTimeoutMs?: number;
}
export interface RealtimeMethods {
  connect(
    ticket: RealtimeSessionTicket,
    options?: RealtimeConnectOptions,
  ): Promise<RealtimeConnection>;
}
export interface RealtimeConnection extends AsyncIterable<RealtimeEvent> {
  readonly runId: string;
  readonly threadId: string;
  readonly sessionId: string;
  readonly ready: Ready;
  readonly closed: Promise<void>;
  sendAudio(pcm: ArrayBuffer | Uint8Array): void;
  commitAudio(): void;
  input(
    text: string,
    assetIds?: readonly string[],
    options?: { respond?: boolean },
  ): void;
  interrupt(playedBytes?: number): void;
  approve(callId: string, approve: boolean): void;
  stop(options?: WaitOptions): Promise<Run>;
  close(): void;
  result(options?: WaitOptions): Promise<Run>;
}
const eventTypes = new Set([
  "accepted",
  "ready",
  "sealed",
  "answer",
  "approval_required",
  "approval_expired",
  "limit_warning",
  "transcript",
  "playback_position",
  "barge_in",
  "interrupted",
  "playback_start",
  "playback_end",
  "input_discontinuity",
  "draining",
  "ending",
  "error",
]);
function eventOf(data: unknown): RealtimeEvent {
  if (data instanceof ArrayBuffer) return { type: "pcm", pcm: data };
  if (typeof data !== "string")
    throw new UnexpectedResponseError("Expected PCM16LE or Realtime JSON.");
  let event: unknown;
  try {
    event = JSON.parse(data);
  } catch {
    throw new UnexpectedResponseError("Invalid Realtime JSON frame.");
  }
  if (!isRecord(event) || typeof event.type !== "string")
    throw new UnexpectedResponseError("Realtime event has no type.");
  return eventTypes.has(event.type)
    ? (event as RealtimeEvent)
    : { type: "unknown", eventType: event.type, raw: event };
}

interface BrowserNegotiation {
  offer: string;
  answer(sdp: string): Promise<void>;
}
export async function connectTransport(
  serviceUrl: string,
  ticket: RealtimeSessionTicket,
  readRun: (id: string, options?: WaitOptions) => Promise<Run>,
  options: RealtimeConnectOptions = {},
  webrtc?: BrowserNegotiation,
): Promise<RealtimeConnection> {
  const base = new URL(serviceUrl);
  const url = new URL(ticket.websocket_path, base.origin);
  const prefix = base.pathname.replace(/\/$/, "");
  if (prefix && url.pathname.startsWith("/api/v1/"))
    url.pathname = prefix + url.pathname;
  if (
    url.origin !== base.origin ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    ticket.subprotocol !== "a13n.realtime.v1"
  )
    throw new UnexpectedResponseError(
      "Realtime ticket has an invalid Service WebSocket path or protocol.",
    );
  // Same-origin validation happens before the ticket is handed to the socket factory.
  url.protocol = base.protocol === "https:" ? "wss:" : "ws:";
  const signal = options.signal;
  signal?.throwIfAborted();
  const handshake = AbortSignal.timeout(options.handshakeTimeoutMs ?? 30_000);
  const deadline = signal ? AbortSignal.any([signal, handshake]) : handshake;
  const socket = (
    options.webSocket ?? ((url, protocols) => new WebSocket(url, protocols))
  )(url.href, ["a13n.realtime.v1", ticket.ticket]);
  socket.binaryType = "arraybuffer";
  let accepted = false;
  let answered = false;
  let isClosed = false;
  let consumed = false;
  let failure: unknown;
  let ready!: Ready;
  let waiting: (() => void) | undefined;
  const queue: RealtimeEvent[] = [];
  const opening = deferred<Ready>();
  const closed = deferred<void>();
  const ended = deferred<void>();
  const abort = () => finish(signal?.reason);
  const finish = (error?: unknown) => {
    if (isClosed) return;
    isClosed = true;
    failure = error;
    signal?.removeEventListener("abort", abort);
    if (!ready)
      opening.reject(
        error ??
          new UnexpectedResponseError("Realtime closed before becoming ready."),
      );
    closed.resolve();
    ended.resolve();
    waiting?.();
    if (socket.readyState < 2) socket.close();
  };
  const send = (value: object | ArrayBuffer | Uint8Array) => {
    if (socket.readyState !== 1 || isClosed)
      throw new UnexpectedResponseError("Realtime socket is not open.");
    if (value instanceof ArrayBuffer) socket.send(value);
    else if (value instanceof Uint8Array) socket.send(new Uint8Array(value));
    else socket.send(JSON.stringify(value));
  };
  signal?.addEventListener("abort", abort, { once: true });
  socket.addEventListener("open", () => {
    if (webrtc)
      try {
        send({ type: "offer", sdp: webrtc.offer });
      } catch (error) {
        finish(error);
      }
  });
  socket.addEventListener("error", () =>
    finish(
      new A13nError(
        "Realtime socket failed. Verify that Service is reachable and use a fresh ticket to reconnect.",
        "connection",
      ),
    ),
  );
  socket.addEventListener("close", () => finish());
  // Await answer application before a queued ready frame is observed.
  let handling = Promise.resolve();
  socket.addEventListener("message", ({ data }: MessageEvent<unknown>) => {
    handling = handling
      .then(async () => {
        if (isClosed) return;
        const event = eventOf(data);
        if (event.type === "accepted") {
          if (
            event.run_id !== ticket.run_id ||
            event.thread_id !== ticket.thread_id
          )
            throw new UnexpectedResponseError(
              "Realtime acknowledged a different Run.",
            );
          accepted = true;
        } else if (event.type === "answer" && webrtc) {
          if (!accepted || typeof event.sdp !== "string")
            throw new UnexpectedResponseError(
              "Unexpected Realtime SDP answer.",
            );
          await webrtc.answer(event.sdp);
          answered = true;
        } else if (event.type === "ready") {
          if (!accepted || (webrtc && !answered))
            throw new UnexpectedResponseError(
              "Realtime sent ready before completing the handshake.",
            );
          ready = event;
          opening.resolve(event);
        } else if (event.type === "sealed" && event.run_id === ticket.run_id)
          ended.resolve();
        else if (event.type === "error" && !event.recoverable && !ready)
          throw new A13nError(
            event.message,
            "unexpected_response",
            null,
            event.code ?? null,
          );
        if (queue.length >= 512)
          throw new UnexpectedResponseError(
            "Realtime event buffer overflow. Consume events as they arrive.",
          );
        queue.push(event);
        waiting?.();
      })
      .catch(finish);
  });
  try {
    await abortable(opening.promise, deadline);
  } catch (error) {
    finish(error);
    throw error;
  }
  async function result(wait: WaitOptions = {}): Promise<Run> {
    const timeoutMs = wait.timeoutMs ?? options.timeoutMs ?? 300_000;
    const timeout = AbortSignal.timeout(timeoutMs);
    const start = Date.now();
    const signal = AbortSignal.any([
      timeout,
      ...(options.signal ? [options.signal] : []),
      ...(wait.signal ? [wait.signal] : []),
    ]);
    await abortable(ended.promise, signal);
    return readRun(ticket.run_id, {
      ...options,
      ...wait,
      signal,
      timeoutMs: Math.max(0, timeoutMs - (Date.now() - start)),
    });
  }
  return {
    runId: ticket.run_id,
    threadId: ticket.thread_id,
    sessionId: ticket.session_id,
    ready,
    closed: closed.promise,
    sendAudio(pcm) {
      if (webrtc) throw new TypeError("WebRTC carries audio via media tracks.");
      send(pcm);
    },
    commitAudio() {
      send({ type: "audio_commit" });
    },
    input(text, assetIds = [], fields = {}) {
      send({
        type: "input",
        text,
        asset_ids: assetIds,
        respond: fields.respond ?? true,
      });
    },
    interrupt(playedBytes = 0) {
      send({ type: "interrupt", played_bytes: playedBytes });
    },
    approve(callId, approve) {
      send({ type: "approval", call_id: callId, approve });
    },
    async stop(wait) {
      if (!isClosed) send({ type: "stop" });
      return result(wait);
    },
    close() {
      finish();
    },
    result,
    async *[Symbol.asyncIterator]() {
      if (consumed)
        throw new TypeError("A Realtime connection has one event consumer.");
      consumed = true;
      try {
        while (queue.length || !isClosed) {
          if (queue.length) yield queue.shift()!;
          else
            await new Promise<void>((resolve) => {
              waiting = resolve;
            });
        }
        if (failure !== undefined) throw failure;
      } finally {
        waiting = undefined;
        finish();
      }
    },
  };
}
