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

function budgetWebhook(kind) {
  const warning = kind === "warning";
  return {
    id: "delivery",
    workspace_id: "workspace",
    occurred_at: "2026-11-30T12:00:00Z",
    type: `budget.${kind}`,
    budget: {
      id: "bgt_example",
      scope: warning ? "workspace" : "agent",
      agent_id: warning ? null : "agent_fixture",
      principal_id: null,
      metric: "usd",
      mode: "block",
      period: warning ? "month" : "day",
      timezone: "UTC",
      reset_day: warning ? 1 : null,
      reset_hour: 0,
    },
    alert: {
      id: "alert",
      kind,
      period_start: warning ? "2026-11-01T00:00:00Z" : "2026-11-30T00:00:00Z",
      period_end: "2026-12-01T00:00:00Z",
      threshold_percent: warning ? 80 : 100,
      limit_amount: "25.50",
      observed_amount: warning ? "20.50" : "25.75",
      unpriced_requests: 2,
    },
  };
}

test("unwrap accepts signed periodic budget warnings and exceeded alerts", async () => {
  for (const kind of ["warning", "exceeded"]) {
    const event = budgetWebhook(kind);
    const raw = JSON.stringify(event);
    assert.deepEqual(await webhooks.unwrap(raw, headers(raw), secret), {
      ...event,
      delivery_id: "delivery",
    });
  }
});

test("unwrap rejects signed budget payloads with missing fields, wrong field types or mismatched tags", async () => {
  const warning = budgetWebhook("warning");
  const exceeded = budgetWebhook("exceeded");
  for (const event of [
    { ...warning, budget: {} },
    { ...warning, alert: {} },
    { ...warning, alert: null },
    { ...warning, alert: { ...warning.alert, kind: "exceeded" } },
    { ...exceeded, alert: { ...exceeded.alert, kind: "warning" } },
    { ...warning, budget: { ...warning.budget, agent_id: undefined } },
    { ...warning, budget: { ...warning.budget, principal_id: 1 } },
    { ...warning, budget: { ...warning.budget, reset_day: "1" } },
    { ...exceeded, alert: { ...exceeded.alert, observed_amount: 25.75 } },
  ]) {
    const raw = JSON.stringify(event);
    await assert.rejects(webhooks.unwrap(raw, headers(raw), secret), {
      name: "WebhookVerificationError",
      reason: "invalid_payload",
    });
  }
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
