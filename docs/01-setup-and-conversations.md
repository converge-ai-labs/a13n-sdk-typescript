# Configure a client and continue a conversation

Use `new Client()` in Node.js with `A13N_SERVICE_URL` and `A13N_API_KEY` set. For an explicit Service URL, pass its key explicitly. In an Edge handler, pass credentials from the handler's environment bindings.

```ts
import { Client } from "@converge.ai/a13n";

const client = new Client({ serviceUrl, apiKey, fetch });
const agent = client.agents(agentId);
const run = await agent.run("Summarize the latest notes.", {
  signal: AbortSignal.timeout(30_000),
});
console.log(run.status, run.text);
```

Use `Client.public(serviceUrl)` for unauthenticated operations. See [browser sessions](05-browser-sessions.md) for browser authentication. To trust a private CA in Node, set `NODE_EXTRA_CA_CERTS` before starting Node or supply a Fetch implementation configured for that CA.

## Start and continue a Thread

The first `agent.run(input)` creates a Thread. Pass `{ thread: run.thread_id }` to reuse it, `{ fork: run.id }` to branch a sealed Run, or use `agent.chat({ thread })` to keep the Thread selection in a local helper.

```ts
const chat = agent.chat({ thread: run.thread_id });
const next = await chat.run("Expand the second point.");
console.log(chat.threadId, next.id, next.text);
```

Inputs can be a string, an array of strings and parts, or a native `MessagePayload`. Use `{ delivery: "next_run" }` to queue a separate Run instead of the default `steer` delivery. Service owns assignment and incorporation in both modes.

## Decode structured output

`run.output` is the direct JSON value. `run.text` returns a string only when the output is a string. Pass any Standard Schema validator or an object with `parse` to `await run.outputAs(schema)`.

```ts
const answer = await run.outputAs({
  parse(value) {
    if (typeof value !== "string") throw new TypeError("Expected text");
    return value.trim();
  },
});
```

## Submit now and wait later

```ts
const entry = await agent.submit("Start the report.", {
  idempotencyKey: jobId,
});
await saveJob({ threadId: entry.threadId, entryId: entry.id });
// Inside a later process:
const run = await client.threads(entry.threadId).inbox(entry.id).wait();
```

If a queued entry has a `blocked_by_run_id`, `wait()`, `agent.run()` and the Run stream raise `InboxEntryError`. Read `error.entry.blocked_by_run_id` to find the Run that needs attention. A `409` with reason `steer_incompatible` means the current Run cannot accept that steering input; select `next_run` if you want to queue a separate turn.

An inbox result binds only after `consumed`. A `withdrawn` or `failed` entry raises `InboxEntryError` even when it has a provisional `assigned_run_id`. A Run reaching `failed`, `waiting`, or `cancelled` is a valid result; inspect `run.status`.
