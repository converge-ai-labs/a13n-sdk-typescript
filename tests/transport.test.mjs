import assert from "node:assert/strict";
import test from "node:test";
import {
  A13nError,
  BadRequestError,
  Client,
  InternalServerError,
  NotFoundError,
  PreconditionFailedError,
  RateLimitError,
  UnknownOutcomeError,
  UnprocessableEntityError,
  isA13nError,
} from "../dist/index.js";

const ROOT = "https://service.invalid";
function problem(status, code = "test", details = {}) {
  return Response.json(
    {
      error: {
        code,
        message: "Service message",
        request_id: "request-1",
        details,
      },
    },
    { status },
  );
}

test("env constructor fails closed and explicit URLs cannot pick up the env key", async (t) => {
  const env = ["A13N_SERVICE_URL", "A13N_API_KEY"];
  const old = env.map((name) => process.env[name]);
  t.after(() =>
    env.forEach((name, i) => {
      if (old[i] === undefined) delete process.env[name];
      else process.env[name] = old[i];
    }),
  );
  env.forEach((name) => delete process.env[name]);
  assert.throws(() => new Client(), /A13N_SERVICE_URL/);
  process.env.A13N_SERVICE_URL = ROOT;
  assert.throws(() => new Client(), /A13N_API_KEY/);
  process.env.A13N_API_KEY = "env-key";
  assert.throws(
    () => new Client({ serviceUrl: "https://other.invalid" }),
    /Pass apiKey/,
  );
  const keyed = new Client({
    fetch: async (request) => {
      assert.equal(request.headers.get("authorization"), "Bearer env-key");
      assert.equal(request.redirect, "error");
      return Response.json({ status: "ok" });
    },
  });
  await keyed.health();
  assert.doesNotMatch(JSON.stringify(keyed), /env-key/);
  const anonymous = Client.public(ROOT, {
    fetch: async (request) => {
      assert.equal(request.headers.get("authorization"), null);
      assert.equal(request.credentials, "omit");
      return Response.json({ status: "ok" });
    },
  });
  await anonymous.ready();
  assert.throws(
    () => anonymous.withOptions({ workspace: "w" }),
    /only on login-session/,
  );
});

test("browser login uses browser credentials, never Cookie or synthetic Origin; derived workspaces stay independent", async (t) => {
  Object.defineProperty(globalThis, "window", {
    value: {},
    configurable: true,
  });
  t.after(() => {
    delete globalThis.window;
  });
  assert.throws(
    () => new Client({ serviceUrl: ROOT, apiKey: "secret" }),
    /disabled in browsers/,
  );
  assert.ok(
    new Client({
      serviceUrl: ROOT,
      apiKey: "secret",
      dangerouslyAllowBrowser: true,
    }),
  );
  const calls = [];
  const client = await Client.loginSession({
    serviceUrl: ROOT,
    email: "test@example.invalid",
    password: "secret",
    fetch: async (request) => {
      calls.push(request);
      assert.equal(request.credentials, "include");
      assert.equal(request.headers.get("cookie"), null);
      assert.equal(request.headers.get("origin"), null);
      if (request.url.endsWith("/login"))
        return Response.json({ principal_id: "principal", csrf_token: "csrf" });
      return Response.json({ id: "a", version: 2 });
    },
  });
  await assert.rejects(client.agents("a").get(), /Select a workspace/);
  const first = client.withOptions({ workspace: "first" });
  const second = client.withOptions({ workspace: "second" });
  await first.agents("a").get();
  await second.agents("a").update({ description: null }, { ifMatch: '"a:1"' });
  assert.equal(calls[1].headers.get("X-CSRF-Token"), null);
  assert.equal(calls[1].headers.get("X-Workspace-ID"), "first");
  assert.equal(calls[2].headers.get("X-Workspace-ID"), "second");
  assert.equal(calls[2].headers.get("X-CSRF-Token"), "csrf");
  first.close();
  await assert.rejects(second.agents("a").get(), { name: "AbortError" });
});

