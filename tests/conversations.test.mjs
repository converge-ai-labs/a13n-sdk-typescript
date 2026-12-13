import assert from "node:assert/strict";
import test from "node:test";
import {
  Client,
  InboxEntryError,
  OutputValidationError,
  approve,
  failed,
  returned,
} from "../dist/index.js";

const root = "https://service.invalid";
const json = Response.json;
const receipt = (thread = "t", entry = "e", run = null) => ({
  thread: { id: thread },
  entry: { id: entry, thread_id: thread },
  run,
});
const run = (id = "run", status = "completed", output = "hello") => ({
  id,
  thread_id: "t",
  status,
  output,
  pending: null,
  version: 4,
});
const entry = (id = "e", status = "consumed", assigned = "run") => ({
  id,
  thread_id: "t",
  assigned_run_id: assigned,
  status,
});
const clientWith = (fetch) =>
  new Client({ serviceUrl: root, apiKey: "test", fetch, maxRetries: 0 });
const wait = { timeoutMs: 5_000, pollIntervalMs: 5 };
const frame = (runId, sequence, event) =>
  `id: ${sequence + 1}-0\nevent: delta\ndata: ${JSON.stringify({ run_id: runId, attempt: 1, sequence, event, item: null })}\n\n`;

test("submit returns durable identity; result waits for consumed and never follows failed assignment", async () => {
  let reads = 0;
  const client = clientWith(async (request) => {
    switch (new URL(request.url).pathname) {
      case "/api/v1/threads":
        assert.equal(request.headers.get("Idempotency-Key"), "job");
        assert.deepEqual(await request.json(), {
          agent_id: "a",
          input: { content: [{ type: "text", text: "hello" }] },
          delivery: "next_run",
        });
        return json(receipt("t", "e", run("wrong")), { status: 201 });
      case "/api/v1/threads/t/inbox/e":
        return json(++reads === 1 ? entry("e", "assigned", "wrong") : entry());
      case "/api/v1/threads/t/inbox/withdrawn":
        return json(entry("withdrawn", "withdrawn", "wrong"));
      case "/api/v1/runs/run":
        return json(run("run", "failed", null));
      default:
        assert.fail(`Unexpected ${request.url}`);
    }
  });
  const handle = await client
    .agents("a")
    .submit("hello", { delivery: "next_run", idempotencyKey: "job" });
  assert.equal(reads, 0);
  assert.equal(handle.id, "e");
  assert.equal(handle.threadId, "t");
  const result = await handle.wait(wait);
  assert.equal(result.status, "failed");
  assert.equal(result.text, null);
  assert.equal(result.etag, '"run:4"');
  assert.equal(Object.getPrototypeOf(result), Object.prototype);
  await assert.rejects(
    client.threads("t").inbox("withdrawn").wait(wait),
    (error) =>
      error instanceof InboxEntryError &&
      error.entry.assigned_run_id === "wrong",
  );
});

test("chat binds the first submitted Thread; standard schema and parse accept structured output", async () => {
  const dispatches = [];
  let current = 0;
  const client = clientWith(async (request) => {
    const path = new URL(request.url).pathname;
    if (request.method === "POST") {
      dispatches.push(path);
      const body = await request.json();
      assert.ok(body.input);
      return json(receipt("t", `e${++current}`), { status: 201 });
    }
    if (path.includes("/inbox/")) return json(entry(path.split("/").at(-1)));
    return json(run("run", "completed", { answer: 42 }));
  });
  const chat = client.agents("a").chat();
  const [one, two] = await Promise.all([
    chat.run("start", wait),
    chat.run("next", wait),
  ]);
  assert.equal(chat.threadId, "t");
  assert.deepEqual(dispatches, ["/api/v1/threads", "/api/v1/threads/t/inbox"]);
  assert.equal(one.text, null);
  assert.equal(await one.outputAs({ parse: (value) => value.answer }), 42);
  assert.equal(
    await two.outputAs({
      "~standard": { validate: async (value) => ({ value: value.answer }) },
    }),
    42,
  );
  await assert.rejects(
    two.outputAs({
      "~standard": {
        validate: () => ({ issues: [{ message: "expected string" }] }),
      },
    }),
    OutputValidationError,
  );
  assert.deepEqual(Object.keys(two), Object.keys(run()));
  assert.equal(JSON.stringify(two).includes("outputAs"), false);
});

