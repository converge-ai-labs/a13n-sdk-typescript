import { isRecord, UnexpectedResponseError } from "../errors.js";
import type { SessionStreamSchemas } from "../session-stream-schema.js";

export type Citation = SessionStreamSchemas["Citation"];
export type TextMessage = Omit<SessionStreamSchemas["Item"], "kind"> & {
  kind: "text_message";
  readonly citations: readonly Citation[];
};
export function asTextMessage(
  value: SessionStreamSchemas["Item"],
): TextMessage | undefined {
  if (value.kind !== "text_message") return undefined;
  if (!Object.hasOwn(value, "citations"))
    Object.defineProperty(value, "citations", {
      get: () => value.content.citations ?? [],
    });
  return value as TextMessage;
}
type EventFields = {
  timestamp?: number;
  subagentRunId?: string | null;
  metadata?: Record<string, unknown> | null;
};
export type TextCitationsEvent = EventFields & {
  type: "CUSTOM";
  name: "a13n.text_citations";
  value: {
    thread_id: string;
    run_id: string;
    sequence: number;
    occurred_at: string;
    event: { message_id: string; citations: Citation[]; replace?: boolean };
  };
};
export type UnknownEvent = {
  type: "UNKNOWN";
  eventType: string;
  raw: Record<string, unknown>;
};
export type AGUIEvent =
  | (EventFields &
      (
        | { type: "TEXT_MESSAGE_START"; messageId: string; role: string }
        | { type: "TEXT_MESSAGE_CONTENT"; messageId: string; delta: string }
        | { type: "TEXT_MESSAGE_END"; messageId: string }
        | {
            type: "RUN_STARTED" | "RUN_FINISHED";
            runId: string;
            threadId: string;
          }
        | { type: "RUN_ERROR"; message: string; code?: string }
        | {
            type: "TOOL_CALL_START";
            toolCallId: string;
            toolCallName: string;
            parentMessageId?: string;
          }
        | { type: "TOOL_CALL_ARGS"; toolCallId: string; delta: string }
        | { type: "TOOL_CALL_END"; toolCallId: string }
        | {
            type: "TOOL_CALL_RESULT";
            messageId: string;
            toolCallId: string;
            content: string;
            role?: string;
          }
        | {
            type: "REASONING_MESSAGE_START" | "REASONING_MESSAGE_END";
            messageId: string;
          }
        | {
            type: "REASONING_MESSAGE_CONTENT";
            messageId: string;
            delta: string;
          }
        | { type: "STATE_SNAPSHOT"; snapshot: unknown }
        | { type: "STATE_DELTA"; delta: unknown[] }
        | { type: "MESSAGES_SNAPSHOT"; messages: unknown[] }
        | { type: "STEP_STARTED" | "STEP_FINISHED"; stepName: string }
        | { type: "CUSTOM"; name: string; value: unknown }
        | { type: "RAW"; event: unknown; source?: string }
      ))
  | TextCitationsEvent
  | UnknownEvent;

