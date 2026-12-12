import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  applyItemPatch,
  BadRequestError,
  Client,
  InboxEntryError,
  isA13nError,
} from "@converge.ai/a13n";
import { connect as connectBrowser } from "@converge.ai/a13n/realtime/browser";

if (!process.argv.includes("--live")) {
  const client = Client.public("https://service.invalid", {
    fetch: async (request) => {
      const route = new URL(request.url);
      if (route.pathname === "/healthz")
        return Response.json(
          { status: "ok" },
          { headers: { "X-Request-ID": "installed-healthy" } },
        );
      assert.equal(route.pathname, "/api/v1/memories/m/files/notes%2Fa.md");
      return Response.json({ id: "file", version: 9 });
    },
  });
  assert.equal((await client.health()).status, "ok");
  assert.equal(
    (await client.withRawResponse.health()).requestId,
    "installed-healthy",
  );
  assert.equal(
    (await client.memories("m").files("notes/a.md").read()).etag,
    '"file:9"',
  );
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
    stage = "patch_partial_update";
    const initial = await agent.get();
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
    let login = "not_run";
    if (process.env.A13N_LOGIN_CREDENTIALS_FILE) {
      stage = "login_session";
      const {
        email,
        password,
        workspace_id: workspace,
      } = JSON.parse(
        readFileSync(process.env.A13N_LOGIN_CREDENTIALS_FILE, "utf8"),
      );
      const session = await Client.loginSession({
        serviceUrl: process.env.A13N_SERVICE_URL,
        email,
        password,
      });
      try {
        assert.equal(
          (
            await session
              .withOptions({ workspace })
              .agents(process.env.A13N_AGENT)
              .get()
          ).id,
          process.env.A13N_AGENT,
        );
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
        model_pricing: "passed",
        login_session: login,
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