test("RunStream yields only root-assistant text and readback stays authoritative", async () => {
  const voices = [
    { type: "TEXT_MESSAGE_START", messageId: "root", role: "assistant" },
    {
      type: "TEXT_MESSAGE_START",
      messageId: "child",
      role: "assistant",
      subagentRunId: "child-run",
    },
    {
      type: "TEXT_MESSAGE_CONTENT",
      messageId: "child",
      delta: "child",
      subagentRunId: "child-run",
    },
    { type: "TEXT_MESSAGE_CONTENT", messageId: "root", delta: "Hello " },
    { type: "TEXT_MESSAGE_CONTENT", messageId: "root", delta: "stream" },
    { type: "TEXT_MESSAGE_END", messageId: "root" },
  ];
  let cancelled = 0;
  let streamOpened = false;
  let entryReads = 0;
  const mutations = [];
  const client = clientWith(async (request) => {
    const path = new URL(request.url).pathname;
    if (request.method === "POST") {
      mutations.push(path);
      return json(receipt(), { status: 201 });
    }
    if (path.endsWith("/inbox/e")) {
      assert.equal(streamOpened, true);
      return json(
        ++entryReads === 1 ? entry("e", "assigned", "unrelated") : entry(),
      );
    }
    if (path.endsWith("/stream")) {
      streamOpened = true;
      // Terminal readback can race ahead of replay; an early checkpoint is not EOF.
      await new Promise((resolve) => setTimeout(resolve, 20));
      const boundary = `id: 0-1\nevent: boundary\ndata: {"run_id":"run","attempt":1,"sequence":0}\n\n`;
      return new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(
              new TextEncoder().encode(
                boundary +
                  voices.map((voice, i) => frame("run", i, voice)).join(""),
              ),
            );
          },
          cancel() {
            cancelled++;
          },
        }),
        { headers: { "Content-Type": "text/event-stream" } },
      );
    }
    return json(run("run", "completed", "Authoritative final"));
  });
  const stream = client.agents("a").stream("hello", wait);
  assert.deepEqual(await Array.fromAsync(stream.textStream), [
    "Hello ",
    "stream",
  ]);
  assert.equal((await stream.result()).text, "Authoritative final");
  stream.close();
  assert.deepEqual(mutations, ["/api/v1/threads"]);
  assert.equal(cancelled, 1);
});

test("RunStream closes or times out before a receipt without aborting the submitted POST", async () => {
  for (const close of [true, false]) {
    const receiptResponse = Promise.withResolvers();
    let originalSignal;
    const client = clientWith(async (request) => {
      assert.equal(request.method, "POST");
      originalSignal = request.signal;
      return receiptResponse.promise;
    });
    const stream = client
      .agents("a")
      .stream("send", { timeoutMs: close ? 2_000 : 20 });
    const next = stream[Symbol.asyncIterator]().next();
    const result = stream.result();
    if (close) stream.close();
    const expected = close ? { name: "AbortError" } : { kind: "timeout" };
    await Promise.all([
      assert.rejects(next, expected),
      assert.rejects(result, expected),
    ]);
    assert.equal(originalSignal.aborted, false);
    receiptResponse.resolve(json(receipt(), { status: 201 }));
    assert.equal((await stream.entry).id, "e");
  }
});

