import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { WebhookVerificationError, webhooks } from "../dist/index.js";

const key = Buffer.from("signing-secret-for-test");
const secret = `whsec_${key.toString("base64")}`;
const payload = {
  id: "event",
  workspace_id: "workspace",
  occurred_at: "2026-01-01T00:00:00Z",
  type: "run.completed",
  run: { id: "run", status: "completed", notice: "你好" },
  attempt: null,
};
function headers(raw, timestamp = Math.floor(Date.now() / 1000)) {
  const signature = createHmac("sha256", key)
    .update(`delivery.${timestamp}.`)
    .update(raw)
    .digest("base64");
  return new Headers({
    "Webhook-Id": "delivery",
    "Webhook-Timestamp": String(timestamp),
    "Webhook-Signature": `v2,unsupported v1,bad v1,${signature}`,
  });
}

test("unwrap verifies exact bytes, rotation signatures, case-insensitive names and signed delivery identity", async () => {
  const bytes = Buffer.from(
    JSON.stringify({ ...payload, delivery_id: "untrusted-overrides" }),
  );
  const view = Buffer.concat([Buffer.from("prefix"), bytes]).subarray(6);
  const event = await webhooks.unwrap(view, headers(bytes), secret);
  assert.equal(event.delivery_id, "delivery");
  assert.deepEqual(event.run, payload.run);
  assert.equal(event.type, "run.completed");
  const schedule = JSON.stringify({
    ...payload,
    type: "schedule.paused",
    schedule: { id: "schedule" },
  });
  assert.equal(
    (await webhooks.unwrap(schedule, headers(schedule), secret)).schedule.id,
    "schedule",
  );
});

test("unwrap rejects byte changes, malformed keys, expired/future timestamps and signed invalid JSON", async (t) => {
  const raw = JSON.stringify(payload);
  const now = Math.floor(Date.now() / 1000);
  t.mock.method(Date, "now", () => now * 1000);
  const check = (reason) => (error) =>
    error instanceof WebhookVerificationError &&
    error.reason === reason &&
    error.kind === "webhook";
  await assert.rejects(
    webhooks.unwrap(raw + " ", headers(raw), secret),
    check("invalid_signature"),
  );
  await assert.rejects(
    webhooks.unwrap(raw, headers(raw), "not-a-secret"),
    check("invalid_secret"),
  );
  await assert.rejects(
    webhooks.unwrap(raw, headers(raw, now - 301), secret),
    check("timestamp_outside_tolerance"),
  );
  await assert.rejects(
    webhooks.unwrap(raw, headers(raw, now + 301), secret),
    check("timestamp_outside_tolerance"),
  );
  await assert.rejects(
    webhooks.unwrap("bad!", headers("bad!"), secret),
    check("invalid_payload"),
  );
  await assert.rejects(
    webhooks.unwrap(raw, {}, secret),
    check("invalid_headers"),
  );
});
