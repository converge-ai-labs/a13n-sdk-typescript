import { A13nError, isRecord } from "./errors.js";
import type { Budget, OccurrenceSummary, RunStatus } from "./public-models.js";

type BaseEvent = {
  id: string;
  occurred_at: string;
  workspace_id: string;
  delivery_id: string;
};
interface RunEventFields {
  run: {
    id: string;
    session_id: string;
    thread_id: string;
    agent_id: string;
    agent_revision_id: string | null;
    status: RunStatus;
    trigger: string;
    wait_reason: string | null;
    failure: unknown;
    schedule_origin?: { schedule_id: string; occurrence_id: string } | null;
  };
  attempt: {
    id: string;
    number: number;
    status: string;
    start_reason: string;
    yield_reason: string | null;
    failure: unknown;
  } | null;
}
type BudgetAlertKind = "warning" | "exceeded";
type BudgetWebhookEvent<K extends BudgetAlertKind> = {
  type: `budget.${K}`;
  budget: Pick<
    Budget,
    | "id"
    | "scope"
    | "agent_id"
    | "principal_id"
    | "metric"
    | "mode"
    | "period"
    | "timezone"
    | "reset_day"
    | "reset_hour"
  >;
  alert: {
    id: string;
    kind: K;
    period_start: string;
    period_end: string;
    threshold_percent: number;
    limit_amount: string;
    observed_amount: string;
    unpriced_requests: number;
  };
};

export type WebhookEvent = BaseEvent &
  (
    | ({ type: `run.${string}` | `run_attempt.${string}` } & RunEventFields)
    | {
        type: `schedule.${string}`;
        schedule: {
          id: string;
          session_id: string;
          agent_id: string;
          name: string;
          state: string;
          pause_reason: string | null;
          version: number;
        };
      }
    | { type: `occurrence.${string}`; occurrence: OccurrenceSummary }
    | BudgetWebhookEvent<"warning">
    | BudgetWebhookEvent<"exceeded">
  );
export class WebhookVerificationError extends A13nError {
  constructor(reason: string, message: string) {
    super(message, "webhook", null, null, reason);
  }
}
function base64(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

function validBudgetAlert(
  budget: unknown,
  alert: unknown,
  kind: BudgetAlertKind,
): boolean {
  return (
    isRecord(budget) &&
    typeof budget.id === "string" &&
    typeof budget.scope === "string" &&
    (budget.agent_id === null || typeof budget.agent_id === "string") &&
    (budget.principal_id === null || typeof budget.principal_id === "string") &&
    typeof budget.metric === "string" &&
    typeof budget.mode === "string" &&
    typeof budget.period === "string" &&
    typeof budget.timezone === "string" &&
    (budget.reset_day === null || Number.isSafeInteger(budget.reset_day)) &&
    Number.isSafeInteger(budget.reset_hour) &&
    isRecord(alert) &&
    alert.kind === kind &&
    typeof alert.id === "string" &&
    typeof alert.period_start === "string" &&
    typeof alert.period_end === "string" &&
    Number.isSafeInteger(alert.threshold_percent) &&
    typeof alert.limit_amount === "string" &&
    typeof alert.observed_amount === "string" &&
    Number.isSafeInteger(alert.unpriced_requests)
  );
}

/** Verify the raw bytes before parsing JSON. Deduplicate verified deliveries by `delivery_id`. */
export async function unwrap(
  rawBody: string | ArrayBuffer | Uint8Array,
  headers: HeadersInit,
  secret: string,
  options: { toleranceSeconds?: number } = {},
): Promise<WebhookEvent> {
  const input = new Headers(headers);
  const id = input.get("webhook-id");
  const time = input.get("webhook-timestamp");
  const signature = input.get("webhook-signature");
  const tolerance = options.toleranceSeconds ?? 300;
  if (!Number.isFinite(tolerance) || tolerance < 0)
    throw new RangeError("toleranceSeconds must be finite and nonnegative.");
  if (
    !id ||
    !time ||
    !signature ||
    !/^\d+$/.test(time) ||
    !Number.isSafeInteger(Number(time))
  )
    throw new WebhookVerificationError(
      "invalid_headers",
      "Expected Standard Webhooks id, timestamp, and signature headers.",
    );
  if (Math.abs(Math.floor(Date.now() / 1000) - Number(time)) > tolerance)
    throw new WebhookVerificationError(
      "timestamp_outside_tolerance",
      "Webhook timestamp is outside the allowed replay window.",
    );
  let key: CryptoKey;
  try {
    if (!secret.startsWith("whsec_"))
      throw new TypeError("Wrong secret prefix");
    key = await globalThis.crypto.subtle.importKey(
      "raw",
      base64(secret.slice(6)),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
  } catch {
    throw new WebhookVerificationError(
      "invalid_secret",
      "Expected a base64-encoded whsec_ signing secret.",
    );
  }
  const encoder = new TextEncoder();
  const body =
    typeof rawBody === "string"
      ? encoder.encode(rawBody)
      : new Uint8Array(
          rawBody instanceof ArrayBuffer ? rawBody : rawBody.buffer,
          rawBody instanceof ArrayBuffer ? 0 : rawBody.byteOffset,
          rawBody.byteLength,
        );
  const prefix = encoder.encode(`${id}.${time}.`);
  const signed = new Uint8Array(prefix.byteLength + body.byteLength);
  signed.set(prefix);
  signed.set(body, prefix.byteLength);
  const valid = await Promise.all(
    signature
      .split(/\s+/)
      .filter((part) => part.startsWith("v1,"))
      .map(async (part) => {
        try {
          return await globalThis.crypto.subtle.verify(
            "HMAC",
            key,
            base64(part.slice(3)),
            signed,
          );
        } catch {
          return false;
        }
      }),
  );
  if (!valid.some(Boolean))
    throw new WebhookVerificationError(
      "invalid_signature",
      "Webhook signature did not match the supplied secret and raw body.",
    );
  let payload: unknown;
  try {
    payload = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(body),
    );
  } catch {
    throw new WebhookVerificationError(
      "invalid_payload",
      "Verified webhook payload is not valid UTF-8 JSON.",
    );
  }
  if (
    !isRecord(payload) ||
    typeof payload.id !== "string" ||
    typeof payload.workspace_id !== "string" ||
    typeof payload.occurred_at !== "string" ||
    typeof payload.type !== "string"
  )
    throw new WebhookVerificationError(
      "invalid_payload",
      "Verified webhook payload is missing its lifecycle identity.",
    );
  const family = payload.type.split(".")[0];
  if (
    !(
      (family === "run" || family === "run_attempt") &&
      isRecord(payload.run) &&
      (payload.attempt === null || isRecord(payload.attempt))
    ) &&
    !(family === "schedule" && isRecord(payload.schedule)) &&
    !(family === "occurrence" && isRecord(payload.occurrence)) &&
    !(
      (payload.type === "budget.warning" ||
        payload.type === "budget.exceeded") &&
      validBudgetAlert(
        payload.budget,
        payload.alert,
        payload.type === "budget.warning" ? "warning" : "exceeded",
      )
    )
  )
    throw new WebhookVerificationError(
      "invalid_payload",
      "Verified webhook contains an unsupported lifecycle payload.",
    );
  return { ...payload, delivery_id: id } as WebhookEvent;
}
