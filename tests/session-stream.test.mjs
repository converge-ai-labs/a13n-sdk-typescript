import assert from "node:assert/strict";
import test from "node:test";
import {
  Client,
  UnexpectedResponseError,
  asTextMessage,
  isTextCitationsEvent,
} from "../dist/index.js";

const ids = { thread_id: "thread", run_id: "run" };
const delta = (event, sequence = 1) => ({
  ...ids,
  event,
  attempt: 1,
  sequence,
  item: null,
});
const sse = (type, data) =>
  `event: ${type}\r\ndata: ${JSON.stringify(data)}\r\n\r\n`;
const citations = {
  type: "CUSTOM",
  name: "a13n.text_citations",
  value: {
    ...ids,
    sequence: 1,
    occurred_at: "2026-01-01T00:00:00Z",
    event: {
      message_id: "msg",
      citations: [
        { sources: [{ kind: "web", url: "https://source.invalid" }] },
      ],
    },
  },
};
const encoded = JSON.stringify(citations);
const fragment = (index, data) => ({
  type: "CUSTOM",
  name: "a13n.stream.fragment",
  value: { id: "assembly", index, count: 2, data },
});
const response = (source) =>
  new Response(
    new ReadableStream({
      start(controller) {
        const bytes = new TextEncoder().encode(source);
        for (let at = 0; at < bytes.length; at += 7)
          controller.enqueue(bytes.slice(at, at + 7));
        controller.close();
      },
    }),
    {
      headers: {
        "Content-Type": "text/event-stream",
        "X-Request-ID": "session-read",
      },
    },
  );
const clientWith = (fetch) =>
  Client.public("https://service.invalid", { fetch, maxRetries: 0 });

test("all eight Session frame envelopes preserve service data, assemble citations, and preserve future AG-UI events", async () => {
  const accepted = [
    [
      "thread",
      {
        thread: { id: "thread" },
        current_run: null,
        last_run: null,
        entries: [],
      },
    ],
    ["items", { ...ids, first: 1, complete: false, items: [] }],
    ["delta", delta(fragment(0, encoded.slice(0, 30)))],
    ["delta", delta(fragment(1, encoded.slice(30)), 2)],
    ["delta", delta({ type: "FUTURE_TYPE", future: 1 }, 3)],
    ["gap", ids],
    ["interactions", { thread_id: "thread", requests: [] }],
    ["app_ready", { ...ids, apps: [] }],
    [
      "schedule",
      {
        session_id: "session",
        schedule_id: "schedule",
        configuration: {},
        progress: {},
      },
    ],
    [
      "occurrence",
      {
        session_id: "session",
        schedule_id: "schedule",
        occurrence: { id: "occurrence", status: "submitted" },
      },
    ],
  ];
  const client = clientWith(async (request) => {
    assert.equal(
      new URL(request.url).pathname,
      "/api/v1/sessions/session/stream",
    );
    assert.equal(request.headers.get("last-event-id"), null);
    return response(
      `event: future\r\ndata: not-json\r\n\r\n${accepted.map(([type, value]) => sse(type, value)).join("")}`,
    );
  });
  const seen = await Array.fromAsync(client.sessions("session").stream());
  assert.deepEqual(
    seen.map((frame) => frame.type),
    [
      "thread",
      "items",
      "delta",
      "delta",
      "delta",
      "gap",
      "interactions",
      "app_ready",
      "schedule",
      "occurrence",
    ],
  );
  assert.deepEqual(seen[2].data.event, fragment(0, encoded.slice(0, 30)));
  assert.equal(isTextCitationsEvent(seen[3].data.event), true);
  assert.deepEqual(seen[3].data.event, citations);
  assert.deepEqual(seen[4].data.event, {
    type: "UNKNOWN",
    eventType: "FUTURE_TYPE",
    raw: { type: "FUTURE_TYPE", future: 1 },
  });
  const message = asTextMessage({
    id: "msg",
    kind: "text_message",
    content: { text: "hi", citations: citations.value.event.citations },
  });
  assert.equal(message.citations[0].sources[0].url, "https://source.invalid");
  assert.equal(
    Object.hasOwn(JSON.parse(JSON.stringify(message)), "citations"),
    false,
  );
});

const occurrenceFrame = (occurrence) => ({
  session_id: "session",
  schedule_id: "schedule",
  occurrence,
});

test("Session stream preserves a future occurrence status and continues on the same connection", async () => {
  const occurrence = occurrenceFrame({ id: "occurrence", status: "deferred" });
  const client = clientWith(async () =>
    response(sse("occurrence", occurrence) + sse("gap", ids)),
  );
  assert.deepEqual(await Array.fromAsync(client.sessions("session").stream()), [
    { type: "occurrence", data: occurrence },
    { type: "gap", data: ids },
  ]);
});

for (const [label, occurrence] of [
  ["missing status", { id: "occurrence" }],
  ["empty status", { id: "occurrence", status: "" }],
  ["non-string status", { id: "occurrence", status: 123 }],
  ["non-object occurrence", null],
])
  test(`Session stream rejects occurrence with ${label} even with reconnect enabled`, async () => {
    const client = clientWith(async () =>
      response(sse("occurrence", occurrenceFrame(occurrence))),
    );
    await assert.rejects(
      client.sessions("session").stream({ reconnect: true }).next(),
      {
        name: "UnexpectedResponseError",
        message: "Invalid Session occurrence frame.",
      },
    );
  });

test("a Session snapshot needs no continuation and preserves a patch even without its earlier AG-UI fragment", async () => {
  let connections = 0;
  const client = clientWith(async (request) => {
    connections++;
    assert.equal(request.headers.get("Last-Event-ID"), null);
    if (connections > 1) return response(sse("gap", ids));
    return response(
      sse("items", {
        ...ids,
        first: 1,
        complete: false,
        items: [],
      }) +
        sse("delta", {
          ...delta(fragment(1, encoded.slice(30)), 2),
          item: {
            changes: [
              { op: "update", id: "item", fields: { state: "waiting" } },
            ],
          },
        }),
    );
  });
  const stream = client.sessions("session").stream({ reconnect: true });
  assert.equal((await stream.next()).value.type, "items");
  const patch = (await stream.next()).value.data;
  assert.equal(patch.event.name, "a13n.stream.fragment");
  assert.equal(patch.item.changes[0].fields.state, "waiting");
  assert.equal((await stream.next()).value.type, "snapshot_reset");
  assert.equal((await stream.next()).value.type, "gap");
  assert.equal(connections, 2);
  await stream.return();
});

test("malformed Session envelopes, explicit SSE IDs and legacy ItemRef values cannot look like valid domain events", async () => {
  for (const raw of [
    sse("gap", { run_id: "run" }),
    "id: 1\r\n" + sse("gap", ids),
    sse("delta", {
      ...delta(fragment(1, "bad")),
      item: { id: "legacy", state: "in_progress" },
    }),
    sse("delta", {
      ...delta({ type: "FUTURE_EVENT" }),
      item: { changes: [{ op: "create", item: { id: "incomplete" } }] },
    }),
    sse("delta", {
      ...delta({ type: "FUTURE_EVENT" }),
      item: {
        changes: [{ op: "update", id: "item", fields: { state: "invalid" } }],
      },
    }),
  ]) {
    const client = clientWith(async () => response(raw));
    await assert.rejects(
      client.sessions("s").stream({ reconnect: true }).next(),
      UnexpectedResponseError,
    );
  }
});
