# a13n Service SDK for TypeScript

Use the TypeScript SDK for [Agent Foundation (a13n)](https://a13n.dev/) Service to run agents and manage their resources from Node.js, a Fetch-compatible edge runtime, or a browser session. See the [Service SDK guide](https://a13n.dev/docs/a13n-service/sdks/) for setup and integration examples.

The package is ESM, includes TypeScript declarations, and has no runtime dependencies. Version `1.0.0` targets Service `1.0.0` using a [pinned Service contract snapshot](contract/source.json).

```bash
npm install @converge.ai/a13n@1.0.0
```

## Quickstart

Set `A13N_SERVICE_URL`, `A13N_API_KEY`, and `A13N_AGENT` in your Node.js environment. The Agent must already exist in the API key's workspace.

```ts
import { Client } from "@converge.ai/a13n";

const client = new Client();
const agent = client.agents(process.env.A13N_AGENT!);
const chat = agent.chat();
const first = await chat.run("Say hello in one sentence.");
console.log(first.status, first.text);
const next = await chat.run("Now say it in Spanish.");
console.log(next.text);
client.close();
```

`agent.run()` returns the authoritative Run, including `waiting`, `failed`, and `cancelled` states. Use `agent.stream()` for a live preview or `agent.submit()` to persist the durable inbox identity and wait in a separate process.

## Common tasks

| Task                        | API                                                                         |
| --------------------------- | --------------------------------------------------------------------------- |
| List and edit Agents        | `client.agents.list()` and `client.agents(id).update(patch, { ifMatch })`   |
| Continue an existing Thread | `client.agents(id).chat({ thread: threadId })`                              |
| Iterate cursor pages        | `for await (const agent of client.agents.list())`                           |
| Inspect HTTP metadata       | `client.withRawResponse.agents(id).get()`                                   |
| Respond to an external tool | `client.threads(threadId).toolExecutions(executionId).succeed(value)`       |
| Manage periodic budgets     | `client.budgets.list()` and `client.budgets(id).update(patch, { ifMatch })` |
| Apply display changes       | `applyItemPatch(items, delta.item)`                                         |
| Verify a lifecycle webhook  | `webhooks.unwrap(rawBody, headers, secret)`                                 |
| Stream a voice call         | `client.realtime.connect(ticket)` or `@converge.ai/a13n/realtime/browser`   |

Start with the [TypeScript guides](docs/README.md). When upgrading to Service `1.0.0`, follow the [migration guide](docs/execution-and-migration.md) for webhook, Session stream, and tool-name compatibility. The [SDK contract](spec/README.md) and [published OpenAPI](openapi.json) describe the resource and wire surfaces. See [Contributing](CONTRIBUTING.md) for generation, checks, and installed-package acceptance.
