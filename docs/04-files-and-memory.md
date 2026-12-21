# Send files and make stored notes available

Upload a File, Blob, ArrayBuffer, or Uint8Array as an Asset. Pass the returned Asset directly in a Run input array.

```ts
const bytes = new TextEncoder().encode("Weekly project notes");
const notes = await client.assets.upload(bytes, { filename: "notes.txt" });
const run = await client.agents(agentId).run(["Summarize this file", notes]);
```

Supply `contentType` to override the MIME inferred from a Blob or the SDK's extension table. Persist `idempotencyKey` to replay a lost upload acknowledgement; the SDK uses `${key}:upload` for upload staging and Service deduplicates Asset creation by the resulting upload identity.

## Download the Asset you just created

```ts
const download = await client.assets(notes.id).content.get();
try {
  await download.body.pipeTo(destination);
} finally {
  await download.close();
}
```

## Read and conditionally edit the Memory file

```ts
const file = client.memories(memoryId).files("notes/a.md");
const existing = await file.read();
await file.replace({ content: "Updated notes" }, { ifMatch: existing.etag });
```

A Memory file's ETag uses its stable file ID and version. Use the Thread's ETag for mutations of Memory mounts on that Thread. Managed Memory Spaces are available under `client.memories.spaces`; Session configuration selects bindings to those Spaces.

Memory, Memory Space, and standalone organization policy views send `Cache-Control: no-store`. Use their `etag` for `If-Match` on configuration writes. Read the current view again to refresh independently changing fields.
