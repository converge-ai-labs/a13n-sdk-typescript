import assert from "node:assert/strict";
import test from "node:test";
import { Client, UnexpectedResponseError } from "../dist/index.js";
import { connect as connectBrowser } from "../dist/realtime/browser.js";
import { overlaySnapshots } from "./fixtures/desktop-overlay.mjs";

const ready = {
  type: "ready",
  accepts_text: true,
  supports_interruption: true,
  audio_input_hz: 16000,
  audio_output_hz: 24000,
};
const accepted = {
  type: "accepted",
  run_id: "run",
  thread_id: "thread",
  session_id: "session",
};
const ticket = {
  run_id: "run",
  thread_id: "thread",
  session_id: "session",
  websocket_path: "/api/v1/workspaces/w/realtime",
  subprotocol: "a13n.realtime.v1",
  ticket: "single-use",
  ice_servers: [
    { urls: ["stun:example.invalid"], username: null, credential: null },
  ],
};
class Socket extends EventTarget {
  readyState = 0;
  sent = [];
  open() {
    this.readyState = 1;
    this.dispatchEvent(new Event("open"));
  }
  frame(data) {
    this.dispatchEvent(
      new MessageEvent("message", {
        data: data instanceof ArrayBuffer ? data : JSON.stringify(data),
      }),
    );
  }
  send(data) {
    this.sent.push(typeof data === "string" ? JSON.parse(data) : data);
  }
  close() {
    this.readyState = 3;
    this.dispatchEvent(new Event("close"));
  }
}
function service(read = () => {}) {
  return Client.public("https://service.invalid/deployment", {
    maxRetries: 0,
    fetch: async (request) => {
      const path = new URL(request.url).pathname;
      if (path.endsWith("realtime")) {
        assert.equal(new URL(request.url).searchParams.get("agent_id"), "a");
        return Response.json({ realtime: true });
      }
      if (path.endsWith("realtime/sessions")) {
        assert.equal((await request.json()).agent_id, "a");
        return Response.json(ticket, { status: 201 });
      }
      read(request);
      assert.ok(path.endsWith("/runs/run"));
      return Response.json({
        id: "run",
        thread_id: "thread",
        status: "completed",
        output: "final",
        version: 1,
        pending: null,
      });
    },
  });
}

test("Realtime presents ticket subprotocol, receives PCM, sends controls and reads the durable seal on socket loss", async () => {
  const requests = [];
  const client = service((request) => requests.push(request));
  assert.equal(
    (await client.realtime.availability({ agentId: "a" })).realtime,
    true,
  );
  const session = await client.realtime.createSession({ agent_id: "a" });
  const socket = new Socket();
  const conn = await client.realtime.connect(session, {
    webSocket: (url, protocols) => {
      assert.equal(
        url,
        "wss://service.invalid/deployment/api/v1/workspaces/w/realtime",
      );
      assert.deepEqual(protocols, ["a13n.realtime.v1", "single-use"]);
      queueMicrotask(() => {
        socket.open();
        socket.frame(accepted);
        socket.frame({ ...ready, audio_hz: 24000 });
        socket.frame(new Uint8Array([0, 1, 2, 3]).buffer);
      });
      return socket;
    },
  });
  assert.equal(conn.runId, "run");
  const frames = conn[Symbol.asyncIterator]();
  assert.equal((await frames.next()).value.type, "accepted");
  assert.deepEqual((await frames.next()).value, { ...ready, audio_hz: 24000 });
  assert.deepEqual(
    new Uint8Array((await frames.next()).value.pcm),
    new Uint8Array([0, 1, 2, 3]),
  );
  conn.sendAudio(new Uint8Array([1, 2]));
  conn.input("hello", ["asset"]);
  conn.interrupt(144);
  const result = conn.stop({ timeoutMs: 1000 });
  socket.close(); // no `sealed` receipt
  assert.equal((await result).text, "final");
  assert.deepEqual(socket.sent, [
    new Uint8Array([1, 2]),
    { type: "input", text: "hello", asset_ids: ["asset"], respond: true },
    { type: "interrupt", played_bytes: 144 },
    { type: "stop" },
  ]);
  assert.equal(requests.length, 1);
});

