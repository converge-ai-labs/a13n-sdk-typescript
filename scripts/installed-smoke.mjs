import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  APIStatusError,
  applyItemPatch,
  BadRequestError,
  Client,
  InboxEntryError,
  isA13nError,
  NotFoundError,
  PreconditionFailedError,
} from "@converge.ai/a13n";
import { connect as connectBrowser } from "@converge.ai/a13n/realtime/browser";

async function deleteBudgetIfPresent(budget) {
  try {
    const { etag } = await budget.get();
    await budget.delete({ ifMatch: etag });
  } catch (error) {
    if (!(error instanceof NotFoundError)) throw error;
  }
}

async function verifyBudget(client) {
  let budget;
  try {
    const created = await client.withRawResponse.budgets.create({
      scope: "workspace",
      period: "day",
      metric: "usd",
      mode: "notify",
      limit_amount: "25.50",
      warning_percent: 80,
    });
    budget = client.budgets(created.data.id);
    assert.equal(created.status, 201);
    assert.ok(created.etag);
    assert.equal(created.etag, created.data.etag);
    assert.equal(typeof created.data.limit_amount, "string");
    assert.equal(Number(created.data.limit_amount), 25.5);
    assert.equal(created.data.warning_percent, 80);

    const page = await client.budgets.list({ scope: "workspace" });
    const listed = page.items.find(({ id }) => id === created.data.id);
    assert.ok(listed);
    assert.equal(listed.scope, "workspace");
    assert.equal(listed.etag, created.etag);
    const raw = client.withRawResponse.budgets(created.data.id);
    const read = await raw.get();
    assert.equal(read.etag, created.etag);
    assert.equal(read.data.etag, created.etag);

    const updated = await raw.update(
      { limit_amount: 50, warning_percent: null },
      { ifMatch: read.etag },
    );
    assert.ok(updated.etag);
    assert.notEqual(updated.etag, read.etag);
    assert.equal(updated.etag, updated.data.etag);
    assert.equal(typeof updated.data.limit_amount, "string");
    assert.equal(Number(updated.data.limit_amount), 50);
    assert.equal(updated.data.warning_percent, null);
    const reset = await raw.reset({ ifMatch: updated.etag });
    assert.ok(reset.etag);
    assert.notEqual(reset.etag, updated.etag);
    assert.equal(reset.etag, reset.data.etag);
    assert.ok(reset.data.last_reset_at);

    await assert.rejects(budget.delete({ ifMatch: updated.etag }), (error) => {
      assert.ok(error instanceof PreconditionFailedError);
      assert.equal(error.status, 412);
      assert.equal(error.code, "precondition_failed");
      assert.equal(error.details.current_etag, reset.etag);
      return true;
    });
    const deleted = await raw.delete({ ifMatch: reset.etag });
    assert.equal(deleted.status, 204);
    budget = undefined;
    await assert.rejects(raw.get(), { name: "NotFoundError", status: 404 });
  } finally {
    if (budget) await deleteBudgetIfPresent(budget);
  }
}

async function verifyToolsets(client) {
  // The disposable runner allows this internal origin; catalog lookup does not open MCP.
  const url = "http://model:8080/mcp";
  const connection = await client.connections.create({
    type: "mcp",
    name: "SDK acceptance MCP",
    config: { url },
  });
  const handle = client.connections(connection.id);
  const lookup = async () => {
    const catalog = await client.agents.toolsets.list({
      connectionIds: [connection.id],
    });
    assert.ok(catalog.items.length);
    const item = catalog.discovery_sources.find(
      ({ id }) => id === connection.id,
    );
    assert.ok(item);
    assert.equal(item.kind, "connections");
    assert.match(item.fallback_group_name, /^conn-/);
    return item;
  };
  try {
    const prefixed = await lookup();
    assert.equal(typeof prefixed.default_tool_prefix, "string");
    assert.equal(prefixed.default_tool_prefix, connection.config.tool_prefix);
    assert.equal(prefixed.group_name, prefixed.default_tool_prefix);
    await handle.update(
      { config: { url, tool_prefix: false } },
      { ifMatch: connection.etag },
    );
    const unprefixed = await lookup();
    assert.equal(unprefixed.default_tool_prefix, false);
    assert.equal(unprefixed.fallback_group_name, prefixed.fallback_group_name);
    assert.equal(unprefixed.group_name, unprefixed.fallback_group_name);
  } finally {
    const { etag } = await handle.get();
    await handle.update({ archived: true }, { ifMatch: etag });
  }
}

