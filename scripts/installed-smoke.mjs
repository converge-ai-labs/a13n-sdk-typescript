import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Client, isA13nError } from "@converge.ai/a13n";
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
  const hello = "Hello from a13n scripted model.";
  try {
    await client.health();
    await client.ready();
    const agent = client.agents(process.env.A13N_AGENT);
    stage = "text";
    const result = await agent.run("say hello", wait);
    assert.equal(result.status, "completed");
    assert.equal(result.text, hello);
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
    stage = "structured";
    const structured = await agent.run("[json]", wait);
    assert.deepEqual(
      await structured.outputAs({
        "~standard": { validate: (value) => ({ value }) },
      }),
      { ok: true, answer: 42 },
    );
    stage = "blocking_tool";
    const reviewed = await client
      .agents(process.env.A13N_CLIENT_TOOL_AGENT)
      .runTools("[tool]", {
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
    assert.equal((await entry.result(wait)).status, "completed");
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
        blocking_tool: "passed",
        async_tool: "passed",
        failed: "passed",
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
