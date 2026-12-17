import assert from "node:assert/strict";
import test from "node:test";
import {
  Client,
  ConflictError,
  PreconditionFailedError,
} from "../dist/index.js";
import { overlaySnapshots } from "./fixtures/desktop-overlay.mjs";

test("Thread and Session SSE preserve transient desktop overlay CUSTOM events", async () => {
  const ids = { thread_id: "thread", run_id: "run" };
  const deltas = overlaySnapshots.map((payload, index) => ({
    ...ids,
    item: null,
    attempt: 1,
    sequence: index + 1,
    event: {
      type: "CUSTOM",
      name: "a13n.desktop.overlay",
      timestamp: 1796040000000,
      value: {
        ...ids,
        sequence: index + 1,
        occurred_at: "2026-11-30T12:00:00Z",
        event: { kind: "a13n.desktop.overlay", payload },
      },
    },
  }));
  const client = Client.public("https://service.invalid", {
    fetch: async (request) => {
      const thread =
        new URL(request.url).pathname === "/api/v1/threads/thread/stream";
      return new Response(
        deltas
          .map(
            (delta, i) =>
              `${thread ? `id: ${i + 1}-0\n` : ""}event: delta\ndata: ${JSON.stringify(delta)}\n\n`,
          )
          .join(""),
        {
          headers: { "Content-Type": "text/event-stream" },
        },
      );
    },
  });
  const thread = client.threads("thread").stream();
  try {
    const session = await Array.fromAsync(client.sessions("session").stream());
    for (const [i, delta] of deltas.entries()) {
      const current = (await thread.next()).value;
      assert.equal(current.cursor, `${i + 1}-0`);
      assert.deepEqual(current.frame, { type: "delta", data: delta });
      assert.deepEqual(session[i], current.frame);
    }
    assert.equal(session.length, deltas.length);
  } finally {
    await thread.return();
    client.close();
  }
});

const statusError = (status, code, details = {}) =>
  Response.json({ error: { code, message: code, details } }, { status });

