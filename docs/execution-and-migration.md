# Upgrade the TypeScript SDK

The callable resource graph and the `agent.run`, `agent.stream`, and `agent.submit` helpers remain the entry points for Agent execution.

## Service 1.7.0: Run options and egress credentials

`RunOptions` and `RunOptionsInput` remain invocation input types. Set `options.configuration.private_network_access` to `"deny"` or `"allow_local"` to select a policy. Omit it or pass `null` to inherit the host-selected policy. Inbox Entries echo the submitted value; Runs report the resolved policy when the configuration is present. This distinction also applies to Session stream snapshots. Existing `RunOptionsOutput`, `RunConfiguration`, and `RunConfigurationOutput` annotations can represent either readback. Use `RunView["options"]` to type the resolved Run options specifically.

Inline credential creation and rotation still accept `value`. For a credential backed by a Secret Store, pass `secret_ref` instead. The request types now form a union that requires exactly one source. Narrow to the inline branch before reading `value` as a string. If you build credential response fixtures, include `source` (`"inline"` or `"external"`) and `secret_store_id` (a Store ID or `null`). See [Manage Secret Stores and egress credentials](06-generated-resources.md#manage-secret-stores-and-egress-credentials).

## Service 1.0.0: Schedule occurrence webhooks and Session events

Update webhook handlers that tested for `occurrence.*` to use Service's `schedule_occurrence.*` event types, such as `schedule_occurrence.submitted` and `schedule_occurrence.completed`. The summary remains in `event.occurrence`. `webhooks.unwrap()` checks that the signed payload's `id` matches `Webhook-Id`; use the returned `delivery_id` for deduplication. A `run_attempt.*` event carries a non-null `attempt`.

Session SSE still uses the event name `occurrence`. The SDK delivers any nonempty `occurrence.status` string and continues reading the stream. Keep a fallback when branching over known statuses so a future Service status can be retained or displayed.

## MCP and connector tool names

MCP and connector configurations default to prefixing, a behavior introduced in Service `0.23.0`. Omit `tool_prefix` or set it to `true` to let Service derive a prefix. Set `tool_prefix: false` explicitly where an integration depends on the upstream tool names, or use a string to assign a stable prefix. Check prompts and rules that match tool names after upgrading.

An Agent's `connection_tools` selection can inherit the connection default by omitting `tool_prefix` or passing `null`. Preserve `tool_prefix_explicit` when copying resolved selections from a revision: a string with `tool_prefix_explicit: false` records an inherited prefix. Call `client.agents.toolsets.list({ connectionIds })` to inspect the resolved `default_tool_prefix` and stable `fallback_group_name` of each connection.

## Other capabilities from the 0.x releases

- [Manage periodic budgets](06-generated-resources.md#manage-periodic-budgets) with cursor pages, decimal amounts, and conditional edits and resets.
- [Configure discovery and audio input](06-generated-resources.md#configure-discovery-and-audio-input) with `platform_groups` and `audio_input.max_audio_bytes`.
- [Consume desktop overlays](02-streaming-and-readback.md#observe-desktop-overlays) in Realtime and SSE. [Verify budget alerts](07-errors-and-recovery.md#verify-a-lifecycle-webhook) in signed webhook deliveries.

## Earlier Service 0.20.0 changes

| Area                   | Service 0.20.0 migration                                                                                                                                                                                                         |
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
