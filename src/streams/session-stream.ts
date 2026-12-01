import { isA13nError, isRecord, UnexpectedResponseError } from "../errors.js";
import type { BinaryBody } from "../resources/base.js";
import {
  sessionFrameFields,
  type SessionStreamFrame as WireFrame,
} from "../session-stream-schema.js";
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
      if (
        !isRecord(data) ||
        sessionFrameFields[type].some(
          (key) => !Object.hasOwn(data as object, key),
        )
      )
        throw new UnexpectedResponseError(`Invalid Session ${type} frame.`);
      if (type === "items") {
        const items = data as unknown as Extract<
          WireFrame,
          { type: "items" }
        >["data"];
        if (!Array.isArray(items.items))
          throw new UnexpectedResponseError("Invalid Session items frame.");
        if (items.complete) fragments.delete(items.run_id);
        else {
          const assembly = new Fragments();
          const pending = items.continuation?.fragments?.pending;
          if (pending)
            assembly.restore(
              Object.fromEntries(
                Object.entries(pending).map(([id, part]) => [
                  id,
                  { count: part.count, parts: part.parts ?? [] },
                ]),
              ),
            );
          fragments.set(items.run_id, assembly);
        }
      }
      if (type === "gap" && typeof data.run_id === "string")
        fragments.delete(data.run_id);
      if (type === "delta") {
        if (
          !isRecord(data.event) ||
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
        if (!event) continue;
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
        if (error.status >= 400 && error.status < 500 && error.status !== 429)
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
