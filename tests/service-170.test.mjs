import assert from "node:assert/strict";
import test from "node:test";
import { Client, PagePromise } from "../dist/index.js";

const storeId = `sstore_${"1".repeat(32)}`;

function fixture(t, steps) {
  const client = new Client({
    serviceUrl: "https://service.invalid",
    apiKey: "fixture",
    maxRetries: 0,
    fetch: async (request) => {
      const step = steps.shift();
      assert.ok(step, `Unexpected request: ${request.method} ${request.url}`);
      const [route, output, { body, ifMatch = null, status = 200 } = {}] = step;
      const url = new URL(request.url);
      assert.equal(`${request.method} ${url.pathname}${url.search}`, route);
      assert.equal(request.headers.get("If-Match"), ifMatch);
      assert.deepEqual(
        request.body === null ? undefined : await request.json(),
        body,
      );
      if (output instanceof Response) return output;
      return output === undefined
        ? new Response(null, { status })
        : Response.json(output, { status });
    },
  });
  t.after(() => {
    client.close();
    assert.deepEqual(steps, []);
  });
  return client;
}

test("secret stores use the pinned routes, cursor, ETags, and empty action responses", async (t) => {
  const input = { name: "example", type: "vault_kv2" };
  const stored = { id: storeId, version: 1, ...input };
  const update = { enabled: false };
  const updated = { ...stored, ...update, version: 2 };
  const types = [{ type: input.type }];
  const root = "/api/v1/secret-stores";
  const client = fixture(t, [
    ["GET /api/v1/secret-store-types", types],
    [`POST ${root}`, stored, { body: input, status: 201 }],
    [`GET ${root}?limit=1`, { items: [], next_cursor: "more" }],
    [`GET ${root}?limit=1&cursor=more`, { items: [stored], next_cursor: null }],
    [`GET ${root}/${storeId}`, stored],
    [`POST ${root}/${storeId}/test`, undefined, { status: 204 }],
    [
      `PATCH ${root}/${storeId}`,
      updated,
      { body: update, ifMatch: `"${storeId}:1"` },
    ],
    [
      `DELETE ${root}/${storeId}`,
      undefined,
      { ifMatch: `"${storeId}:2"`, status: 204 },
    ],
  ]);
  assert.deepEqual(await client.secretStores.listTypes(), types);
  const created = await client.secretStores.create(input);
  assert.equal(created.etag, `"${storeId}:1"`);
  const page = client.secretStores.list({ limit: 1 });
  assert.ok(page instanceof PagePromise);
  assert.deepEqual(await Array.fromAsync(page, ({ etag }) => etag), [
    `"${storeId}:1"`,
  ]);
  const store = client.secretStores(created.id);
  const current = await store.get();
  assert.equal(await store.test(), undefined);
  const result = await store.update(update, { ifMatch: current.etag });
  assert.equal(result.enabled, false);
  assert.equal(await store.delete({ ifMatch: result.etag }), undefined);
});

test("egress credential creation and rotation encode both sources; refresh is a bodyless 202 action", async (t) => {
  const fields = {
    name: "example",
    allowed_hosts: ["example.test"],
    description: "Example",
  };
  const inline = { value: "fixture-value" };
  const external = {
    secret_ref: { store_id: storeId, key: "example", field: "token" },
  };
  const stored = (version, source) => ({
    id: "credential",
    version,
    source,
    secret_store_id: source === "external" ? storeId : null,
  });
  const root = "/api/v1/egress-credentials";
  const client = fixture(t, [
    [
      `POST ${root}`,
      stored(1, "inline"),
      { body: { ...fields, ...inline }, status: 201 },
    ],
    [
      `POST ${root}`,
      stored(2, "external"),
      { body: { ...fields, ...external }, status: 201 },
    ],
    [
      `PUT ${root}/credential/value`,
      stored(3, "inline"),
      { body: inline, ifMatch: '"credential:2"', status: 202 },
    ],
    [
      `PUT ${root}/credential/value`,
      stored(4, "external"),
      { body: external, ifMatch: '"credential:3"', status: 202 },
    ],
    [`POST ${root}/credential/refresh`, stored(5, "external"), { status: 202 }],
  ]);
  const credentials = client.environments.egressCredentials;
  assert.equal(
    (await credentials.create({ ...fields, ...inline })).source,
    "inline",
  );
  const created = await credentials.create({ ...fields, ...external });
  assert.equal(created.secret_store_id, external.secret_ref.store_id);
  const credential = credentials(created.id);
  const rotated = await credential.value.replace(inline, {
    ifMatch: created.etag,
  });
  await credential.value.replace(external, { ifMatch: rotated.etag });
  const raw = await client.withRawResponse.environments
    .egressCredentials(created.id)
    .refresh();
  assert.equal(raw.status, 202);
  assert.equal(raw.data.etag, '"credential:5"');
});

test("Agent invocation preserves omission and null; HTTP and Session SSE keep resolved Run policy distinct from Entry input", async (t) => {
  const message = { content: [{ type: "text", text: "hello" }] };
  const legacyOptions = { configuration: { allowed_hosts: null } };
  const submittedOptions = {
    configuration: { allowed_hosts: [], private_network_access: null },
  };
  const entry = { id: "entry", thread_id: "thread", options: submittedOptions };
  const run = {
    id: "run",
    thread_id: "thread",
    options: {
      configuration: { allowed_hosts: [], private_network_access: "deny" },
    },
  };
  const thread = { id: "thread" };
  const threadFrame = {
    thread,
    current_run: run,
    last_run: null,
    entries: [entry],
  };
  const client = fixture(t, [
    [
      "POST /api/v1/threads",
      { thread, entry, run: null },
      {
        body: { agent_id: "agent", input: message, options: legacyOptions },
        status: 201,
      },
    ],
    [
      "POST /api/v1/threads/thread/inbox",
      { thread, entry, run: null },
      {
        body: { agent_id: "agent", input: message, options: submittedOptions },
        status: 201,
      },
    ],
    ["GET /api/v1/threads/thread/inbox/entry", entry],
    ["GET /api/v1/runs/run", run],
    [
      "GET /api/v1/sessions/session/stream",
      new Response(`event: thread\ndata: ${JSON.stringify(threadFrame)}\n\n`, {
        headers: { "Content-Type": "text/event-stream" },
      }),
    ],
  ]);
  const agent = client.agents("agent");
  await agent.submit("hello", {
    options: {
      configuration: { allowed_hosts: null, private_network_access: undefined },
    },
  });
  await agent
    .chat({ thread: "thread" })
    .submit("hello", { options: submittedOptions });
  assert.deepEqual(
    (await client.threads("thread").inbox("entry").get()).options,
    submittedOptions,
  );
  assert.deepEqual((await client.runs("run").get()).options, run.options);
  const [frame] = await Array.fromAsync(client.sessions("session").stream());
  assert.deepEqual(frame, { type: "thread", data: threadFrame });
});
