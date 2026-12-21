# Stream live updates and read committed output

A Run stream previews root assistant text and exposes typed AG-UI events. Read `result()` for the authoritative Run after the preview.

```ts
const stream = client.agents(agentId).stream("Tell me a short story.");
for await (const chunk of stream.textStream) process.stdout.write(chunk);
const run = await stream.result();
console.log(run.status, run.output);
```

The preview follows live Thread output and can be partial or empty, even when the Run completes successfully. Service can replay retained output for a sealed Run; retention and gaps limit how much preview the SDK can recover. Use `result()` for the final output and the Items API for committed history.

Use `for await (const frame of stream)` instead of `textStream` to inspect raw Thread frames with typed AG-UI payloads. The stream supports one event consumer. `isTextCitationsEvent(frame.frame.data.event)` narrows a delta to its citation payload. Future event types are preserved as `UnknownEvent.raw`. Closing a stream or aborting its signal ends local observation. Call `client.runs(runId).cancel()` to stop execution explicitly.

## Read committed Items

```ts
const recent = await client.runs(runId).items.get({ limit: 20 });
const earlier = await client.runs(runId).items.get({
  before: recent.items[0]!.ordinal,
  limit: 20,
});
```

Items are an ordinal window. Use `before` or `after` to select an older or newer window. Keep the committed window separate from the preview; if the preview reports a gap, read the committed output.

## Observe a Session

```ts
for await (const frame of client.sessions(sessionId).stream({
  reconnect: true,
  signal,
})) {
  switch (frame.type) {
    case "snapshot_reset":
      resetPendingDisplay();
      break;
    case "items":
      applyCommittedItems(frame.data);
      break;
    case "delta":
      applyLiveEvent(frame.data);
      break;
  }
}
```

A Session connection begins with a snapshot. `snapshot_reset` signals an optional reconnect and the next connection replaces prior unfinished display state. The eight Service frame names are `thread`, `items`, `delta`, `gap`, `interactions`, `app_ready`, `schedule`, and `occurrence`. The SDK preserves every display patch while assembling AG-UI fragments it receives in full. Use `asTextMessage(item)` to read `citations` from a committed text Item.

For an `occurrence` frame, read `frame.data.occurrence.status`. Preserve unrecognized nonempty status strings when building displays or storing observations. The SDK continues reading after those frames and raises `UnexpectedResponseError` for a missing, empty, or non-string status.

For Thread-level observation, use `client.threads(threadId).stream()`. Its cursor is a Redis stream entry ID; optional `run` and `position` describe the caller's covered output. This cursor belongs to the Thread protocol only.

## Apply display changes

Each `delta.data.item` is an `ItemPatch` or `null`. Keep a map per Run and seed it from its Items snapshot. Process patches in frame order; after a gap, replace the affected window when the next Items snapshot arrives.

```ts
import { applyItemPatch, type DisplayItem } from "@converge.ai/a13n";

const items = new Map<string, DisplayItem>();
// Seed `items` from the Run's snapshot before processing its deltas.
for (const changed of applyItemPatch(items, delta.data.item)) {
  items.set(changed.id, changed);
}
```

`applyItemPatch` returns only changed items and leaves its input map untouched. When an append targets a field backed by `content_refs`, keep the reference and its preview until a `set`, `unset`, or a new snapshot replaces it. A `tool_call` in `waiting` state is awaiting a response; its Run can already have reached the `waiting` outcome.

## Observe desktop overlays

Realtime connections emit `desktop_overlay` events when Service publishes an overlay snapshot. Render each snapshot as a replacement, including snapshots with an empty `items` list.

```ts
for await (const event of connection) {
  if (event.type !== "desktop_overlay") continue;
  const { items, target, virtual_cursor, ttl_ms } = event.snapshot;
  renderOverlay({ items, target, virtual_cursor, ttl_ms });
}
```

Switch on `item.kind` for point, label, box, ellipse, and arrow annotations. Box and ellipse both carry `OverlayShape` geometry. `target`, `virtual_cursor`, and `ttl_ms` may be `null`.

Thread and Session SSE carry the same live observation in `delta.data.event` as AG-UI `CUSTOM` with `name: "a13n.desktop.overlay"`. The snapshot is in `value.event.payload`. Narrow the custom payload before using it in your renderer. An overlay is a live observation; it does not become a committed display Item.
