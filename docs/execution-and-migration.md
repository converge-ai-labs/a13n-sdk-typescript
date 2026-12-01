# Migrate to the 0.9.0 TypeScript SDK

## From 0.8.0

| Previous surface                | 0.9.0 surface                                                               |
| ------------------------------- | --------------------------------------------------------------------------- |
| Request and inbox `payload`     | `input` on the wire; high-level `agent.run(input)` is unchanged             |
| `client.runs(id).interrupt()`   | `client.runs(id).cancel()`                                                  |
| `entry.result()`                | `entry.wait()`; `RunStream.result()` and exact Run `result()` are unchanged |
| `delta.item` item reference     | `delta.item` is an `ItemPatch` or `null`; apply it with `applyItemPatch`    |
| Session snapshot `continuation` | Seed display from `items`; snapshots carry no client fold state             |

`InboxEntryError.entry.blocked_by_run_id` identifies a Run blocking a pending entry. Allow `waiting` in Item state and treat `steer_incompatible` as a specific `ConflictError.reason` when submitting steering input.

## From releases before 0.8.0

The current SDK uses the callable resource model introduced in 0.8.0. Update authentication, navigation, and how you observe Run results together.

| Previous surface                  | Current surface                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `createClient({ baseUrl, auth })` | `new Client({ serviceUrl, apiKey })`, `Client.public`, or `Client.loginSession` |
| `A13N_API_TOKEN`                  | `A13N_API_KEY`                                                                  |
| `client.api.agents.ref(id).get()` | `client.agents(id).get()`                                                       |
| Default `{ data, response }`      | Representation directly; `client.withRawResponse` for HTTP metadata             |
| Start/send Interaction            | `agent.run`, `agent.stream`, or `agent.submit`                                  |
| Run outcome wrapper               | Plain Run with `text`, `outputAs`, and `pendingCalls`                           |
| Per-operation workspace header    | `session.withOptions({ workspace })`                                            |

Use `client.runs(id).resume(answers)` for blocking tool responses and approvals. It returns the successor Run handle. Use the Thread's independent `toolExecutions` collection for async external tools; MCP elicitation lives under the Run's `mcpInputs` collection.