test("periodic budgets preserve wire filters, pagination, JSON PATCH and conditional ETags", async () => {
  const collection = "/api/v1/budgets";
  const id = "budget/fixture";
  const item = `${collection}/budget%2Ffixture`;
  const budget = {
    id,
    version: 1,
    period: "month",
    limit_amount: "25.50",
    reset_day: 1,
    warning_percent: 80,
  };
  const tokenBudget = {
    ...budget,
    id: "next",
    metric: "tokens",
    limit_amount: "25",
  };
  const etag = () => `"${id}:${budget.version}"`;
  const calls = [];
  const client = await Client.loginSession({
    serviceUrl: "https://service.invalid",
    email: "fixture@example.invalid",
    password: "fixture",
    workspace: "workspace",
    maxRetries: 0,
    fetch: async (request) => {
      const url = new URL(request.url);
      if (url.pathname.endsWith("/login"))
        return Response.json(
          { csrf_token: "csrf" },
          {
            headers: {
              "Set-Cookie": "__Host-a13n_session=fixture; Path=/; Secure",
            },
          },
        );
      const ifMatch = request.headers.get("if-match");
      const body = request.body ? await request.json() : undefined;
      calls.push({
        method: request.method,
        path: url.pathname,
        ifMatch,
        body,
        query: Object.fromEntries(url.searchParams),
      });
      assert.equal(request.headers.get("X-Workspace-ID"), "workspace");
      if (request.method === "GET" && url.pathname === collection) {
        if (url.searchParams.get("scope") !== "workspace")
          return Response.json({ items: [], next_cursor: null });
        if (url.searchParams.get("cursor") === "next+/=")
          return Response.json({ items: [tokenBudget], next_cursor: null });
        return Response.json({ items: [budget], next_cursor: "next+/=" });
      }
      if (url.pathname === collection && body?.metric === "tokens")
        return Response.json(tokenBudget, {
          status: 201,
          headers: { ETag: '"next:1"' },
        });
      if (
        url.pathname.startsWith(item) &&
        ifMatch !== null &&
        ifMatch !== etag()
      )
        return statusError(412, "precondition_failed", {
          current_etag: etag(),
        });
      if (request.method === "DELETE")
        return new Response(null, { status: 204 });
      if (request.method === "PATCH") {
        Object.assign(budget, body, { version: budget.version + 1 });
        if (body.limit_amount !== undefined)
          budget.limit_amount = String(body.limit_amount);
      }
      if (url.pathname === `${item}/reset`) {
        budget.version++;
        budget.last_reset_at = "2026-11-30T12:00:00Z";
      }
      return Response.json(budget, {
        status:
          request.method === "POST" && url.pathname === collection ? 201 : 200,
        headers: { ETag: etag() },
      });
    },
  });
  try {
    const create = {
      scope: "workspace",
      metric: "usd",
      period: "month",
      mode: "notify",
    };
    const created = await client.withRawResponse.budgets.create({
      ...create,
      limit_amount: "25.50",
    });
    assert.equal(created.status, 201);
    assert.equal(created.etag, '"budget/fixture:1"');
    assert.equal(created.data.etag, created.etag);
    assert.equal(created.data.limit_amount, "25.50");
    const tokenCreate = { ...create, metric: "tokens", limit_amount: 25 };
    assert.equal((await client.budgets.create(tokenCreate)).limit_amount, "25");
    const listed = await Array.fromAsync(
      client.budgets.list({ scope: "workspace", limit: 1 }),
    );
    assert.deepEqual(
      listed.map(({ id }) => id),
      [id, "next"],
    );
    assert.equal(listed[0].etag, created.etag);
    await client.budgets.list({ scope: "agent", agentId: "agent-fixture" });
    await client.budgets.list({
      scope: "service_account",
      principalId: "principal-fixture",
    });
    const raw = client.withRawResponse.budgets(id);
    const read = await raw.get();
    assert.equal(read.status, 200);
    assert.equal(read.etag, created.etag);
    const patched = await raw.update(
      {
        limit_amount: 50,
        enabled: false,
        reset_hour: 0,
        warning_percent: undefined,
      },
      { ifMatch: read.etag },
    );
    assert.equal(patched.etag, '"budget/fixture:2"');
    assert.equal(patched.data.etag, patched.etag);
    assert.equal(patched.data.reset_day, 1);
    assert.equal(patched.data.warning_percent, 80);
    const cleared = await raw.update(
      {
        limit_amount: "50.25",
        period: "day",
        reset_day: null,
        warning_percent: null,
      },
      { ifMatch: patched.etag },
    );
    assert.equal(cleared.data.limit_amount, "50.25");
    assert.equal(cleared.data.reset_day, null);
    assert.equal(cleared.data.warning_percent, null);
    const thresholds = await raw.update(
      { period: "month", reset_day: 15, warning_percent: 55 },
      { ifMatch: cleared.etag },
    );
    assert.equal(thresholds.data.reset_day, 15);
    assert.equal(thresholds.data.warning_percent, 55);
    const reset = await raw.reset({ ifMatch: thresholds.etag });
    assert.equal(reset.status, 200);
    assert.equal(reset.etag, '"budget/fixture:5"');
    assert.equal(reset.data.etag, reset.etag);
    assert.ok(reset.data.last_reset_at);
    await assert.rejects(raw.delete({ ifMatch: thresholds.etag }), (error) => {
      assert.ok(error instanceof PreconditionFailedError);
      assert.equal(error.status, 412);
      assert.equal(error.details.current_etag, reset.etag);
      return true;
    });
    const deleted = await raw.delete({ ifMatch: reset.etag });
    assert.equal(deleted.status, 204);
    assert.equal(deleted.data, undefined);
    const query = { scope: "workspace", limit: "1" };
    assert.deepEqual(calls, [
      {
        method: "POST",
        path: collection,
        ifMatch: null,
        body: { ...create, limit_amount: "25.50" },
        query: {},
      },
      {
        method: "POST",
        path: collection,
        ifMatch: null,
        body: tokenCreate,
        query: {},
      },
      {
        method: "GET",
        path: collection,
        ifMatch: null,
        body: undefined,
        query,
      },
      {
        method: "GET",
        path: collection,
        ifMatch: null,
        body: undefined,
        query: { ...query, cursor: "next+/=" },
      },
      {
        method: "GET",
        path: collection,
        ifMatch: null,
        body: undefined,
        query: { scope: "agent", agent_id: "agent-fixture" },
      },
      {
        method: "GET",
        path: collection,
        ifMatch: null,
        body: undefined,
        query: { scope: "service_account", principal_id: "principal-fixture" },
      },
      { method: "GET", path: item, ifMatch: null, body: undefined, query: {} },
      {
        method: "PATCH",
        path: item,
        ifMatch: read.etag,
        body: { enabled: false, limit_amount: 50, reset_hour: 0 },
        query: {},
      },
      {
        method: "PATCH",
        path: item,
        ifMatch: patched.etag,
        body: {
          limit_amount: "50.25",
          period: "day",
          reset_day: null,
          warning_percent: null,
        },
        query: {},
      },
      {
        method: "PATCH",
        path: item,
        ifMatch: cleared.etag,
        body: { period: "month", reset_day: 15, warning_percent: 55 },
        query: {},
      },
      {
        method: "POST",
        path: `${item}/reset`,
        ifMatch: thresholds.etag,
        body: undefined,
        query: {},
      },
      {
        method: "DELETE",
        path: item,
        ifMatch: thresholds.etag,
        body: undefined,
        query: {},
      },
      {
        method: "DELETE",
        path: item,
        ifMatch: reset.etag,
        body: undefined,
        query: {},
      },
    ]);
  } finally {
    client.close();
  }
});

