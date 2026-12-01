import assert from "node:assert/strict";
import test from "node:test";
import { Client, UnexpectedResponseError } from "../dist/index.js";
import { threadStream } from "../dist/streams/thread-stream.js";

const gap = 'event: gap\ndata: {"run_id":"run_one"}\n\n';
test("gap-only connections exhaust reconnect budget without a cursor advance", async () => {
  let calls = 0;
  const client = new Client({
    serviceUrl: "https://service.example",
    apiKey: "key",
    fetch: async (request) => {
      calls++;
      assert.equal(request.headers.get("Last-Event-ID"), "1-0");
      return new Response(gap, {
        headers: { "Content-Type": "text/event-stream" },
      });
    },
  });
  try {
    const stream = threadStream(
      async ({ query, ...options }) =>
        (
          await client.withRawResponse
            .threads("thread_one")
            .stream({ ...options, ...query })
        ).data,
      new AbortController().signal,
      { after: "1-0" },
    );
    for (let i = 0; i < 3; i++) {
      const value = (await stream.next()).value;
      assert.deepEqual(value, {
        cursor: null,
        frame: { type: "gap", data: { run_id: "run_one" } },
      });
    }
    await assert.rejects(stream.next(), UnexpectedResponseError);
    assert.equal(calls, 3);
  } finally {
    client.close();
  }
});

const frame = (type, id, data) =>
  `${id ? `id: ${id}\n` : ""}event: ${type}\ndata: ${JSON.stringify(data)}\n\n`;
const output = (type, id, sequence) =>
  frame(type, id, {
    run_id: "run_one",
    attempt: 1,
    sequence,
    ...(type === "delta"
      ? {
          event: {
            type: "TEXT_MESSAGE_CONTENT",
            messageId: "message_one",
            delta: "x",
          },
          item: null,
        }
      : {}),
  });
function fixture(fetch) {
  const client = new Client({
    serviceUrl: "https://service.example",
    apiKey: "key",
    fetch,
  });
  return {
    client,
    open: async ({ query, ...options }) =>
      (
        await client.withRawResponse
          .threads("thread_one")
          .stream({ ...options, ...query })
      ).data,
  };
}
const response = (text) =>
  new Response(text, { headers: { "Content-Type": "text/event-stream" } });

test("gap positions preserve absent, null and canonical recovery targets without cursor IDs", async () => {
  const cases = [
    {},
    { position: null },
    { position: "0-0" },
    { position: "12345678901234567890-99999999999999999999" },
  ];
  const { client, open } = fixture(async () =>
    response(
      cases
        .map((fields) => frame("gap", "", { run_id: "run_one", ...fields }))
        .join(""),
    ),
  );
  const stream = threadStream(open, new AbortController().signal);
  try {
    for (const fields of cases) {
      assert.deepEqual((await stream.next()).value, {
        cursor: null,
        frame: { type: "gap", data: { run_id: "run_one", ...fields } },
      });
    }
  } finally {
    await stream.return();
    client.close();
  }
});

test("malformed gap position and signal cursor are protocol errors", async () => {
  for (const position of [
    "01-2",
    "1-02",
    "-1-2",
    "1",
    "1-2-3",
    "100000000000000000000-0",
    12,
    {},
    true,
  ]) {
    const { client, open } = fixture(async () =>
      response(frame("gap", "", { run_id: "run_one", position })),
    );
    try {
      await assert.rejects(
        threadStream(open, new AbortController().signal).next(),
        UnexpectedResponseError,
      );
    } finally {
      client.close();
    }
  }
  const { client, open } = fixture(async () =>
    response(frame("gap", "9-0", { run_id: "run_one", position: "1-9" })),
  );
  try {
    await assert.rejects(
      threadStream(open, new AbortController().signal).next(),
      UnexpectedResponseError,
    );
  } finally {
    client.close();
  }
});

