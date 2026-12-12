import { rateLimitStatus, retryAfterHeader } from "./http-policy.js";

/** Stable across bundles, workers and realms. Narrow on `kind` or `status`. */
export class A13nError extends Error {
  readonly a13nError = true;
  constructor(
    message: string,
    readonly kind: ErrorKind,
    readonly status: number | null = null,
    readonly code: string | null = null,
    readonly reason: string | null = null,
    readonly requestId: string | null = null,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = new.target.name;
  }
}
export type ErrorKind =
  | "api_status"
  | "connection"
  | "timeout"
  | "unknown_outcome"
  | "inbox_entry"
  | "unexpected_response"
  | "webhook"
  | "output_validation";
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
export function isA13nError(error: unknown): error is A13nError {
  return (
    isRecord(error) &&
    error.a13nError === true &&
    typeof error.kind === "string" &&
    typeof error.message === "string"
  );
}
export class APIError extends A13nError {}

export interface FieldIssue {
  readonly field: string;
  readonly reason: string;
}

export class APIStatusError extends APIError {
  /** Structured field validation errors; raw Service details remain available. */
  get fieldIssues(): readonly FieldIssue[] {
    const fields = this.details.fields;
    if (!Array.isArray(fields)) return [];
    return fields.flatMap((issue: unknown) =>
      isRecord(issue) &&
      typeof issue.field === "string" &&
      typeof issue.reason === "string"
        ? [{ field: issue.field, reason: issue.reason }]
        : [],
    );
  }

  constructor(
    status: number,
    code: string,
    message: string,
    readonly details: Record<string, unknown>,
    requestId: string | null,
    readonly retryAfter: string | null,
  ) {
    const current =
      status === 412 && typeof details.current_etag === "string"
        ? ` Refresh the representation (current ETag ${details.current_etag}).`
        : "";
    const hint =
      status === 428
        ? " Pass the current resource ETag as ifMatch."
        : status === 401
          ? " Verify the API key or sign in again."
          : "";
    super(
      `${message}${hint}${current}${requestId ? ` [request ${requestId}]` : ""}`,
      "api_status",
      status,
      code,
      typeof details.reason === "string" ? details.reason : null,
      requestId,
    );
  }
}
export class BadRequestError extends APIStatusError {}
export class AuthenticationError extends APIStatusError {}
export class PermissionDeniedError extends APIStatusError {}
export class NotFoundError extends APIStatusError {}
export class ConflictError extends APIStatusError {}
export class PreconditionFailedError extends APIStatusError {}
export class UnprocessableEntityError extends APIStatusError {}
export class PreconditionRequiredError extends APIStatusError {}
export class RateLimitError extends APIStatusError {}
export class InternalServerError extends APIStatusError {}

export class APIConnectionError extends APIError {
  constructor(cause: unknown) {
    super(
      "Could not reach a13n Service. Verify the Service URL and network connection.",
      "connection",
      null,
      null,
      null,
      null,
      { cause },
    );
  }
}
export class APITimeoutError extends APIError {
  constructor(
    readonly timeoutMs?: number,
    cause?: unknown,
  ) {
    super(
      timeoutMs === undefined
        ? "The request timed out."
        : `Observation timed out after ${timeoutMs} ms. Recover using the durable resource ID.`,
      "timeout",
      null,
      null,
      null,
      null,
      { cause },
    );
  }
}
export class UnexpectedResponseError extends A13nError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, "unexpected_response", null, null, null, null, options);
  }
}
export class UnknownOutcomeError extends A13nError {
  constructor(
    readonly idempotencyKey: string | null,
    cause: unknown,
    response?: Response,
  ) {
    super(
      `The write outcome is unknown. Check the resource before retrying.${idempotencyKey ? ` Retain idempotency key ${idempotencyKey}.` : ""}${response?.headers.get("X-Request-ID") ? ` [request ${response.headers.get("X-Request-ID")}]` : ""}`,
      "unknown_outcome",
      response?.status ?? null,
      null,
      null,
      response?.headers.get("X-Request-ID") ?? null,
      { cause },
    );
  }
}
export class InboxEntryError extends A13nError {
  constructor(readonly entry: import("./public-models.js").InboxEntry) {
    super(
      entry.blocked_by_run_id
        ? `Inbox entry ${entry.id} is blocked by Run ${entry.blocked_by_run_id}. Resolve that Run before waiting again.`
        : `Inbox entry ${entry.id} was ${entry.status} without being consumed. Inspect the entry before submitting again.`,
      "inbox_entry",
      null,
      null,
      entry.blocked_by_run_id ? "blocked" : entry.status,
    );
  }
}
const statusTypes: Record<number, typeof APIStatusError> = {
  400: BadRequestError,
  401: AuthenticationError,
  403: PermissionDeniedError,
  404: NotFoundError,
  409: ConflictError,
  412: PreconditionFailedError,
  422: UnprocessableEntityError,
  428: PreconditionRequiredError,
  [rateLimitStatus]: RateLimitError,
};
export function statusError(
  response: Response,
  payload: unknown,
): APIStatusError {
  const error =
    isRecord(payload) && isRecord(payload.error) ? payload.error : {};
  const Constructor =
    statusTypes[response.status] ??
    (response.status >= 500 ? InternalServerError : APIStatusError);
  return new Constructor(
    response.status,
    typeof error.code === "string" ? error.code : "http_error",
    typeof error.message === "string"
      ? error.message
      : `Service request failed (${response.status}).`,
    isRecord(error.details) ? error.details : {},
    typeof error.request_id === "string"
      ? error.request_id
      : response.headers.get("X-Request-ID"),
    response.headers.get(retryAfterHeader),
  );
}
