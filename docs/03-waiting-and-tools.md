# Respond to tools and approvals

Blocking Run decisions, asynchronous external tools, and MCP elicitation have separate identities and completion rules.

## Resume a waiting Run

```ts
import { approve, returned } from "@converge.ai/a13n";

const run = await client.agents(agentId).run("Review this draft.");
if (run.status === "waiting") {
  const answers = Object.fromEntries([
    ...run.pendingApprovals.map((call) => [call.tool_call_id, approve()]),
    ...run.pendingCalls.map((call) => [
      call.tool_call_id,
      returned("reviewed"),
    ]),
  ]);
  const successor = await client.runs(run.id).resume(answers);
  console.log((await successor.result()).text);
}
```

Supply the complete answer map by `tool_call_id`. Use `deny(reason)` for a rejected approval or `failed(message)` for a failed blocking tool. Validate and approve actions according to your own application's permissions before returning an answer.

## Opt into local tool execution

```ts
const run = await client.agents(agentId).runTools("Review the draft.", {
  tools: { local_review: async (args) => reviewDraft(args) },
  onApproval: (call) => askReviewer(call),
  maxRounds: 5,
});
```

`runTools` handles matching calls, converts thrown handler errors into failed tool results, and follows each successor Run. An unanswered approval or an unregistered tool leaves the Run waiting. Ordinary `run` never invokes local tools.

## Complete an asynchronous tool execution

```ts
const executions = client.threads(threadId).toolExecutions;
for await (const pending of executions.list({
  active: true,
  kind: "external",
})) {
  if (pending.tool_name !== "async_review") continue;
  const tool = executions(pending.execution_id);
  await tool.succeed(await reviewExecution(pending));
}
```

Call `fail(message)` or `respond(response)` to return another execution outcome. `result()` reads that execution's retained result. This workflow resumes the external execution; it does not call the blocking Run resume endpoint.

## Respond to MCP elicitation

```ts
const requests = client.runs(runId).mcpInputs;
const request = requests(requestId);
await request.accept({ destination: "archive" });
```

Use `decline()` or `cancel()` when the user refuses or abandons the request. Obtain request IDs from `requests.list()` or the Session stream's `interactions` frame.