test("paired coverage query and applied-only Redis cursor survive reconnects without crossing gap/reset", async () => {
  const calls = [];
  const { client, open } = fixture(async (request) => {
    const url = new URL(request.url);
    calls.push({
      run: url.searchParams.get("run"),
      position: url.searchParams.get("position"),
      after: request.headers.get("Last-Event-ID"),
    });
    return response(
      calls.length === 1
        ? output("delta", "20-0", 6) +
            frame("gap", "", { run_id: "run_one", position: "1-9" }) +
            output("boundary", "21-0", 9) +
            frame("reset", "", { run_id: "run_one" })
        : frame("gap", "", { run_id: "run_one", position: null }),
    );
  });
  const options = { run: "run_one", position: "1-5", after: "19-0" };
  const stream = threadStream(open, new AbortController().signal, options);
  try {
    assert.equal((await stream.next()).value.cursor, "20-0");
    assert.equal(calls[0].after, "19-0");
    // Mutating caller options is not an applied snapshot or coverage advancement.
    options.position = "1-99";
    assert.equal((await stream.next()).value.frame.type, "gap");
    assert.equal((await stream.next()).value.cursor, "21-0");
    assert.equal((await stream.next()).value.frame.type, "reset");
    assert.equal((await stream.next()).value.frame.data.position, null);
    assert.deepEqual(calls, [
      { run: "run_one", position: "1-5", after: "19-0" },
      { run: "run_one", position: "1-5", after: "21-0" },
    ]);
  } finally {
    await stream.return();
    client.close();
  }
});

test("coverage reader rejects unpaired or noncanonical claims before opening HTTP", async () => {
  let calls = 0;
  const { client, open } = fixture(async () => {
    calls++;
    return response(gap);
  });
  try {
    for (const options of [
      { run: "run_one" },
      { position: "1-0" },
      { run: "run_one", position: "01-0" },
      { run: "run_one", position: "1-00" },
    ])
      await assert.rejects(
        threadStream(open, new AbortController().signal, options).next(),
        TypeError,
      );
    assert.equal(calls, 0);
  } finally {
    client.close();
  }
});

test("generated raw SSE forwards paired coverage and optional hint without SDK policy checks", async () => {
  const calls = [];
  const { client, open } = fixture(async (request) => {
    calls.push(request);
    return response(gap);
  });
  try {
    for (const options of [
      { query: { run: "run_one", position: "1-5" }, lastEventId: "19-0" },
      { query: { run: "run_one", position: "1-5" } },
      {},
    ]) {
      const raw = await open(options);
      await raw.close();
    }
    assert.deepEqual(
      calls.map((request) => [
        new URL(request.url).search,
        request.headers.get("Last-Event-ID"),
      ]),
      [
        ["?run=run_one&position=1-5", "19-0"],
        ["?run=run_one&position=1-5", null],
        ["", null],
      ],
    );
  } finally {
    client.close();
  }
});

test("delta requires nullable item and preserves backend ItemPatch with unknown child events", async () => {
  const event = {
    type: "CUSTOM",
    name: "app.example/unknown",
    value: { nested: [null, false, 0, ""] },
    subagentRunId: "native_child",
    messageId: "shared",
  };
  const cases = [
    null,
    {
      changes: [
        {
          op: "create",
          item: {
            id: "shared",
            kind: "tool_call",
            state: "in_progress",
            ordinal: 12,
            first_stream_id: "1-1",
            last_stream_id: "1-1",
            started_at: "2026-01-01T00:00:00Z",
            content: { tool_name: "local_review" },
          },
        },
      ],
    },
    {
      changes: [
        {
          op: "update",
          id: "shared",
          fields: { state: "waiting" },
          set: { arguments: "{}" },
        },
      ],
    },
    {
      changes: [
        {
          op: "update",
          id: "shared",
          append: [{ path: ["arguments"], text: "x" }],
          unset: ["tool_name"],
        },
      ],
    },
  ];
  const { client, open } = fixture(async () =>
    response(
      cases
        .map((item, index) =>
          frame("delta", `${100 + index}-0`, {
            run_id: "run_one",
            attempt: 1,
            sequence: index + 1,
            event,
            item,
          }),
        )
        .join(""),
    ),
  );
  const stream = threadStream(open, new AbortController().signal);
  try {
    for (const item of cases) {
      const data = (await stream.next()).value.frame.data;
      assert.deepEqual(data.event, event);
      assert.deepEqual(data.item, item);
    }
  } finally {
    await stream.return();
    client.close();
  }
  const missing = fixture(async () =>
    response(
      frame("delta", "200-0", {
        run_id: "run_one",
        attempt: 1,
        sequence: 1,
        event,
      }),
    ),
  );
  try {
    await assert.rejects(
      threadStream(missing.open, new AbortController().signal).next(),
      UnexpectedResponseError,
    );
  } finally {
    missing.client.close();
  }
});

