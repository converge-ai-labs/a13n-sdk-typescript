import { isRecord, UnexpectedResponseError } from "../errors.js";
import type { Item } from "../public-models.js";
import type { SessionStreamSchemas } from "../session-stream-schema.js";

export type DisplayItem = Item;
export type ItemPatch = SessionStreamSchemas["ItemPatch"];

/** Return each changed item once, in first-change order, without mutating the base. */
export function applyItemPatch(
  items: ReadonlyMap<string, DisplayItem>,
  patch: ItemPatch | null | undefined,
): DisplayItem[] {
  const changes = new Map<string, DisplayItem>();
  for (const change of patch?.changes ?? []) {
    if (change.op === "create") {
      changes.set(change.item.id, change.item);
      continue;
    }
    const previous = changes.get(change.id) ?? items.get(change.id);
    if (!previous)
      throw new UnexpectedResponseError("Item patch has no item base.");
    let content = { ...previous.content, ...change.set };
    const refs = previous.content_refs && { ...previous.content_refs };
    for (const key of change.unset ?? []) delete content[key];
    for (const key of [
      ...Object.keys(change.set ?? {}),
      ...(change.unset ?? []),
    ])
      if (refs) delete refs[key];
    for (const { path, text } of change.append ?? []) {
      // A preview backed by a reference is not the full text prefix.
      if (!refs || !Object.hasOwn(refs, path[0]!))
        content = appendText(content, path, text) as DisplayItem["content"];
    }
    const updated = { ...previous, ...change.fields, content };
    if (refs && Object.keys(refs).length) updated.content_refs = refs;
    else delete updated.content_refs;
    changes.set(change.id, updated);
  }
  return [...changes.values()];
}

function appendText(
  current: unknown,
  path: readonly string[],
  text: string,
): unknown {
  if (!path.length && typeof current === "string") return current + text;
  const [key, ...rest] = path;
  if (key === undefined || !isRecord(current) || !Object.hasOwn(current, key))
    throw new UnexpectedResponseError("Item patch has no text base.");
  return { ...current, [key]: appendText(current[key], rest, text) };
}

const kinds: Record<SessionStreamSchemas["ItemKind"], true> = {
  text_message: true,
  reasoning_message: true,
  tool_call: true,
  observation: true,
};
const states: Record<SessionStreamSchemas["ItemState"], true> = {
  in_progress: true,
  waiting: true,
  completed: true,
  interrupted: true,
  failed: true,
};
const isKind = (value: unknown) =>
  typeof value === "string" && Object.hasOwn(kinds, value);
const isState = (value: unknown) =>
  typeof value === "string" && Object.hasOwn(states, value);
const isPosition = (value: unknown) =>
  typeof value === "string" && /^\d+-\d+$/.test(value);
const isTime = (value: unknown) =>
  typeof value === "string" && Number.isFinite(Date.parse(value));
const isEndedAt = (value: unknown) => value === null || isTime(value);
const isStringList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((part) => typeof part === "string");
const fieldValidators: Record<
  keyof SessionStreamSchemas["ItemFields"],
  (value: unknown) => boolean
> = {
  kind: isKind,
  state: isState,
  last_stream_id: isPosition,
  ended_at: isEndedAt,
};

function isContentRef(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.preview === "string" &&
    (value.media_type === "text/plain" ||
      value.media_type === "application/json") &&
    typeof value.size_bytes === "number" &&
    Number.isSafeInteger(value.size_bytes) &&
    value.size_bytes >= 0 &&
    (value.truncated === undefined || typeof value.truncated === "boolean")
  );
}

function isCreationItem(item: unknown): boolean {
  return (
    isRecord(item) &&
    typeof item.id === "string" &&
    typeof item.ordinal === "number" &&
    Number.isSafeInteger(item.ordinal) &&
    item.ordinal > 0 &&
    isKind(item.kind) &&
    isState(item.state) &&
    isPosition(item.first_stream_id) &&
    isPosition(item.last_stream_id) &&
    isTime(item.started_at) &&
    (item.ended_at === undefined || isEndedAt(item.ended_at)) &&
    isRecord(item.content) &&
    (item.content_refs === undefined ||
      (isRecord(item.content_refs) &&
        Object.values(item.content_refs).every(isContentRef)))
  );
}

/** Validate each change before a consumer can apply it or advance a cursor. */
export function isItemPatch(value: unknown): value is ItemPatch {
  return (
    isRecord(value) &&
    Array.isArray(value.changes) &&
    value.changes.length > 0 &&
    value.changes.every((change: unknown) => {
      if (!isRecord(change)) return false;
      if (change.op === "create") return isCreationItem(change.item);
      return (
        change.op === "update" &&
        typeof change.id === "string" &&
        (change.fields === undefined ||
          (isRecord(change.fields) &&
            Object.entries(change.fields).every(
              ([key, value]) =>
                Object.hasOwn(fieldValidators, key) &&
                fieldValidators[key as keyof typeof fieldValidators](value),
            ))) &&
        (change.set === undefined || isRecord(change.set)) &&
        (change.unset === undefined || isStringList(change.unset)) &&
        (change.append === undefined ||
          (Array.isArray(change.append) &&
            change.append.every(
              (part: unknown) =>
                isRecord(part) &&
                isStringList(part.path) &&
                part.path.length > 0 &&
                typeof part.text === "string",
            )))
      );
    })
  );
}
