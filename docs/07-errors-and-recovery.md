# Recover from errors and verify webhooks

Catch `A13nError` with `isA13nError(error)`, which works across package copies. Inspect `kind`, `status`, `code`, `reason`, and `requestId` for handling and diagnostics.

```ts
import { isA13nError } from "@converge.ai/a13n";

try {
  await client.runs(runId).result({ signal: AbortSignal.timeout(30_000) });
} catch (error) {
  if (!isA13nError(error)) throw error;
  console.error({
    kind: error.kind,
    code: error.code,
    requestId: error.requestId,
  });
}
```

For a `BadRequestError` with code `invalid_argument`, use `fieldIssues` to associate each `{ field, reason }` with the relevant input. `details` retains the raw Service payload. HTTP 422 errors, including `invalid_skill_policy`, surface as `UnprocessableEntityError`.

A budget-blocked submission returns a `ConflictError` (409) with `reason: "budget_exceeded"`. Inspect `details.resets_at` for the Service's next reset time.

For a stale ETag (412), read the current resource and decide whether to apply your change again. For an unknown write outcome, inspect the durable resource; use the original idempotency key when replay is supported. Persist Thread and entry IDs from `submit()` to resume waiting after an interruption. Typed HTTP errors describe request failures; a Run may itself successfully return in a failed state.

Automatic retries cover only safe reads and OpenAPI-declared repeat-safe POSTs, with a stable key when required. Conditional writes and request streams are not retried. If `Retry-After` asks for more than 60 seconds, the SDK returns the HTTP error with the original header and leaves scheduling to the caller. The `onEvent` hook receives static route templates, attempt numbers, and HTTP statuses.

## Verify a lifecycle webhook

```ts
import { webhooks } from "@converge.ai/a13n";

const bytes = await request.arrayBuffer();
const event = await webhooks.unwrap(bytes, request.headers, webhookSecret);
await processOnce(event.delivery_id, event);
```

Pass the raw request bytes before JSON parsing. `unwrap` verifies HMAC-SHA256 and a five-minute timestamp window, then returns the typed lifecycle payload. The signed payload's `id` must match `Webhook-Id`. Use `delivery_id` to deduplicate retries and read the current Service resource when delivery ordering matters. For `schedule_occurrence.*` events, read the status and completion fields from `event.occurrence`. For `budget.warning` and `budget.exceeded`, read the budget scope and reset schedule from `event.budget`, and the threshold, period and decimal amounts from `event.alert`.
