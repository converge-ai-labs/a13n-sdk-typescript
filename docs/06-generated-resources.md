# Manage resources with ETags and pages

SDK methods are grouped into domain collections on `client`. Call a collection with an ID to select a resource; methods such as `list` stay on the collection. Request bodies follow the pinned OpenAPI wire spelling; SDK method names, request headers, and query options use camel case.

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

## Manage periodic budgets

Use `client.budgets` to track USD spending or token usage for a workspace, Agent, or service account over a day or month. Choose `mode: "notify"` for threshold alerts or `mode: "block"` to stop new work when it exceeds the budget.

```ts
const budget = await client.budgets.create({
  scope: "workspace",
  metric: "usd",
  period: "day",
  limit_amount: "25.50",
  mode: "notify",
});
const handle = client.budgets(budget.id);
const current = await handle.get();
const updated = await handle.update(
  { limit_amount: 50, warning_percent: null },
  { ifMatch: current.etag },
);
```

Set `limit_amount` as a JSON number or decimal string. Reads return amounts as decimal strings. Token limits must be whole numbers. In a PATCH, omit fields to keep their values and use `warning_percent: null` to disable early warnings. Daily budgets have no `reset_day`; to clear a monthly reset day, switch to `period: "day"` in the same PATCH. Use the current ETag for each `update`, `reset`, and `delete`. After `reset({ ifMatch: updated.etag })`, use the returned ETag for the next change. A manual reset starts a fresh usage counter within the current period.

`client.budgets.list({ scope, agentId, principalId, limit, cursor })` supports cursor iteration. Provide only the filters you need.

## Manage Secret Stores and egress credentials

Call `client.secretStores.listTypes()` to discover the available Store types, configuration schemas, and operator profiles. Register a Store with `client.secretStores.create()`, and check its authentication with `client.secretStores(storeId).test()`. Keep the current Store ETag for `update` and `delete`.

```ts
const credential = await client.environments.egressCredentials.create({
  name: "Upstream token",
  allowed_hosts: ["api.example.com"],
  secret_ref: { store_id: storeId, key: "my-token" },
});
const handle = client.environments.egressCredentials(credential.id);
const refreshed = await handle.refresh();
```

For inline credentials, pass `value` in place of `secret_ref`. To replace either source, call `handle.value.replace(body, { ifMatch: refreshed.etag })` with the ETag returned by the refresh. Refresh applies only to active external credentials. Service returns `202` with the credential view; existing Sessions apply updates asynchronously.

## Configure discovery and audio input

Use `platform_groups` on a `tool_search.groups` entry to expose selected platform groups already admitted by the Agent's configuration. Use `platform: true` for all admitted platform groups. Choose one selector per group.

```ts
const toolSearch = {
  groups: {
    operations: {
      description: "Find scheduling and usage tools",
      platform_groups: ["schedules", "usage"],
    },
  },
} satisfies import("@converge.ai/a13n").ToolSearch;
```

Set `audio_input.max_audio_bytes` on model characteristics to cap Base64-encoded audio bytes per file and across a model request. Service uses the model's transport profile to determine which audio formats it accepts.