test("malformed ItemPatch changes cannot yield a replay cursor", async () => {
  for (const changes of [
    [],
    [{ op: "create", item: { id: "incomplete" } }],
    [{ op: "update", id: "item", append: { path: ["text"], text: "x" } }],
    [{ op: "update", id: "item", append: [{ path: [], text: "x" }] }],
    [{ op: "update", id: "item", unset: [4] }],
  ]) {
    const { client, open } = fixture(async () =>
      response(
        frame("delta", "200-0", {
          run_id: "run_one",
          attempt: 1,
          sequence: 1,
          event: { type: "FUTURE_EVENT" },
          item: { changes },
        }),
      ),
    );
    try {
      await assert.rejects(
        threadStream(open, new AbortController().signal).next(),
        UnexpectedResponseError,
      );
    } finally {
      client.close();
    }
  }
});

test("a stream closed mid-frame reconnects with the last applied cursor without duplicates", async () => {
  const calls = [];
  const { client, open } = fixture(async (request) => {
    calls.push(request.headers.get("Last-Event-ID"));
    return response(
      calls.length === 1
        ? output("delta", "1-0", 1) +
            'id: 2-0\nevent: delta\ndata: {"run_id":"run_one","att'
        : output("delta", "2-0", 2) + output("boundary", "3-0", 2),
    );
  });
  const stream = threadStream(open, new AbortController().signal);
  try {
    const cursors = [];
    for (let i = 0; i < 3; i++)
      cursors.push((await stream.next()).value.cursor);
    assert.deepEqual(cursors, ["1-0", "2-0", "3-0"]);
    assert.deepEqual(calls, [null, "1-0"]);
  } finally {
    await stream.return();
    client.close();
  }
});

test("persistent mid-frame truncation exhausts the reconnect budget", async () => {
  const calls = [];
  const { client, open } = fixture(async (request) => {
    calls.push(request.headers.get("Last-Event-ID"));
    return response('id: 2-0\nevent: delta\ndata: {"run_id"');
  });
  try {
    await assert.rejects(
      threadStream(open, new AbortController().signal, { after: "1-0" }).next(),
      (error) =>
        error instanceof UnexpectedResponseError &&
        error.message === "The stream ended inside an SSE frame.",
    );
    assert.deepEqual(calls, ["1-0", "1-0", "1-0"]);
  } finally {
    client.close();
  }
});

const bytes = (...parts) =>
  new Response(
    new ReadableStream({
      start(controller) {
        for (const part of parts)
          controller.enqueue(
            typeof part === "string" ? new TextEncoder().encode(part) : part,
          );
        controller.close();
      },
    }),
    { headers: { "Content-Type": "text/event-stream" } },
  );

test("a stream closed inside a multi-byte character reconnects with the last cursor without duplicates", async () => {
  const calls = [];
  const emoji = new TextEncoder().encode("😀");
  const { client, open } = fixture(async (request) => {
    calls.push(request.headers.get("Last-Event-ID"));
    return calls.length === 1
      ? bytes(
          output("delta", "1-0", 1),
          'id: 2-0\nevent: delta\ndata: {"run_id":"run_one","note":"',
          emoji.slice(0, 2),
        )
      : bytes(output("delta", "2-0", 2), output("boundary", "3-0", 2));
  });
  const stream = threadStream(open, new AbortController().signal);
  try {
    const cursors = [];
    for (let i = 0; i < 3; i++)
      cursors.push((await stream.next()).value.cursor);
    assert.deepEqual(cursors, ["1-0", "2-0", "3-0"]);
    assert.deepEqual(calls, [null, "1-0"]);
  } finally {
    await stream.return();
    client.close();
  }
});

test("genuinely invalid UTF-8 is a fatal UnexpectedResponseError and is not retried", async () => {
  for (const bad of [0xff, 0x80]) {
    let calls = 0;
    const { client, open } = fixture(async () => {
      calls++;
      return bytes(output("delta", "1-0", 1), "data: ", Uint8Array.of(bad));
    });
    const stream = threadStream(open, new AbortController().signal);
    try {
      assert.equal((await stream.next()).value.cursor, "1-0");
      await assert.rejects(
        stream.next(),
        (error) =>
          error instanceof UnexpectedResponseError &&
          error.message === "The SSE stream contains invalid UTF-8.",
      );
      assert.equal(calls, 1);
    } finally {
      client.close();
    }
  }
});
