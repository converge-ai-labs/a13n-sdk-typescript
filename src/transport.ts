import {
  APIConnectionError,
  APITimeoutError,
  statusError,
  UnexpectedResponseError,
  UnknownOutcomeError,
} from "./errors.js";
import { rateLimitStatus, retryAfterHeader } from "./http-policy.js";
import type { OperationSpec, RequestOptions } from "./resources/base.js";

export interface RequestEvent {
  readonly operation: string;
  readonly route: string;
  readonly method: string;
  readonly attempt: number;
  readonly phase: "start" | "response" | "retry" | "error";
  readonly status?: number;
}
export interface TransportOptions {
  fetch?: typeof globalThis.fetch;
  maxRetries?: number;
  /** Receives only operation names, route templates, status and attempt counts. */
  onEvent?: (event: RequestEvent) => void;
}
export type Credentials =
  | { type: "public" }
  | { type: "key"; apiKey: string }
  | {
      type: "session";
      csrf?: string;
      cookie?: string;
      origin: string;
      browser: boolean;
    };
const retryable = new Set([408, rateLimitStatus, 500, 502, 503, 504]);
const uncertain = new Set([408, 500, 502, 503, 504]);
const retryWaitLimitMs = 60_000;

export function delay(
  milliseconds: number,
  signal: AbortSignal,
): Promise<void> {
  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve();
    }, milliseconds);
    signal.addEventListener("abort", abort, { once: true });
  });
}
export async function abortable<T>(
  promise: Promise<T>,
  signal: AbortSignal,
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    if (signal.aborted) abort();
    void promise.then(
      (value) => {
        signal.removeEventListener("abort", abort);
        resolve(value);
      },
      (error: unknown) => {
        signal.removeEventListener("abort", abort);
        reject(error);
      },
    );
  });
}
function retryDelay(value: string | null, attempt: number) {
  const milliseconds =
    value === null
      ? NaN
      : /^\d+(\.\d+)?$/.test(value)
        ? Number(value) * 1000
        : Date.parse(value) - Date.now();
  if (Number.isNaN(milliseconds))
    return Math.min(retryWaitLimitMs, 250 * 2 ** attempt);
  return Math.max(0, milliseconds);
}
export function abortError(signal: AbortSignal): unknown {
  return signal.reason?.name === "TimeoutError"
    ? new APITimeoutError(undefined, signal.reason)
    : signal.reason;
}
export function serviceUrl(value: string): string {
  const url = new URL(value);
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw new TypeError(
      "serviceUrl must be an HTTP(S) URL without credentials, query or fragment.",
    );
  return url.href.replace(/\/+$/, "");
}
export function browserRuntime(): boolean {
  return typeof window !== "undefined" || "WorkerGlobalScope" in globalThis;
}

export class Transport {
  readonly baseUrl: string;
  readonly shutdown = new AbortController();
  readonly signal = this.shutdown.signal;
  private readonly fetcher: typeof globalThis.fetch;
  private readonly retries: number;
  private readonly onEvent: TransportOptions["onEvent"];
  constructor(
    url: string,
    readonly auth: Credentials,
    options: TransportOptions,
  ) {
    this.baseUrl = serviceUrl(url);
    this.fetcher = options.fetch ?? globalThis.fetch.bind(globalThis);
    this.retries = options.maxRetries ?? 2;
    this.onEvent = options.onEvent;
    if (!Number.isSafeInteger(this.retries) || this.retries < 0)
      throw new RangeError("maxRetries must be a nonnegative integer.");
  }

  requestSignal(signal?: AbortSignal): AbortSignal {
    return signal ? AbortSignal.any([this.signal, signal]) : this.signal;
  }