test("server login retains only the returned Service session cookie and scoped Origin", async () => {
  const client = await Client.loginSession({
    serviceUrl: ROOT + "/proxy",
    email: "test@example.invalid",
    password: "secret",
    workspace: "w",
    fetch: async (request) => {
      assert.equal(request.headers.get("origin"), ROOT);
      if (request.url.endsWith("/login"))
        return Response.json(
          { principal_id: "principal", csrf_token: "csrf" },
          {
            headers: [
              ["Set-Cookie", "irrelevant=1; Path=/"],
              [
                "Set-Cookie",
                "__Host-a13n_session=cookie; Path=/; HttpOnly; Secure",
              ],
            ],
          },
        );
      assert.equal(request.headers.get("cookie"), "__Host-a13n_session=cookie");
      assert.equal(request.headers.get("x-csrf-token"), "csrf");
      assert.equal(request.headers.get("x-workspace-id"), "w");
      return Response.json({ id: "a", version: 2 });
    },
  });
  await client.agents("a").update({ name: "update" }, { ifMatch: '"a:1"' });
});

test("retry policy replays only safe reads and stable keyed bodies; hooks never expose credentials or dynamic data", async () => {
  const seen = [];
  const encoded = [];
  let calls = 0;
  const client = new Client({
    serviceUrl: ROOT,
    apiKey: "secret-api",
    onEvent: (event) => {
      seen.push(event);
      throw new Error("ignored");
    },
    fetch: async (request) => {
      calls++;
      if (request.method === "POST")
        encoded.push([
          request.headers.get("idempotency-key"),
          await request.text(),
        ]);
      if (calls === 1 || calls === 3)
        return new Response(null, {
          status: 503,
          headers: { "Retry-After": "0" },
        });
      if (request.method === "PATCH")
        return problem(412, "precondition_failed", {
          current_etag: '"a:3"',
          reason: "stale",
        });
      if (request.method === "POST")
        return Response.json(
          { thread: { id: "t" }, entry: { id: "e", thread_id: "t" } },
          { status: 201 },
        );
      return Response.json(
        { id: "secret-selector", version: 3 },
        { headers: { "X-Request-ID": "request-2" } },
      );
    },
  });
  const get = await client.withRawResponse.agents("secret-selector").get();
  assert.equal(get.requestId, "request-2");
  assert.equal(get.data.etag, '"secret-selector:3"');
  await client
    .agents("secret-selector")
    .submit("secret-payload", { idempotencyKey: "secret-key" });
  assert.deepEqual(encoded[0], encoded[1]);
  await assert.rejects(
    client
      .agents("secret-selector")
      .update({ description: null }, { ifMatch: '"a:1"' }),
    (error) => {
      assert.ok(error instanceof PreconditionFailedError);
      assert.equal(error.reason, "stale");
      assert.match(error.message, /current ETag "a:3"/);
      assert.equal(error.requestId, "request-1");
      return true;
    },
  );
  assert.equal(calls, 5);
  assert.doesNotMatch(JSON.stringify(seen), /secret|Bearer|Cookie|CSRF/);
  assert.ok(seen.some((event) => event.phase === "retry"));
});

test("network failures on writes preserve unknown outcomes, aborts never dispatch, and error brands work across modules", async () => {
  let count = 0;
  const client = Client.public(ROOT, {
    maxRetries: 0,
    fetch: async () => {
      count++;
      throw new Error("disconnected");
    },
  });
  await assert.rejects(
    client.agents("a").submit("next", { idempotencyKey: "attempt" }),
    (error) =>
      error instanceof UnknownOutcomeError &&
      error.idempotencyKey === "attempt",
  );
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    client.agents("a").submit("next", { signal: controller.signal }),
    { name: "AbortError" },
  );
  assert.equal(count, 1);
  const other = await import("../dist/errors.js?other-build");
  const error = new other.NotFoundError(
    404,
    "not_found",
    "Missing",
    {},
    null,
    null,
  );
  assert.equal(error instanceof A13nError, false);
  assert.equal(error instanceof NotFoundError, false);
  assert.equal(isA13nError(error), true);
  assert.equal(error.kind, "api_status");
});

