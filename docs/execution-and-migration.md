# Migrate to the 0.8.0 TypeScript SDK

This release replaces the pre-0.8.0 SDK API. Update authentication, navigation, and how you observe Run results together.

| Previous surface                  | 0.8.0 surface                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `createClient({ baseUrl, auth })` | `new Client({ serviceUrl, apiKey })`, `Client.public`, or `Client.loginSession` |
| `A13N_API_TOKEN`                  | `A13N_API_KEY`                                                                  |
| `client.api.agents.ref(id).get()` | `client.agents(id).get()`                                                       |
| Default `{ data, response }`      | Representation directly; `client.withRawResponse` for HTTP metadata             |
| Start/send Interaction            | `agent.run`, `agent.stream`, or `agent.submit`                                  |
| Run outcome wrapper               | Plain Run with `text`, `outputAs`, and `pendingCalls`                           |
| Per-operation workspace header    | `session.withOptions({ workspace })`                                            |

Use `client.runs(id).resume(answers)` for blocking tool responses and approvals. It returns the successor Run handle. Use the Thread's independent `toolExecutions` collection for async external tools; MCP elicitation lives under the Run's `mcpInputs` collection.