test("a rejected conversation preserves the periodic budget conflict envelope", async () => {
  const details = {
    kind: "budget",
    reason: "budget_exceeded",
    resets_at: "2026-12-01T00:00:00Z",
  };
  const client = Client.public("https://service.invalid", {
    fetch: async (request) => {
      assert.equal(request.method, "POST");
      assert.equal(new URL(request.url).pathname, "/api/v1/threads");
      return statusError(409, "conflict", details);
    },
  });
  try {
    await assert.rejects(client.agents("agent").submit("test"), (error) => {
      assert.ok(error instanceof ConflictError);
      assert.equal(error.status, 409);
      assert.equal(error.code, "conflict");
      assert.equal(error.reason, "budget_exceeded");
      assert.deepEqual(error.details, details);
      return true;
    });
  } finally {
    client.close();
  }
});

test("connection defaults, platform groups and audio policy survive HTTP serialization and catalog decoding", async () => {
  const requests = [];
  const sources = [
    {
      id: "disabled",
      default_tool_prefix: false,
      fallback_group_name: "conn-disabled",
    },
    {
      id: "named",
      default_tool_prefix: "named",
      fallback_group_name: "conn-named",
    },
    { id: "null", default_tool_prefix: null, fallback_group_name: null },
    { id: "category" },
  ].map((source) => ({
    kind: "connections",
    display_name: source.id,
    description: "fixture",
    group_name: null,
    ...source,
  }));
  const audio = { max_audio_bytes: 1048576 };
  const client = Client.public("https://service.invalid", {
    fetch: async (request) => {
      const url = new URL(request.url);
      if (url.pathname === "/api/v1/toolsets") {
        assert.deepEqual(url.searchParams.getAll("connection_ids"), [
          "disabled",
          "named",
        ]);
        return Response.json({
          items: [],
          discovery_defaults: {},
          discovery_sources: sources,
        });
      }
      if (url.pathname === "/api/v1/model-catalog") {
        assert.equal(url.searchParams.get("view"), "detailed");
        assert.equal(url.searchParams.get("limit"), "1");
        return Response.json({
          items: [{ name: "Fixture", characteristics: { audio_input: audio } }],
          status: "ready",
          next_cursor: null,
        });
      }
      const json = await request.json();
      requests.push([url.pathname, json]);
      return Response.json(json, { status: 201 });
    },
  });
  try {
    const mcp = {
      name: "MCP",
      type: "mcp",
      config: { url: "https://mcp.example.invalid", tool_prefix: undefined },
    };
    const connector = {
      name: "Connector",
      type: "fixture",
      config: { app: "app", actions: [], tool_prefix: "named" },
    };
    const connection_tools = [
      {
        connection_id: "disabled",
        tool_prefix: false,
        tool_prefix_explicit: true,
      },
      {
        connection_id: "named",
        tool_prefix: "named",
        tool_prefix_explicit: null,
      },
      {
        connection_id: "inherited",
        tool_prefix: null,
        tool_prefix_explicit: false,
      },
      { connection_id: "automatic", tool_prefix: true },
    ];
    const revision = {
      config: {
        model: "model",
        connection_tools,
        tool_search: {
          groups: {
            curated: {
              description: "Restricted tools",
              platform_groups: ["schedules", "egress_credentials"],
            },
          },
        },
      },
    };
    const model = {
      name: "Fixture",
      provider_id: "provider",
      config: {
        model_name: "example",
        model_api: "openai.responses",
        characteristics: { audio_input: audio },
      },
    };
    assert.deepEqual((await client.connections.create(mcp)).config, {
      url: mcp.config.url,
    });
    assert.deepEqual(
      (await client.connections.create(connector)).config,
      connector.config,
    );
    assert.deepEqual(
      (await client.agents("agent").revisions.create(revision)).config,
      revision.config,
    );
    assert.deepEqual(
      (await client.models.create(model)).config.characteristics.audio_input,
      audio,
    );
    assert.deepEqual(requests, [
      ["/api/v1/connections", { ...mcp, config: { url: mcp.config.url } }],
      ["/api/v1/connections", connector],
      ["/api/v1/agents/agent/revisions", revision],
      ["/api/v1/models", model],
    ]);
    assert.deepEqual(
      (
        await client.agents.toolsets.list({
          connectionIds: ["disabled", "named"],
        })
      ).discovery_sources,
      sources,
    );
    assert.deepEqual(
      (await client.models.catalog.list({ view: "detailed", limit: 1 }))
        .items[0].characteristics.audio_input,
      audio,
    );
  } finally {
    client.close();
  }
});