if (!process.argv.includes("--live")) {
  const client = Client.public("https://service.invalid", {
    fetch: async (request) => {
      const route = new URL(request.url);
      if (route.pathname === "/healthz")
        return Response.json(
          { status: "ok" },
          { headers: { "X-Request-ID": "installed-healthy" } },
        );
      if (route.pathname === "/api/v1/organizations/org/app-plugins")
        return Response.json({
          items: [
            {
              app_id: "fixture",
              provider_types: [{ kind: "model", type: "fixture-model" }],
            },
          ],
        });
      assert.equal(route.pathname, "/api/v1/memories/m/files/notes%2Fa.md");
      return Response.json(
        { id: "file", version: 9 },
        {
          headers: { ETag: '"http-etag"' },
        },
      );
    },
  });
  assert.equal((await client.health()).status, "ok");
  assert.equal(
    (await client.withRawResponse.health()).requestId,
    "installed-healthy",
  );
  const file = await client.withRawResponse
    .memories("m")
    .files("notes/a.md")
    .read();
  assert.equal(file.etag, '"http-etag"');
  assert.equal(file.data.etag, '"file:9"');
  assert.equal((await client.withRawResponse.health()).etag, null);
  const apps = await client.organizations("org").appPlugins.list();
  assert.deepEqual(apps.items[0].provider_types, [
    { kind: "model", type: "fixture-model" },
  ]);
  assert.equal(typeof connectBrowser, "function");
  assert.equal("api" in client, false);
  assert.equal("ref" in client.agents, false);
  client.close();
} else {
  const client = new Client();
  const wait = { timeoutMs: 45_000, pollIntervalMs: 100 };
  let stage = "health";
  const checkBlocked = (runId) => (error) => {
    assert.ok(error instanceof InboxEntryError);
    assert.equal(error.reason, "blocked");
    assert.equal(error.entry.status, "pending");
    assert.equal(error.entry.blocked_by_run_id, runId);
    return true;
  };
  const hello = "Hello from a13n scripted model.";
  try {
    await client.health();
    await client.ready();
    const agentId = process.env.A13N_AGENT;
    const agent = client.agents(agentId);
    const sealedAfter = new Date(Date.now() - 60_000).toISOString();
    stage = "periodic_budgets";
    await verifyBudget(client);
    stage = "toolset_discovery";
    await verifyToolsets(client);
    stage = "model_catalog";
    const catalog = await client.models.catalog.list({ limit: 2 });
    assert.ok(["ready", "stale", "unavailable"].includes(catalog.status));
    assert.ok(Array.isArray(catalog.items));
    assert.ok(catalog.items.every(({ name }) => typeof name === "string"));
    assert.ok(
      catalog.next_cursor === null || typeof catalog.next_cursor === "string",
    );
    stage = "patch_partial_update";
    const rawAgent = await client.withRawResponse.agents(agentId).get();
    const initial = rawAgent.data;
    assert.ok(rawAgent.etag);
    assert.equal(rawAgent.etag, rawAgent.headers.get("ETag"));
    assert.equal(rawAgent.etag, initial.etag);
    const description = "Installed SDK acceptance";
    const set = await agent.update({ description }, { ifMatch: initial.etag });
    assert.equal(set.description, description);
    const preserved = await agent.update(
      { labels: { acceptance: "1.0" } },
      { ifMatch: set.etag },
    );
    assert.equal(preserved.description, description);
    await agent.update({ description: null }, { ifMatch: preserved.etag });
    const cleared = await agent.get();
    assert.equal(cleared.description, "");
    stage = "patch_field_errors";
    await assert.rejects(
      agent.update({ name: null }, { ifMatch: cleared.etag }),
      (error) => {
        assert.ok(error instanceof BadRequestError);
        assert.equal(error.status, 400);
        assert.equal(error.code, "invalid_argument");
        assert.deepEqual(error.details.fields, error.fieldIssues);
        assert.ok(
          error.fieldIssues.some(
            ({ field, reason }) => field === "body.name" && reason.length,
          ),
        );
        return true;
      },
    );
    stage = "schedule_archive";
    const schedule = await client.schedules.create(
      {
        name: "SDK acceptance schedule",
        state: "paused",
        schedule: { type: "cron", expression: "0 9 * * *", timezone: "UTC" },
        invocation: {
          agent_id: agentId,
          agent_revision_id: null,
          payload: { content: [{ type: "text", text: "verify schedule" }] },
        },
      },
      { idempotencyKey: globalThis.crypto.randomUUID() },
    );
    const archived = await client
      .schedules(schedule.id)
      .archive({ ifMatch: schedule.etag });
    assert.equal(archived.id, schedule.id);
    assert.equal(archived.state, "archived");
    assert.ok(archived.archived_at);
    stage = "asset_retire";
    const asset = await client.assets.upload(
      new TextEncoder().encode("SDK acceptance asset"),
      {
        filename: "sdk-acceptance.txt",
      },
    );
    const retired = await client
      .assets(asset.id)
      .retire({ ifMatch: asset.etag });
    assert.equal(retired.id, asset.id);
    assert.ok(retired.retired_at);
    stage = "connections_archive_view";
    const connectionPage = await client.connections.list({
      archiveView: "all",
      limit: 1,
    });
    assert.ok(Array.isArray(connectionPage.items));
    assert.ok(
      connectionPage.items.every(
        ({ archived }) => typeof archived === "boolean",
      ),
    );
    stage = "model_pricing";
    assert.ok(initial.default_revision_id);
    const revision = await agent.revisions(initial.default_revision_id).get();
    const pricing = await client.models(revision.config.model).pricing();
    assert.ok(["priced", "missing", "off"].includes(pricing.status));
    assert.ok("effective_pricing" in pricing && "source" in pricing);
    stage = "text";
    const result = await agent.run("say hello", wait);
    assert.equal(result.status, "completed");
    assert.equal(result.text, hello);
    stage = "run_summary";
    const summary = await client.runs.summarize({
      sealedAfter,
      agentId,
      sessionIds: [result.session_id],
    });
    assert.equal(summary.total, 1);
    assert.equal(summary.completed, 1);
    assert.ok(summary.groups.some((group) => group.agent_id === agentId));
    stage = "thread_browser_bindings";
    assert.deepEqual(
      (await client.threads(result.thread_id).browsers.get()).items,
      [],
    );
    stage = "stream";
    const stream = agent.stream("say hello", wait);
    let preview = "";
    for await (const chunk of stream.textStream) preview += chunk;
    const streamed = await stream.result();
    assert.equal(streamed.text, hello);
    assert.ok(
      hello.startsWith(preview),
      "Observed preview disagrees with committed output.",
    );
    const items = await client.runs(streamed.id).items.get({ limit: 2 });
    assert.equal(items.run.id, streamed.id);
    assert.ok(items.items.length, "Expected committed Run items.");
    const previewCoverage =
      preview === hello ? "complete" : preview ? "partial" : "not_observed";
    stage = "item_patch";
    const patched = agent.stream("verify display patches", wait);
    const display = new Map();
    const created = new Set();
    const textUpdated = new Set();
    for await (const { frame } of patched) {
      if (frame.type !== "delta" || !frame.data.item) continue;
      for (const change of frame.data.item.changes) {
        if (change.op === "create") created.add(change.item.id);
        else if (
          typeof change.set?.text === "string" ||
          change.append?.some(({ path }) => path[0] === "text")
        )
          textUpdated.add(change.id);
      }
      for (const item of applyItemPatch(display, frame.data.item))
        display.set(item.id, item);
    }
    const rendered = [...display.values()].find(
      (item) =>
        item.content.role === "assistant" && item.content.text === hello,
    );
    assert.ok(rendered);
    assert.ok(created.has(rendered.id));
    assert.ok(textUpdated.has(rendered.id));
    const patchedRun = await patched.result();
    const committed = await client.runs(patchedRun.id).items.get();
    assert.equal(
      committed.items.find((item) => item.id === rendered.id)?.content.text,
      hello,
    );
    stage = "structured";
    const structured = await agent.run("[json]", wait);
    assert.deepEqual(
      await structured.outputAs({
        "~standard": { validate: (value) => ({ value }) },
      }),
      { ok: true, answer: 42 },
    );
    stage = "waiting";
    const toolAgent = client.agents(process.env.A13N_CLIENT_TOOL_AGENT);
    const waiting = await toolAgent.run("[tool]", wait);
    assert.equal(waiting.status, "waiting");
    assert.equal(waiting.wait_reason, "call");
    assert.ok(
      (await client.runs(waiting.id).items.get()).items.some(
        (item) => item.kind === "tool_call" && item.state === "waiting",
      ),
    );
    const followup = await toolAgent.submit("after waiting", {
      thread: waiting.thread_id,
      delivery: "next_run",
    });
    const pending = await followup.get();
    assert.equal(pending.blocked_by_run_id, waiting.id);
    assert.deepEqual(pending.input, {
      content: [{ type: "text", text: "after waiting" }],
    });
    await assert.rejects(followup.wait(wait), checkBlocked(waiting.id));
    stage = "cancel";
    const hold = await agent.submit("[hold]", wait);
    let held;
    const holding = AbortSignal.timeout(wait.timeoutMs);
    const heldThread = client.threads(hold.threadId);
    while (!held) {
      holding.throwIfAborted();
      const { current_run_id: runId } = await heldThread.get({
        signal: holding,
      });
      if (runId) {
        const observed = await client.runs(runId).get({ signal: holding });
        if (observed.status === "running") held = observed;
      }
      if (!held)
        await new Promise((resolve) =>
          setTimeout(resolve, wait.pollIntervalMs),
        );
    }
    const queued = await agent.submit("after cancellation", {
      thread: held.thread_id,
      delivery: "next_run",
    });
    const queuedBeforeCancel = await queued.get();
    assert.equal(queuedBeforeCancel.status, "pending");
    assert.equal(queuedBeforeCancel.blocked_by_run_id ?? null, null);
    const runHandle = client.runs(held.id);
    assert.ok((await runHandle.cancel()).cancel_requested_at);
    assert.equal((await runHandle.result(wait)).status, "cancelled");
    await assert.rejects(queued.wait(wait), checkBlocked(held.id));
    stage = "blocking_tool";
    const reviewed = await toolAgent.runTools("[tool]", {
      ...wait,
      tools: { local_review: () => "verified" },
      onApproval: () => true,
    });
    assert.equal(reviewed.status, "completed");
    assert.match(reviewed.text ?? "", /^Reviewed:/);
    stage = "async_tool";
    const entry = await client
      .agents(process.env.A13N_ASYNC_TOOL_AGENT)
      .submit("[async_tool]", wait);
    const executions = client.threads(entry.threadId).toolExecutions;
    const deadline = Date.now() + wait.timeoutMs;
    let observed;
    while (!observed && Date.now() < deadline) {
      observed = (
        await executions.list({ limit: 20, active: true, kind: "external" })
      ).items.find((execution) => execution.tool_name === "async_review");
      if (!observed)
        await new Promise((resolve) =>
          setTimeout(resolve, wait.pollIntervalMs),
        );
    }
    assert.ok(
      observed,
      "Expected an independent active async_review execution.",
    );
    const execution = executions(observed.execution_id);
    assert.equal((await execution.succeed("verified")).status, "succeeded");
    assert.ok(await execution.result());
    assert.equal((await entry.wait(wait)).status, "completed");
    stage = "failed";
    assert.equal((await agent.run("[fail]", wait)).status, "failed");
    stage = "run_environment";
    const noPrimary = await agent.run("no primary environment", {
      ...wait,
      options: { environment: { mode: "none" } },
    });
    assert.equal(noPrimary.status, "completed");
    assert.deepEqual(noPrimary.options.environment, { mode: "none" });
    assert.deepEqual(noPrimary.environment_mounts, []);
    // The pinned runner has no provisioning provider. With well-formed absent
    // IDs, both modes must reach Service's Run admission and fail durably.
    for (const environment of [
      { mode: "fresh", template_id: "envtpl_000000000000000000000000" },
      { mode: "existing", environment_id: "env_000000000000000000000000" },
    ]) {
      const refused = await client.withRawResponse.threads.create(
        {
          agent_id: agentId,
          input: {
            content: [{ type: "text", text: "test environment selection" }],
          },
          options: { environment },
        },
        { idempotencyKey: crypto.randomUUID() },
      );
      assert.equal(refused.status, 201);
      assert.equal(refused.data.run, null);
      assert.equal(refused.data.entry.status, "failed");
      assert.equal(refused.data.entry.failure.code, "not_found");
    }
    stage = "trace_skill_filters";
    for (const filter of [
      { skillAvailable: "sdk-fixture-absent-skill" },
      { skillAccessed: "sdk-fixture-absent-skill" },
      {
        skillAvailable: "sdk-fixture-absent-skill",
        skillAccessed: "sdk-fixture-absent-skill",
      },
    ]) {
      // The pinned runner leaves the trace query backend unconfigured.
      await assert.rejects(
        client.withRawResponse.traces.list(filter),
        (error) => {
          assert.ok(error instanceof APIStatusError);
          assert.equal(error.status, 503);
          assert.equal(error.code, "unavailable");
          assert.equal(error.details.dependency, "trace");
          return true;
        },
      );
    }
    stage = "workspace_catalogs_api_key";
    const catalogs = [
      [
        "/api/v1/provider-types/model",
        (sdk) => sdk.withRawResponse.providers.types("model").list(),
      ],
      [
        "/api/v1/model-catalog",
        (sdk) => sdk.withRawResponse.models.catalog.list({ limit: 1 }),
      ],
    ];
    for (const [, get] of catalogs)
      assert.equal((await get(client)).status, 200);
    let login = "not_run";
    let appProviderTypes = "not_run";
    if (process.env.A13N_LOGIN_CREDENTIALS_FILE) {
      stage = "login_session";
      const {
        email,
        password,
        workspace_id: workspace,
      } = JSON.parse(
        readFileSync(process.env.A13N_LOGIN_CREDENTIALS_FILE, "utf8"),
      );
      const requests = [];
      let cookie;
      const session = await Client.loginSession({
        serviceUrl: process.env.A13N_SERVICE_URL,
        email,
        password,
        fetch: async (request) => {
          const path = new URL(request.url).pathname;
          const response = await fetch(request);
          if (path === "/api/v1/auth/login") {
            cookie = response.headers
              .getSetCookie()
              .map((value) => value.split(";", 1)[0])
              .find((value) => /^(?:__Host-)?a13n_session=/.test(value));
          } else {
            requests.push({
              path,
              workspace: request.headers.get("X-Workspace-ID"),
              cookie: request.headers.has("Cookie"),
            });
          }
          return response;
        },
      });
      try {
        const scoped = session.withOptions({ workspace });
        assert.ok(
          cookie,
          "Login must return a session cookie for the raw HTTP checks.",
        );
        for (const [path, get] of catalogs) {
          const raw = await fetch(new URL(path, client.serviceUrl), {
            headers: { Cookie: cookie },
            redirect: "error",
          });
          assert.equal(raw.status, 400);
          await raw.body?.cancel();
          await assert.rejects(get(session), /Select a workspace/);
          assert.equal(requests.length, 0);
          assert.equal((await get(scoped)).status, 200);
          assert.deepEqual(requests.splice(0), [
            { path, workspace, cookie: true },
          ]);
        }
        assert.equal((await scoped.agents(agentId).get()).id, agentId);
        stage = "app_provider_types";
        const { organization_id: organization } = await scoped
          .workspaces(workspace)
          .get();
        const apps = await scoped.organizations(organization).appPlugins.list();
        assert.ok(Array.isArray(apps.items));
        // The stock OSS runner installs no external Service Apps; the offline
        // installed consumer above covers a non-empty manifest in all runs.
        for (const app of apps.items) {
          assert.ok(Array.isArray(app.provider_types));
          for (const provider of app.provider_types) {
            assert.equal(typeof provider.kind, "string");
            assert.equal(typeof provider.type, "string");
          }
        }
        appProviderTypes = apps.items.length ? "passed" : "no_installed_apps";
      } finally {
        session.close();
      }
      login = "passed";
    }
    console.log(
      JSON.stringify({
        text: "passed",
        stream: "passed",
        stream_preview: previewCoverage,
        structured: "passed",
        item_patch: "passed",
        waiting: "passed",
        cancel: "passed",
        blocked_entry: "passed",
        blocking_tool: "passed",
        async_tool: "passed",
        failed: "passed",
        patch_partial_update: "passed",
        patch_field_errors: "passed",
        schedule_archive: "passed",
        asset_retire: "passed",
        run_summary: "passed",
        thread_browser_bindings: "passed",
        connections_archive_view: "passed",
        periodic_budgets: "passed",
        toolset_discovery: "passed",
        model_catalog: "passed",
        model_pricing: "passed",
        login_session: login,
        raw_etag: "passed",
        workspace_catalogs_api_key: "passed",
        app_provider_types: appProviderTypes,
        run_environment: "passed",
        trace_skill_filters: "passed",
      }),
    );
  } catch (error) {
    // Avoid recording request bodies, auth, Service URLs, error details and nested causes.
    console.error(
      JSON.stringify({
        stage,
        error: isA13nError(error)
          ? {
              kind: error.kind,
              status: error.status,
              code: error.code,
              requestId: error.requestId,
            }
          : { name: error?.name ?? "Error" },
      }),
    );
    process.exitCode = 1;
  } finally {
    client.close();
  }
}