test("runTools is opt-in, answers approvals and records handler failure before following successor", async () => {
  const writes = [];
  const seen = [];
  const pending = {
    approvals: [
      { tool_call_id: "approve", tool_name: "transfer", arguments: {} },
    ],
    calls: [
      {
        tool_call_id: "call",
        tool_name: "local_review",
        arguments: { message: "brief" },
      },
    ],
  };
  const client = clientWith(async (request) => {
    const path = new URL(request.url).pathname;
    if (request.method === "POST") {
      writes.push([path, await request.json()]);
      if (path.endsWith("/resume"))
        return json(run("successor", "accepted", null), { status: 201 });
      return json(receipt(), { status: 201 });
    }
    if (path.endsWith("/inbox/e")) return json(entry());
    if (path.endsWith("/successor"))
      return json(run("successor", "completed", "reviewed"));
    return json({ ...run("run", "waiting", null), pending });
  });
  assert.equal((await client.agents("a").run("plain", wait)).status, "waiting");
  assert.equal(writes.length, 1);
  const answer = await client.agents("a").runTools("with hooks", {
    ...wait,
    onApproval: () => approve(),
    tools: {
      local_review: () => {
        throw new Error("tool failed");
      },
    },
    onStep: (value, step) => {
      seen.push([value.id, step]);
    },
  });
  assert.equal(answer.text, "reviewed");
  assert.deepEqual(seen, [
    ["run", 0],
    ["successor", 1],
  ]);
  assert.deepEqual(writes[2], [
    "/api/v1/runs/run/resume",
    {
      approvals: { approve: approve() },
      calls: { call: failed("tool failed") },
    },
  ]);
  const successor = await client
    .runs("run")
    .resume({ a: returned(null) }, { input: "continue" });
  assert.equal(successor.id, "successor");
  assert.equal((await successor.result(wait)).status, "completed");
});

test("external async tools and MCP requests send independent response shapes", async () => {
  const requests = [];
  const client = clientWith(async (request) => {
    const path = new URL(request.url).pathname;
    requests.push([path, request.body ? await request.json() : undefined]);
    return path.includes("/mcp-inputs/")
      ? new Response(null, { status: 204 })
      : json({ status: "succeeded" });
  });
  const execution = client.threads("t").toolExecutions("ex");
  await execution.succeed({ value: 1 });
  await execution.fail("failure");
  await execution.result();
  const request = client.runs("r").mcpInputs("req");
  await request.accept({ name: "value" });
  await request.decline();
  await request.cancel();
  assert.deepEqual(requests, [
    [
      "/api/v1/threads/t/tool-executions/ex/respond",
      { status: "succeeded", value: { value: 1 } },
    ],
    [
      "/api/v1/threads/t/tool-executions/ex/respond",
      { status: "failed", error: "failure" },
    ],
    ["/api/v1/threads/t/tool-executions/ex/result", undefined],
    [
      "/api/v1/runs/r/mcp-inputs/req/response",
      { action: "accept", content: { name: "value" } },
    ],
    ["/api/v1/runs/r/mcp-inputs/req/response", { action: "decline" }],
    ["/api/v1/runs/r/mcp-inputs/req/response", { action: "cancel" }],
  ]);
});

test("assets infer MIME, use native upload replay identity, and become parts without extra calls", async () => {
  const client = clientWith(async (request) => {
    const path = new URL(request.url).pathname;
    if (path.endsWith("/uploads")) {
      const file = (await request.formData()).get("file");
      assert.equal(request.headers.get("Idempotency-Key"), "job:upload");
      assert.equal(file.name, "notes.md");
      assert.equal(file.type, "text/markdown");
      assert.equal(await file.text(), "hello");
      return json({ upload_id: "upload" });
    }
    if (path.endsWith("/assets")) {
      assert.equal(request.headers.get("Idempotency-Key"), null);
      assert.deepEqual(await request.json(), {
        upload_id: "upload",
        name: "notes.md",
      });
      return json(
        {
          id: "asset",
          digest: "sha256",
          content_type: "text/markdown",
          version: 1,
        },
        { status: 201 },
      );
    }
    assert.deepEqual((await request.json()).input.content, [
      { type: "text", text: "read" },
      { type: "asset", asset_id: "asset" },
    ]);
    return json(receipt(), { status: 201 });
  });
  const uploaded = await client.assets.upload(
    new TextEncoder().encode("hello"),
    { filename: "notes.md", idempotencyKey: "job" },
  );
  assert.equal(uploaded.etag, '"asset:1"');
  await client.agents("a").submit(["read", uploaded]);
});

