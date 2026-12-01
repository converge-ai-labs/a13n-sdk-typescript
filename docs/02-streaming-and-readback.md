# Stream live updates and read committed output

A Run stream previews root assistant text and exposes typed AG-UI events. Read `result()` for the authoritative Run after the preview.

```ts
const stream = client.agents(agentId).stream("Tell me a short story.");
for await (const chunk of stream.textStream) process.stdout.write(chunk);
const run = await stream.result();
console.log(run.status, run.output);
```

The preview follows live Thread output and can be partial or empty, even when the Run completes successfully. For example, a fast Run may finish before the stream can read its events. Use `result()` for the final output and the Items API for committed history.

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

A Session connection begins with a snapshot. `snapshot_reset` signals an optional reconnect and the next connection replaces prior unfinished display state. The eight Service frame names are `thread`, `items`, `delta`, `gap`, `interactions`, `app_ready`, `schedule`, and `occurrence`. The SDK assembles transport fragments and leaves display state to the caller. Use `asTextMessage(item)` to read `citations` from a committed text Item.

For Thread-level observation, use `client.threads(threadId).stream()`. Its cursor is a Redis stream entry ID; optional `run` and `position` describe the caller's covered output. This cursor belongs to the Thread protocol only.