const required: Record<string, readonly string[]> = {
  TEXT_MESSAGE_START: ["messageId", "role"],
  TEXT_MESSAGE_CONTENT: ["messageId", "delta"],
  TEXT_MESSAGE_END: ["messageId"],
  RUN_STARTED: ["runId", "threadId"],
  RUN_FINISHED: ["runId", "threadId"],
  RUN_ERROR: ["message"],
  TOOL_CALL_START: ["toolCallId", "toolCallName"],
  TOOL_CALL_ARGS: ["toolCallId", "delta"],
  TOOL_CALL_END: ["toolCallId"],
  TOOL_CALL_RESULT: ["messageId", "toolCallId", "content"],
  REASONING_MESSAGE_START: ["messageId"],
  REASONING_MESSAGE_CONTENT: ["messageId", "delta"],
  REASONING_MESSAGE_END: ["messageId"],
  STATE_SNAPSHOT: ["snapshot"],
  STATE_DELTA: ["delta"],
  MESSAGES_SNAPSHOT: ["messages"],
  STEP_STARTED: ["stepName"],
  STEP_FINISHED: ["stepName"],
  CUSTOM: ["name", "value"],
  RAW: ["event"],
};
export function agui(raw: Record<string, unknown>): AGUIEvent {
  if (typeof raw.type !== "string")
    throw new UnexpectedResponseError("AG-UI event has no type.");
  if (!Object.hasOwn(required, raw.type))
    return { type: "UNKNOWN", eventType: raw.type, raw };
  if (required[raw.type]!.some((name) => !Object.hasOwn(raw, name)))
    throw new UnexpectedResponseError(`Incomplete ${raw.type} AG-UI event.`);
  return raw as AGUIEvent;
}
export function isTextCitationsEvent(
  event: AGUIEvent,
): event is TextCitationsEvent {
  return (
    event.type === "CUSTOM" &&
    event.name === "a13n.text_citations" &&
    isRecord(event.value) &&
    isRecord(event.value.event) &&
    typeof event.value.event.message_id === "string" &&
    Array.isArray(event.value.event.citations)
  );
}

interface Fragment {
  count: number;
  parts: string[];
}
/** Transport assembly only; display folding and durable Items remain Service-owned. */
export class Fragments {
  private readonly pending = new Map<string, Fragment>();
  private size = 0;
  constructor(private readonly maxBytes = 64 * 1024 * 1024) {}
  restore(value: Record<string, Fragment>) {
    this.pending.clear();
    this.size = 0;
    for (const [id, part] of Object.entries(value)) {
      if (Array.isArray(part.parts)) {
        this.pending.set(id, { count: part.count, parts: [...part.parts] });
        this.size += part.parts.reduce((sum, text) => sum + text.length, 0);
      }
    }
    if (this.size > this.maxBytes || this.pending.size > 8)
      throw new UnexpectedResponseError(
        "Session fragment continuation exceeds assembly bounds.",
      );
  }
  accept(raw: Record<string, unknown>): AGUIEvent | null {
    if (raw.type !== "CUSTOM" || raw.name !== "a13n.stream.fragment")
      return agui(raw);
    const value = raw.value;
    if (
      !isRecord(value) ||
      typeof value.id !== "string" ||
      typeof value.data !== "string" ||
      !Number.isSafeInteger(value.index) ||
      !Number.isSafeInteger(value.count) ||
      (value.index as number) < 0 ||
      (value.index as number) >= (value.count as number)
    )
      throw new UnexpectedResponseError("Invalid custom event fragment.");
    const { id, data } = value;
    if (value.index === 0) {
      if (this.pending.size >= 8 || this.pending.has(id))
        throw new UnexpectedResponseError(
          "Overlapping custom event fragments.",
        );
      this.pending.set(id, { count: value.count as number, parts: [] });
    }
    const assembly = this.pending.get(id);
    if (
      !assembly ||
      assembly.count !== value.count ||
      assembly.parts.length !== value.index ||
      this.size + data.length > this.maxBytes
    )
      throw new UnexpectedResponseError(
        "Custom event fragment sequence is incomplete. Reopen from a snapshot.",
      );
    assembly.parts.push(data);
    this.size += data.length;
    if (assembly.parts.length !== assembly.count) return null;
    this.pending.delete(id);
    const encoded = assembly.parts.join("");
    this.size -= encoded.length;
    let event: unknown;
    try {
      event = JSON.parse(encoded);
    } catch {
      throw new UnexpectedResponseError(
        "Reassembled custom event is invalid JSON.",
      );
    }
    if (
      !isRecord(event) ||
      event.type !== "CUSTOM" ||
      event.name === "a13n.stream.fragment"
    )
      throw new UnexpectedResponseError(
        "Reassembled event is not a custom event.",
      );
    return agui(event);
  }
}