test("caller or client cancellation interrupts an injected fetch response whose JSON body never finishes", async () => {
  for (const { status, method } of [
    { status: 200, method: "read" },
    { status: 400, method: "read" },
    { status: 201, method: "write" },
  ]) {
    const started = Promise.withResolvers();
    const client = Client.public(ROOT, {
      fetch: async () =>
        new Response(
          new ReadableStream({
            pull() {
              started.resolve();
              return new Promise(() => {});
            },
          }),
          { status },
        ),
    });
    const controller = new AbortController();
    const result =
      method === "write"
        ? client.agents("a").submit("send", { idempotencyKey: "job" })
        : client.agents("a").get({ signal: controller.signal });
    await started.promise;
    await new Promise((resolve) => setImmediate(resolve));
    const expectation = assert.rejects(
      result,
      method === "write"
        ? { kind: "unknown_outcome", idempotencyKey: "job" }
        : { name: "AbortError" },
    );
    if (status === 200) controller.abort();
    else client.close();
    await expectation;
  }
});

test("an unsuccessful keyed replay does not erase the first attempt's unknown outcome", async () => {
  const bodies = [];
  const client = Client.public(ROOT, {
    maxRetries: 1,
    fetch: async (request) => {
      bodies.push([
        request.headers.get("Idempotency-Key"),
        await request.text(),
      ]);
      if (bodies.length === 1) throw new Error("socket lost after dispatch");
      return problem(403, "permission_denied", {
        reason: "permission_revoked",
      });
    },
  });
  await assert.rejects(
    client.agents("a").submit("hello", { idempotencyKey: "job" }),
    (error) => {
      assert.ok(error instanceof UnknownOutcomeError);
      assert.equal(error.idempotencyKey, "job");
      assert.equal(error.status, 403);
      assert.equal(error.cause.code, "permission_denied");
      return true;
    },
  );
  assert.equal(bodies.length, 2);
  assert.deepEqual(bodies[0], bodies[1]);
});

test("structured infrastructure errors leave write commit status unknown", async () => {
  for (const status of [500, 503]) {
    const client = Client.public(ROOT, {
      maxRetries: 0,
      fetch: async () => problem(status, "internal_error", {}),
    });
    await assert.rejects(
      client.agents("a").submit("hello", { idempotencyKey: "job" }),
      (error) => {
        assert.ok(error instanceof UnknownOutcomeError);
        assert.equal(error.idempotencyKey, "job");
        assert.equal(error.status, status);
        assert.equal(error.cause.code, "internal_error");
        return true;
      },
    );
  }
});

test("safe retries use headers without waiting for the discarded response body", async () => {
  let attempts = 0;
  let cancelled = false;
  const client = Client.public(ROOT, {
    maxRetries: 1,
    fetch: async () => {
      if (++attempts > 1) return Response.json({ id: "a", version: 3 });
      return new Response(
        new ReadableStream({
          pull() {
            return new Promise(() => {});
          },
          cancel() {
            cancelled = true;
          },
        }),
        { status: 503, headers: { "Retry-After": "0" } },
      );
    },
  });
  const deadline = new AbortController();
  const timer = setTimeout(() => deadline.abort(), 1000);
  try {
    assert.equal(
      (await client.agents("a").get({ signal: deadline.signal })).id,
      "a",
    );
    assert.equal(attempts, 2);
    assert.equal(cancelled, true);
  } finally {
    clearTimeout(timer);
  }
});

test("long Retry-After returns the original rate limit error without an early retry", async () => {
  const after = ["61", new Date(Date.now() + 120_000).toUTCString()];
  for (const header of after) {
    let attempts = 0;
    const events = [];
    const client = Client.public(ROOT, {
      onEvent: (event) => events.push(event.phase),
      fetch: async () => {
        attempts++;
        const response = problem(429, "rate_limited");
        response.headers.set("Retry-After", header);
        return response;
      },
    });
    await assert.rejects(
      client.agents("a").get({ signal: AbortSignal.timeout(1_000) }),
      (error) => {
        assert.ok(error instanceof RateLimitError);
        assert.equal(error.status, 429);
        assert.equal(error.code, "rate_limited");
        assert.equal(error.requestId, "request-1");
        assert.equal(error.retryAfter, header);
        return true;
      },
    );
    assert.equal(attempts, 1);
    assert.deepEqual(events, ["start", "response"]);
  }
});

