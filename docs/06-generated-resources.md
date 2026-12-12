# Manage resources with ETags and pages

SDK methods use the 24 domain collections on `client`. Call a collection with an ID to select a resource; methods such as `list` stay on the collection. Request bodies follow the pinned OpenAPI wire spelling; SDK method names, request headers, and query options use camel case.

```ts
const agent = await client.agents(agentId).get();
const updated = await client
  .agents(agent.id)
  .update({ description: "Handles triage" }, { ifMatch: agent.etag });
```

An omitted PATCH field keeps its current value. The SDK omits `undefined` from JSON objects and sends an allowed `null` as JSON `null` to clear the field. A readonly `etag` is available on versioned representations; serialization retains the Service's original shape.

| Mutation                        | ETag owner                    |
| ------------------------------- | ----------------------------- |
| Ordinary versioned resource     | The resource's ID and version |
| Model                           | Its key and version           |
| Memory file                     | Its file ID and version       |
| Inbox entry / Thread mount      | The owning Thread             |
| Organization AppPlugins         | The owning Organization       |
| Connector webhook configuration | The owning Provider           |
| Desktop takeover and handback   | The Desktop Control resource  |

Memory revision restore accepts `ifMatch` when there is a current file to replace. Immutable records and mounts without their own versions have no resource ETag.

## Read pages and raw responses

```ts
const first = await client.agents.list({ limit: 20 });
for await (const agent of client.agents.list({ limit: 20 })) {
  console.log(agent.name);
}
const raw = await client.withRawResponse.agents(agentId).get();
console.log(raw.status, raw.requestId, raw.headers.get("ETag"), raw.data);
```

Iteration follows `next_cursor` even when a page has zero items. A repeated cursor raises an error. `withRawResponse` returns the parsed data and HTTP metadata for one request. The Model Catalog can return an unpaginated detailed view, a page (with compact/search/filter/cursor options), or a text section. Run Items expose an ordinal window.
