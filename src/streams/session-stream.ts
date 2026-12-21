import { isA13nError, isRecord, UnexpectedResponseError } from "../errors.js";
import type { BinaryBody } from "../resources/base.js";
import {
  sessionFrameFields,
  type SessionStreamFrame as WireFrame,
} from "../session-stream-schema.js";
import { rateLimitStatus } from "../http-policy.js";
import { isItemPatch } from "./item-patch.js";
import { delay } from "../transport.js";
import { Fragments, type AGUIEvent } from "./ag-ui.js";
import { decodeSseDetailed, TruncatedStreamError } from "./sse.js";

type Delta = Extract<WireFrame, { type: "delta" }>;
export type SessionStreamFrame =
  | Exclude<WireFrame, Delta>
  | {
      type: "delta";
      data: Omit<Delta["data"], "event"> & { event: AGUIEvent };
    };
export type SessionStreamEvent =
  SessionStreamFrame | { type: "snapshot_reset" };
export interface SessionStreamOptions {
  signal?: AbortSignal;
  reconnect?: boolean;
  maxFrameCharacters?: number;
}

async function* connection(
  stream: BinaryBody,
  options: SessionStreamOptions,
): AsyncGenerator<SessionStreamFrame> {
  const fragments = new Map<string, Fragments>();
  try {
    if (
      !stream.response.headers
        .get("Content-Type")
        ?.startsWith("text/event-stream")
    )
      throw new UnexpectedResponseError("Expected a Session event stream.");
    for await (const frame of decodeSseDetailed(
      stream.body,
      options.signal,
      options.maxFrameCharacters ?? Infinity,
    )) {
      if (!Object.hasOwn(sessionFrameFields, frame.event)) continue;
      if (frame.idPresent)
        throw new UnexpectedResponseError(
          "A Session frame cannot carry a replay cursor.",
        );
      let data: unknown;
      try {
        data = JSON.parse(frame.data);
      } catch {
        throw new UnexpectedResponseError("Invalid Session frame JSON.");
      }
      const type = frame.event as keyof typeof sessionFrameFields;
      if (!isRecord(data))
        throw new UnexpectedResponseError(`Invalid Session ${type} frame.`);
      const record = data;
      if (sessionFrameFields[type].some((key) => !Object.hasOwn(record, key)))
        throw new UnexpectedResponseError(`Invalid Session ${type} frame.`);
      if (type === "items") {
        if (typeof data.run_id !== "string" || !Array.isArray(data.items))
          throw new UnexpectedResponseError("Invalid Session items frame.");
        fragments.delete(data.run_id);
      }
      if (type === "gap" && typeof data.run_id === "string")
        fragments.delete(data.run_id);
      if (
        type === "occurrence" &&
        (!isRecord(data.occurrence) ||
          typeof data.occurrence.status !== "string" ||
          data.occurrence.status.length === 0)
      )
        throw new UnexpectedResponseError("Invalid Session occurrence frame.");
      if (type === "delta") {
        if (
          !isRecord(data.event) ||
          (data.item !== null && !isItemPatch(data.item)) ||
          typeof data.run_id !== "string" ||
          typeof data.sequence !== "number" ||
          typeof data.attempt !== "number"
        )
          throw new UnexpectedResponseError("Invalid Session delta frame.");
        let assembly = fragments.get(data.run_id);
        if (!assembly) {
          assembly = new Fragments();
          fragments.set(data.run_id, assembly);
        }
        const event = assembly.accept(data.event);
        data = { ...data, event };
      }
      yield { type, data } as SessionStreamFrame;
    }
  } finally {
    await stream.close();
  }
}

export async function* sessionStream(
  open: (signal: AbortSignal) => Promise<BinaryBody>,
  shutdown: AbortSignal,
  options: SessionStreamOptions = {},
): AsyncGenerator<SessionStreamEvent> {
  const signal = options.signal
    ? AbortSignal.any([shutdown, options.signal])
    : shutdown;
  let failures = 0;
  for (;;) {
    signal.throwIfAborted();
    let retry = 0;
    const opened = Date.now();
    try {
      yield* connection(await open(signal), { ...options, signal });
    } catch (error) {
      if (
        !options.reconnect ||
        signal.aborted ||
        (error instanceof UnexpectedResponseError &&
          !(error instanceof TruncatedStreamError))
      )
        throw error;
      if (isA13nError(error) && error.status !== null) {
        if (
          error.status >= 400 &&
          error.status < 500 &&
          error.status !== rateLimitStatus
        )
          throw error;
        const header =
          "retryAfter" in error && typeof error.retryAfter === "string"
            ? error.retryAfter
            : null;
        if (header !== null) {
          const seconds = Number(header);
          retry =
            Math.max(
              0,
              Number.isFinite(seconds)
                ? seconds * 1_000
                : Date.parse(header) - Date.now(),
            ) || 0;
        }
      }
    }
    if (!options.reconnect) return;
    if (Date.now() - opened >= 30_000) failures = 0;
    await delay(
      retry || Math.random() * Math.min(30_000, 500 * 2 ** failures++),
      signal,
    );
    yield { type: "snapshot_reset" };
  }
}
