# Interaction and Control

`client.agents(agentId)` selects an Agent ID. `run(input, options)` submits and waits for the Run, `stream(input, options)` returns a local preview and result reader, and `submit(input, options)` returns the durable `InboxEntryHandle` without waiting for incorporation. The target is a new Thread, an existing `thread`, or a sealed `fork`. Delivery defaults to `steer`; `next_run` queues a separate Run. `agent.chat({ thread })` remembers the acknowledged Thread in a local helper and delegates subsequent invocations to the same verbs.

Inputs accept a string, ordered arrays of strings, parts and Assets, or a wire `MessagePayload`. Asset models are sent as native `asset_id` parts. Requests use the `input` wire field and preserve omitted and null values. Imported `messageHistory` is completed native model context accepted when creating a Thread; it is distinct from committed display Items. Run options retain their native grouping and do not change an accepted snapshot. Service owns configuration and authorization for new invocations, steering and forks.

The receipt's Run pointer can be provisional. `InboxEntryHandle.wait()` reads the exact entry until it is consumed and binds only to its `assigned_run_id` after consumption. Withdrawn, failed or blocked entries raise `InboxEntryError` with the entry view. The SDK reads `blocked_by_run_id` from that view and does not infer it by reading Run history. `runs(id).cancel()` requests cancellation; read the Run to establish its final status. Recover the handle with `client.threads(threadId).inbox(entryId)` in another process. `client.runs(id).result()` observes that exact Run. Both stop at completed, failed, cancelled or waiting and preserve the returned status. Local timeouts, cancellation and stream failures do not change the Service Run.

A Run exposes its original `output`, computed `text`, and `outputAs(schema)`. `text` is null for non-string output. `outputAs` supports Standard Schema's validator or an object with `parse`, without a schema-library dependency. The SDK adds no output assertion to normal Run reads.

## Independent interaction lifecycles

| Interaction               | Identity                          | Response and completion                                                           |
| ------------------------- | --------------------------------- | --------------------------------------------------------------------------------- |
| Blocking tool or approval | Run ID and pending `tool_call_id` | Submit one complete map with `resume`; observe the distinct successor Run         |
| Async external tool       | Thread ID and execution ID        | Send `succeed`, `fail` or native `respond`; read its independent `result`         |
| MCP elicitation           | Run ID and request ID             | Send `accept`, `decline` or `cancel`; discover requests from the interaction rail |

`resume(answers, { input })` sends approvals and call results in one atomic command. Returned values and optional new input preserve explicit null. `runTools` is opt-in; ordinary Run and stream helpers never invoke local tools. The loop handles only registered names and caller-approved decisions, converts tool exceptions to a failed result by default, and stops on an unresolved wait or its configured round bound. Service validates atomic answer coverage and successor eligibility.

The SDK generates a key before conversational writes when none is supplied. Durable callers persist a chosen key before dispatch and retry only the same logical request when the operation admits key replay. A lost acknowledgement gives no evidence of rollback. See [Protocol and Compatibility](05-protocol-and-compatibility.md) for error evidence and transport retries.
