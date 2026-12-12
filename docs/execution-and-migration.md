# Migrate to the 1.0 TypeScript SDK

Update the SDK and Service together. The callable resource graph and the `agent.run`, `agent.stream`, and `agent.submit` helpers remain the entry points for Agent execution.

| Area                   | 1.0 migration                                                                                                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Schedule archive       | Call `client.schedules(id).archive({ ifMatch: schedule.etag })`; the result is the archived Schedule.                                                                                                                            |
| Asset retirement       | Call `client.assets(id).retire({ ifMatch: asset.etag })`; the result is the retired Asset.                                                                                                                                       |
| Thread browsers        | Read or replace the ordered bindings with `client.threads(id).browsers.get()` and `.replace()`. Use the Thread ETag for replacement. When submitting a new Thread, pass its initial `browserBindings` in the invocation options. |
| Connector triggers     | Call `enable`, `pause`, `reconcile`, or `retire` on `client.connectors.triggers(id)`.                                                                                                                                            |
| Run readback           | `client.runs.list()` returns `RunListItem` rows. `client.runs(id).get({ view: "compact" })` requests a `RunCompact`; `client.runs.summarize({ sealedAfter })` returns the aggregate `RunSummary`.                                |
| Partial updates        | Omit fields to keep them. Send `null` only when the request type allows clearing the value. Read `BadRequestError.fieldIssues` for structured validation errors.                                                                 |
| Models and Connections | Use `context_window_tokens` on pricing entries, `client.models(key).pricing()` for effective pricing, and `archiveView` to select archived, unarchived, or all Connections.                                                      |

Cloudflare deployment listings now support cursor iteration and retain the response's `available` flag. Bounded catalogs—including provider types, tool and event types, connector actions, and Thread mounts—return an `items` array without a continuation cursor.

Input and output types retain their wire distinctions. For example, `PriceComponentInput.price` accepts a number or decimal string, while `PriceComponentOutput.price` is a decimal string. Finding analysis creation uses the native focus filters; analysis readback exposes its scope and trigger.

For a pre-release install, select the candidate explicitly with `npm install @converge.ai/a13n@1.0.0-rc.1` after publication.