  async fetch(
    spec: OperationSpec,
    path: string,
    request: RequestOptions,
    workspace: string | undefined,
    signal: AbortSignal,
  ): Promise<Response> {
    if (signal.aborted) throw abortError(signal);
    const headers = new Headers(request.headers);
    // Pairing uses its own transport credential, even on an authenticated client.
    const auth: Credentials = spec.deviceCredentialHeader
      ? { type: "public" }
      : this.auth;
    if (spec.deviceCredentialHeader) {
      if (browserRuntime())
        throw new TypeError(
          "Device credentials are supported only in native runtimes.",
        );
      const url = new URL(this.baseUrl);
      if (
        url.protocol !== "https:" &&
        !["localhost", "[::1]"].includes(url.hostname) &&
        !/^127\.(?:\d{1,3}\.){2}\d{1,3}$/.test(url.hostname)
      )
        throw new TypeError(
          "Device credentials require HTTPS or a loopback Service URL.",
        );
      const token = request.deviceCredential;
      if (typeof token !== "string" || !token || /\s/.test(token))
        throw new TypeError(
          "Pass a deviceCredential token for native pairing.",
        );
      headers.set(spec.deviceCredentialHeader, `Bearer ${token}`);
    }
    const read = spec.method === "GET" || spec.method === "HEAD";
    const write = !read && spec.method !== "OPTIONS";
    if (auth.type === "key")
      headers.set("Authorization", `Bearer ${auth.apiKey}`);
    if (auth.type === "session") {
      if (spec.workspace && workspace) headers.set("X-Workspace-ID", workspace);
      if (spec.workspace && !workspace)
        throw new TypeError(
          "Select a workspace with client.withOptions({ workspace }) before accessing workspace resources.",
        );
      if (!auth.browser && auth.cookie) headers.set("Cookie", auth.cookie);
      if (write) {
        // Fetch owns Origin in browsers; server transports have no ambient Origin.
        if (!auth.browser) headers.set("Origin", auth.origin);
        if (auth.csrf) headers.set("X-CSRF-Token", auth.csrf);
      }
    }
    const idempotencyKey = headers.get("Idempotency-Key");
    const stream = request.body instanceof ReadableStream;
    const canRetry =
      !stream &&
      !headers.has("If-Match") &&
      ((spec.retry === "safe_read" && read) ||
        (spec.retry === "idempotent_keyed_post" && !!idempotencyKey) ||
        spec.retry === "safe_repeat_post");
    const emit = (
      phase: RequestEvent["phase"],
      attempt: number,
      status?: number,
    ) => {
      try {
        this.onEvent?.({
          phase,
          operation: spec.id,
          route: spec.path,
          method: spec.method,
          attempt,
          ...(status === undefined ? {} : { status }),
        });
      } catch {
        /* Observers cannot affect a request. */
      }
    };
    let previousUnknownWrite = false;
    for (let attempt = 0; ; attempt++) {
      if (signal.aborted) {
        if (previousUnknownWrite)
          throw new UnknownOutcomeError(idempotencyKey, abortError(signal));
        throw abortError(signal);
      }
      const init: RequestInit & { duplex?: "half" } = {
        method: spec.method,
        headers,
        signal,
        credentials: auth.type === "session" ? "include" : "omit",
        redirect: "error",
      };
      if (request.body !== undefined) init.body = request.body;
      if (stream) init.duplex = "half";
      const input = new Request(`${this.baseUrl}${path}`, init);
      let response: Response;
      emit("start", attempt);
      try {
        const pending = this.fetcher(input);
        void pending.then(
          (late) => {
            if (signal.aborted) void late.body?.cancel().catch(() => {});
          },
          () => {},
        );
        response = await abortable(pending, signal);
      } catch (cause) {
        if (!signal.aborted && canRetry && attempt < this.retries) {
          previousUnknownWrite ||= write;
          emit("retry", attempt);
          await delay(retryDelay(null, attempt), signal).catch(
            (error: unknown) => {
              throw write
                ? new UnknownOutcomeError(idempotencyKey, error)
                : abortError(signal);
            },
          );
          continue;
        }
        emit("error", attempt);
        if (write) throw new UnknownOutcomeError(idempotencyKey, cause);
        if (signal.aborted) throw abortError(signal);
        throw new APIConnectionError(cause);
      }
      emit("response", attempt, response.status);
      if (spec.statuses.includes(response.status)) {
        if (
          spec.id === "password_login" &&
          auth.type === "session" &&
          !auth.browser
        ) {
          const cookie = (
            response.headers.getSetCookie?.() ?? [
              response.headers.get("Set-Cookie") ?? "",
            ]
          )
            .map((part) => part.split(";", 1)[0]!)
            .find((part) => /^(?:__Host-)?a13n_session=/.test(part));
          if (cookie) auth.cookie = cookie;
        }
        return response;
      }
      if (response.ok) {
        void response.body?.cancel().catch(() => {});
        const error = new UnexpectedResponseError(
          `Unexpected successful status ${response.status} for ${spec.id}.`,
        );
        if (write)
          throw new UnknownOutcomeError(idempotencyKey, error, response);
        throw error;
      }
      // Infrastructure failures do not identify whether the write reached commit.
      const unknownWrite = write && uncertain.has(response.status);
      const wait = retryDelay(response.headers.get(retryAfterHeader), attempt);
      if (
        canRetry &&
        retryable.has(response.status) &&
        attempt < this.retries &&
        wait <= retryWaitLimitMs
      ) {
        previousUnknownWrite ||= unknownWrite;
        emit("retry", attempt, response.status);
        void response.body?.cancel().catch(() => {});
        await delay(wait, signal).catch((error: unknown) => {
          throw previousUnknownWrite
            ? new UnknownOutcomeError(idempotencyKey, error, response)
            : abortError(signal);
        });
        continue;
      }
      const payload: unknown = await abortable(
        response.json().catch(() => null),
        signal,
      ).catch((cause: unknown) => {
        if (write)
          throw new UnknownOutcomeError(idempotencyKey, cause, response);
        throw abortError(signal);
      });
      const error = statusError(response, payload);
      if (previousUnknownWrite || unknownWrite)
        throw new UnknownOutcomeError(idempotencyKey, error, response);
      throw error;
    }
  }
}