test("Realtime delivers desktop overlays as typed server frames between other messages", async () => {
  const client = service();
  const socket = new Socket();
  const connection = await client.realtime.connect(ticket, {
    webSocket: () => {
      queueMicrotask(() => {
        socket.open();
        socket.frame(accepted);
        socket.frame({ ...ready, audio_hz: 24000 });
      });
      return socket;
    },
  });
  try {
    const events = connection[Symbol.asyncIterator]();
    await events.next();
    await events.next();
    for (const snapshot of overlaySnapshots) {
      const frame = { type: "desktop_overlay", snapshot };
      socket.frame(frame);
      assert.deepEqual((await events.next()).value, frame);
    }
  } finally {
    connection.close();
    client.close();
  }
});

test("Realtime rejects the wrong ready variant before opening the PCM connection", async () => {
  const client = service();
  const socket = new Socket();
  await assert.rejects(
    client.realtime.connect(ticket, {
      webSocket: () => {
        queueMicrotask(() => {
          socket.open();
          socket.frame(accepted);
          socket.frame({ ...ready, transport: "webrtc" });
        });
        return socket;
      },
    }),
    /Invalid Realtime ready frame/,
  );
  assert.equal(socket.readyState, 3);
  client.close();
});

test("rejects hostile ticket path before sending or constructing a socket", async () => {
  const client = service();
  await assert.rejects(
    client.realtime.connect(
      { ...ticket, websocket_path: "https://other.invalid/redirect" },
      { webSocket: () => assert.fail("socket factory called") },
    ),
    UnexpectedResponseError,
  );
});

test("browser WebRTC waits for answer and media readiness; caller-owned audio and control frames remain independent", async () => {
  const client = service();
  const order = [];
  const socket = new Socket();
  const peer = new (class extends EventTarget {
    connectionState = "new";
    iceGatheringState = "complete";
    addTransceiver(type, init) {
      assert.equal(type, "audio");
      assert.equal(init.direction, "recvonly");
    }
    async createOffer() {
      order.push("offer");
      return { type: "offer", sdp: "offer-sdp" };
    }
    async setLocalDescription(offer) {
      this.localDescription = offer;
    }
    async setRemoteDescription(answer) {
      assert.deepEqual(answer, { type: "answer", sdp: "wire-answer" });
      order.push("answer");
      queueMicrotask(() => {
        this.connectionState = "connected";
        this.dispatchEvent(new Event("connectionstatechange"));
      });
    }
    close() {
      this.connectionState = "closed";
    }
  })();
  const connection = await connectBrowser(client, ticket, {
    peerConnection(configuration) {
      assert.deepEqual(configuration.iceServers, [
        { urls: ["stun:example.invalid"] },
      ]);
      return peer;
    },
    webSocket() {
      queueMicrotask(() => {
        socket.open();
        assert.deepEqual(socket.sent[0], { type: "offer", sdp: "offer-sdp" });
        socket.frame(accepted);
        socket.frame({ type: "answer", sdp: "wire-answer" });
        socket.frame({ ...ready, transport: "webrtc" });
      });
      return socket;
    },
  });
  assert.deepEqual(order, ["offer", "answer"]);
  assert.equal(connection.peer.connectionState, "connected");
  assert.throws(
    () => connection.sendAudio(new Uint8Array([0, 0])),
    /media tracks/,
  );
  socket.frame({ type: "sealed", run_id: "run", status: "completed" });
  assert.equal(
    (await connection.result({ timeoutMs: 1000 })).status,
    "completed",
  );
  client.close();
  await connection.closed;
  assert.equal(socket.readyState, 3);
  assert.equal(peer.connectionState, "closed");
});

test("closing the client interrupts WebRTC before its offer resolves", async () => {
  const client = service();
  const peer = new (class extends EventTarget {
    addTransceiver() {}
    createOffer() {
      return new Promise(() => {});
    }
    close() {
      this.connectionState = "closed";
    }
  })();
  const opening = connectBrowser(client, ticket, {
    peerConnection: () => peer,
    webSocket: () => assert.fail("socket must not open"),
  });
  client.close();
  await assert.rejects(opening, { name: "AbortError" });
  assert.equal(peer.connectionState, "closed");
});