test("409 steer_incompatible surfaces the Service reason and requires no retry", async () => {
  let calls = 0;
  const client = Client.public(ROOT, {
    fetch: async () => {
      calls++;
      return problem(409, "conflict", { reason: "steer_incompatible" });
    },
  });
  await assert.rejects(
    client
      .agents("different-agent")
      .submit("steer", { thread: "t", delivery: "steer" }),
    (error) => {
      assert.ok(isA13nError(error));
      assert.equal(error.name, "ConflictError");
      assert.equal(error.status, 409);
      assert.equal(error.reason, "steer_incompatible");
      assert.equal(error.requestId, "request-1");
      return true;
    },
  );
  assert.equal(calls, 1);
});

test("generated start uses required If-Match and cannot retry a stale write", async () => {
  let calls = 0;
  const client = Client.public(ROOT, {
    fetch: async (request) => {
      calls++;
      assert.equal(request.method, "POST");
      assert.equal(
        new URL(request.url).pathname,
        "/api/v1/environments/e/start",
      );
      assert.equal(request.headers.get("If-Match"), '"e:7"');
      return problem(412, "precondition_failed");
    },
  });
  await assert.rejects(
    client.environments("e").start({ ifMatch: '"e:7"' }),
    PreconditionFailedError,
  );
  assert.equal(calls, 1);
});

test("PATCH omits missing and undefined fields, preserves null, and sends concrete values", async () => {
  const bodies = [];
  const client = Client.public(ROOT, {
    fetch: async (request) => {
      assert.equal(request.method, "PATCH");
      assert.equal(request.headers.get("If-Match"), '"a:1"');
      assert.equal(request.headers.get("Content-Type"), "application/json");
      bodies.push(await request.json());
      return Response.json({ id: "a", version: 2 });
    },
  });
  const agent = client.agents("a");
  const options = { ifMatch: '"a:1"' };
  await agent.update({ name: "renamed" }, options);
  await agent.update({ name: "renamed", description: undefined }, options);
  await agent.update({ description: null }, options);
  await agent.update({ description: "updated" }, options);
  assert.deepEqual(bodies, [
    { name: "renamed" },
    { name: "renamed" },
    { description: null },
    { description: "updated" },
  ]);
  client.close();
});

test("field issues preserve raw details, reason, message, and HTTP error classes", async () => {
  const details = {
    reason: "validation_failed",
    fields: [
      { field: "name", reason: "must not be null" },
      { field: "labels.owner", reason: "must be a string", future: true },
      { field: "unrecognized", reason: false },
      null,
    ],
  };
  const responses = [
    problem(400, "invalid_argument", details),
    problem(422, "invalid_skill_policy", { field: "package" }),
  ];
  const client = Client.public(ROOT, { fetch: async () => responses.shift() });
  await assert.rejects(
    client.agents("a").update({}, { ifMatch: '"a:1"' }),
    (error) => {
      assert.ok(error instanceof BadRequestError);
      assert.equal(error.code, "invalid_argument");
      assert.equal(error.reason, "validation_failed");
      assert.equal(error.requestId, "request-1");
      assert.equal(error.message, "Service message [request request-1]");
      assert.deepEqual(error.details, details);
      assert.deepEqual(error.fieldIssues, [
        { field: "name", reason: "must not be null" },
        { field: "labels.owner", reason: "must be a string" },
      ]);
      return true;
    },
  );
  await assert.rejects(client.health(), (error) => {
    assert.ok(error instanceof UnprocessableEntityError);
    assert.equal(error.status, 422);
    assert.equal(error.code, "invalid_skill_policy");
    assert.deepEqual(error.details, { field: "package" });
    assert.deepEqual(error.fieldIssues, []);
    return true;
  });
  client.close();
});

test("connection callbacks and native SSE requests do not replay transient HTTP failures", async () => {
  const calls = [];
  const client = Client.public(ROOT, {
    fetch: async (request) => {
      calls.push(new URL(request.url).pathname);
      return new Response(null, {
        status: 503,
        headers: { "Retry-After": "0" },
      });
    },
  });
  await assert.rejects(
    client.connections.callback.get({ state: "callback-state-id" }),
    InternalServerError,
  );
  await assert.rejects(
    client.withRawResponse.sessions("s").stream(),
    InternalServerError,
  );
  await assert.rejects(
    client.withRawResponse.threads("t").stream(),
    InternalServerError,
  );
  assert.deepEqual(calls, [
    "/api/v1/connections/callback",
    "/api/v1/sessions/s/stream",
    "/api/v1/threads/t/stream",
  ]);
  client.close();
});