test("run, stream preview, stream result and entry.wait read a blocked EntryView once without requesting its Run", async () => {
  const blocked = {
    ...entry("e", "pending", null),
    blocked_by_run_id: "waiting-run",
  };
  for (const action of [
    (client) => client.agents("a").run("continue", wait),
    (client) => {
      const stream = client.agents("a").stream("continue", wait);
      return stream[Symbol.asyncIterator]().next();
    },
    (client) => client.agents("a").stream("continue", wait).result(),
    (client) => client.threads("t").inbox("e").wait(wait),
  ]) {
    let reads = 0;
    const client = clientWith(async (request) => {
      const { pathname } = new URL(request.url);
      if (request.method === "POST") return json(receipt(), { status: 201 });
      if (pathname.endsWith("/stream"))
        return new Response(new ReadableStream(), {
          headers: { "Content-Type": "text/event-stream" },
        });
      assert.equal(pathname, "/api/v1/threads/t/inbox/e");
      reads++;
      return json(blocked);
    });
    await assert.rejects(action(client), (error) => {
      assert.ok(error instanceof InboxEntryError);
      assert.deepEqual(error.entry, blocked);
      assert.equal(error.reason, "blocked");
      assert.match(error.message, /blocked by Run waiting-run/);
      return true;
    });
    assert.equal(reads, 1);
    client.close();
  }
});

test("cancel uses the native Run route and does not request If-Match", async () => {
  const requests = [];
  const client = clientWith(async (request) => {
    requests.push(request);
    return json({
      ...run("run", "cancelled", null),
      cancel_requested_at: "2026-01-01T00:00:00Z",
    });
  });
  const handle = client.runs("run");
  assert.equal((await handle.cancel()).status, "cancelled");
  assert.equal(handle.interrupt, undefined);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].method, "POST");
  assert.equal(new URL(requests[0].url).pathname, "/api/v1/runs/run/cancel");
  assert.equal(requests[0].headers.get("If-Match"), null);
});

test("new-thread submissions forward native browser shorthand and ordered bindings", async () => {
  const bodies = [];
  const client = clientWith(async (request) => {
    assert.equal(new URL(request.url).pathname, "/api/v1/threads");
    bodies.push(await request.json());
    return json(receipt(), { status: 201 });
  });
  const agent = client.agents("a");
  await agent.submit("first", { browserBinding: "browser-1" });
  await agent.submit("second", {
    browserBindings: [
      "browser-2",
      { browser_id: "browser-3", preparation: "run_start" },
    ],
  });
  assert.equal(bodies[0].browser_binding, "browser-1");
  assert.equal("browser_bindings" in bodies[0], false);
  assert.deepEqual(bodies[1].browser_bindings, [
    "browser-2",
    { browser_id: "browser-3", preparation: "run_start" },
  ]);
  assert.equal("browser_binding" in bodies[1], false);
  client.close();
});

test("RunEnvironment selections round-trip and historical pending keeps approvals and calls", async () => {
  for (const selection of [
    { mode: "fresh", template_id: "template" },
    { mode: "existing", environment_id: "environment" },
    { mode: "none" },
  ]) {
    const approvals = [{ id: "approval" }];
    const calls = [{ id: "call" }];
    const wire = {
      ...run("run", "waiting", null),
      options: { environment: selection },
      pending: { approvals, calls, desktop_control_id: "legacy" },
    };
    const client = clientWith(async (request) => {
      if (request.method === "POST") {
        assert.deepEqual((await request.json()).options.environment, selection);
        return json(receipt("t", "e", wire), { status: 201 });
      }
      return json(wire);
    });
    await client
      .agents("a")
      .submit("test environment", { options: { environment: selection } });
    const result = await client.runs("run").get();
    assert.deepEqual(result.options.environment, selection);
    assert.deepEqual(result.pendingApprovals, approvals);
    assert.deepEqual(result.pendingCalls, calls);
    assert.deepEqual(JSON.parse(JSON.stringify(result)), wire);
    client.close();
  }
});
