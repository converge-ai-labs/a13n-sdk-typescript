# Protocol and Compatibility

`contract/source.json` pins the nine byte-preserved Service inputs. `contract/sdk-overlay.json` specifies operation exposure, resource navigation and pagination. OpenAPI supplies success and replay statuses, `If-Match`, safe repeat and rate-limit metadata. The generator verifies every OpenAPI operation against the overlay, including excluded ingress, and rejects duplicate SDK method names and function member collisions. It uses OpenAPI-generated structural types; no runtime model classes or schema compiler are required. The [migration guide](../docs/execution-and-migration.md) describes the clean break with the preceding SDK.

## HTTP evidence and retry policy

`A13nError` has stable `kind`, `status`, `code`, `reason`, and `requestId`. `isA13nError` identifies it across package copies. Service status errors preserve structured details and `Retry-After`. `APIStatusError.fieldIssues` exposes well-formed `details.fields` entries; `details` retains the full payload. Connection failure and timeout are distinct. A write sent without a reliable acknowledgement raises `UnknownOutcomeError`; the caller reconciles the durable resource before replay. The error retains the request key where applicable. Conditional failures expose the current ETag when Service supplies it.

Retries default to two. Only declared safe reads and replay-safe POSTs are eligible. The Connection callback and the Thread and Session SSE opening requests opt out of transport retry; stream recovery follows the stream reader's own policy. Keyed POSTs reuse the same key and replayable body. Requests with `If-Match` and non-replayable bodies do not retry. The SDK retries after the delay specified by `Retry-After` only if the delay is at most 60 seconds. Longer delays surface the HTTP failure without another request; a 429 surfaces `RateLimitError` unless a previous attempt left the write outcome unknown. Caller cancellation ends the wait. `onEvent` reports operation names, static route templates, methods, attempt counts and status without request data or secrets.

## Webhooks

`webhooks.unwrap` checks Standard Webhooks headers, the allowed timestamp window, and HMAC-SHA256 over the exact signed bytes using Web Crypto. It accepts multiple supported signatures and requires the signed payload's `id` to match `Webhook-Id`. The returned `delivery_id` is the verified delivery identity. Delivery deduplication belongs to the caller.

`run_attempt.*` events carry an `attempt`; `run.*` events can carry `attempt: null`. Both require a `run.schedule_origin` of `null` or an object with string `schedule_id` and `occurrence_id` fields.

`schedule_occurrence.*` events carry the wire `occurrence` summary with a string ID and a nonempty string status. The HTTP client's synthesized `etag` is available on HTTP resource responses only. `budget.warning` and `budget.exceeded` events carry a `budget` descriptor and an `alert` with thresholds, period bounds and decimal usage amounts.

## Verification boundaries

Local tests cover overlay coverage, wire projection, typed declarations, transport, streaming and installed npm package behavior. The #564 environment is the live Service acceptance boundary. Browser session and WebRTC mocks exercise SDK ownership and framing; deployment origin policy and provider media behavior require browser acceptance.
