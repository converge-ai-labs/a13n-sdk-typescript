import { A13nError, isRecord } from "./errors.js";
import type { OccurrenceSummary, RunStatus } from "./public-models.js";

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
  );
export class WebhookVerificationError extends A13nError {
  constructor(reason: string, message: string) {
    super(message, "webhook", null, null, reason);
  }
}
function base64(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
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
    !(family === "occurrence" && isRecord(payload.occurrence))
  )
    throw new WebhookVerificationError(
      "invalid_payload",
      "Verified webhook contains an unsupported lifecycle payload.",
    );
  return { ...payload, delivery_id: id } as WebhookEvent;
}
