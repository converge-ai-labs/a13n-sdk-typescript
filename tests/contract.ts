import {
  Client,
  approve,
  applyItemPatch,
  returned,
  type Agent,
  type ConnectorActionPage,
  type CredentialCreate,
  type CredentialRotation,
  type DeploymentList,
  type EntryView,
  type ExternalSecretRef,
  type ErrorCode,
  type EventTypePage,
  type MediaProfileOverrideInput,
  type MediaProfileOverrideOutput,
  type MemoryMountPage,
  type MountPage,
  type PriceComponentInput,
  type PriceComponentOutput,
  type ProviderTypePage,
  type RunCompact,
  type RunListItem,
  type RunSummary,
  type ToolPage,
  type DisplayItem,
  type Asset,
  type Model,
  type PagePromise,
  type PrivateNetworkAccess,
  type Run,
  type RunConfiguration,
  type RunConfigurationInput,
  type RunConfigurationOutput,
  type RunOptions,
  type RunOptionsInput,
  type RunOptionsOutput,
  type SessionStreamFrame,
  type SessionStreamSchemas,
  type StandardSchema,
  type TextCitationsEvent,
  type TextMessage,
  type OutputSchema,
  type AGUIEvent,
  type InboxEntryHandle,
  type OccurrenceStatus,
  type SessionStreamEvent,
  type WebhookEvent,
  type UploadCreate,
  isTextCitationsEvent,
  isA13nError,
  webhooks,
} from "../src/index.js";
import {
  connect,
  type BrowserRealtimeConnection,
} from "../src/realtime/browser.js";

export async function contract(
  client: Client,
  bytes: Uint8Array,
  schema: StandardSchema<{ answer: number }>,
  peer: RTCPeerConnection,
  event: AGUIEvent,
) {
  const list: PagePromise<{ items: Agent[]; next_cursor: string | null }> =
    client.agents.list({ limit: 2 });
  const agent: Agent = (await list).items[0]!;
  const tag: string = agent.etag;
  await client
    .agents(agent.id)
    .update({ description: undefined }, { ifMatch: tag });
  for await (const row of list) row.etag.toUpperCase();
  const model: Model = await client.models("openai").get();
  model.etag.toUpperCase();
  const file = await client.memories("mem").files("notes/a.md").read();
  file.etag.toUpperCase();
  const window = await client
    .runs("run")
    .items.get({ before: 12, after: undefined, limit: 5 });
  void window.items.length;
  const asset: Asset = await client.assets.upload(bytes, {
    filename: "notes.md",
  });
  const run: Run = await client.agents(agent.id).run(["Read this", asset]);
  const input: RunOptions = { configuration: { allowed_hosts: undefined } };
  const parsed: OutputSchema<number> = { parse: () => 42 };
  const answer: number = await run.outputAs(parsed);
  const structured: { answer: number } = await run.outputAs(schema);
  const resumed = await client
    .runs(run.id)
    .resume({ a: approve(), b: returned(null) });
  await resumed.result();
  const entry: InboxEntryHandle = await client.agents(agent.id).submit("next");
  await client
    .threads(entry.threadId)
    .inbox(entry.id)
    .wait({ signal: AbortSignal.timeout(1000) });
  const raw = await client.withRawResponse.runs(run.id).get();
  const requestId: string | null = raw.requestId;
  const rawStream = await client.withRawResponse.sessions("s").stream();
  await rawStream.data.close();
  const chat = client.agents(agent.id).chat({ thread: run.thread_id });
  const stream = chat.stream("continue");
  for await (const chunk of stream.textStream) chunk.toUpperCase();
  const display = new Map<string, DisplayItem>();
  for (const item of window.items) {
    if ("content" in item) display.set(item.id, item);
  }
  const session = client.sessions("s").stream({ reconnect: true });
  for await (const frame of session) {
    const typed: SessionStreamEvent = frame;
    if (typed.type === "occurrence") {
      const futureStreamStatus: typeof typed.data.occurrence.status =
        "deferred";
      const futureHttpStatus: OccurrenceStatus = futureStreamStatus;
      void futureHttpStatus;
    }
    if (typed.type === "delta") {
      const changed: DisplayItem[] = applyItemPatch(display, typed.data.item);
      for (const item of changed) display.set(item.id, item);
      if (isTextCitationsEvent(typed.data.event))
        typed.data.event.value.event.citations.at(0);
    }
    break;
  }
  await client.runs(run.id).cancel();
  const runs = await client.runs.list({ sealedAfter: "2026-12-01T00:00:00Z" });
  const listed: RunListItem = runs.items[0]!;
  listed.etag.toUpperCase();
  const selected = await client.runs(run.id).get({ view: "compact" });
  if ("view" in selected && selected.view === "compact") {
    const compact: RunCompact = selected;
    compact.etag.toUpperCase();
  }
  const summary: RunSummary = await client.runs.summarize({
    sealedAfter: "2026-12-01T00:00:00Z",
  });
  void summary.groups;
  const deployments: DeploymentList =
    await client.providers.cloudflareDeployments.list({ limit: 2 });
  void deployments.available;
  const pricing = await client.models(model.key).pricing();
  void pricing.effective_pricing?.context_window_tokens;
  const connections = await client.connections.list({ archiveView: "all" });
  void connections.items[0]?.archived;
  const bindings = await client.threads(run.thread_id).browsers.get();
  void bindings.items;
  await client.agents(agent.id).submit("start", {
    browserBindings: ["browser", { browser_id: "second" }],
  });
  await client.environments("env").start({ ifMatch: tag });
  await client.providers
    .cloudflareDeployments("deployment")
    .cancelUpgrade({ ifMatch: tag });
  const execution = client.threads("t").toolExecutions("e");
  await execution.succeed({ yes: true });
  await execution.fail("no");
  await execution.result();
  const elicitation = client.runs("r").mcpInputs("request");
  await elicitation.accept({ name: "test" });
  await elicitation.decline();
  await elicitation.cancel();
  const ticket = await client.realtime.createSession({
    agent_id: agent.id,
    transport: "webrtc",
  });
  const rtc: BrowserRealtimeConnection = await connect(client, ticket, {
    peerConnection: () => peer,
  });
  for await (const { type } of rtc) if (type === "sealed") break;
  const native = await client.models.catalog.list({ query: "gpt" });
  void native.next_cursor;
  const webhook = await webhooks.unwrap(bytes, {}, "whsec_x");
  webhook.delivery_id.toUpperCase();
  if (webhook.type === "schedule_occurrence.submitted") {
    const submitted: Extract<
      WebhookEvent,
      { type: `schedule_occurrence.${string}` }
    > = webhook;
    submitted.occurrence.id.toUpperCase();
    // @ts-expect-error The webhook carries the wire summary without an HTTP ETag.
    void submitted.occurrence.etag;
  }
  if (webhook.type === "run_attempt.leased") webhook.attempt.id.toUpperCase();
  if (webhook.type === "run.completed") webhook.attempt?.id.toUpperCase();
  if (isTextCitationsEvent(event)) {
    const citations: TextCitationsEvent = event;
    citations.value.event.message_id.toUpperCase();
  }
  try {
    await client.health();
  } catch (error) {
    if (isA13nError(error)) error.kind.toUpperCase();
  }
  return { answer, structured, input, requestId };
}

export function typesOnly(client: Client, agent: Agent, display: TextMessage) {
  void display.citations.at(0)?.sources;
  // @ts-expect-error computed immutable field
  agent.etag = "x";
  // @ts-expect-error CAS operations require If-Match
  client.agents("a").update({ name: "target" });
  // @ts-expect-error omit a non-nullable PATCH field to leave it unchanged
  client.agents("a").update({ labels: null }, { ifMatch: agent.etag });
  // @ts-expect-error archive requires the current Schedule ETag
  client.schedules("s").archive();
  // @ts-expect-error retire requires the current Asset ETag
  client.assets("a").retire();
  // @ts-expect-error Desktop Control commands require its current ETag
  client.environments("env").desktopControl.handback();
  // @ts-expect-error workspace scope belongs to withOptions()
  client.agents.list({ xWorkspaceId: "w" });
  // @ts-expect-error no legacy .ref()
  client.agents.ref("a");
  // @ts-expect-error no legacy client.api
  void client.api;
  // @ts-expect-error the callable's built-in name is a string, not a resource method
  client.agents.name();
  // @ts-expect-error ordinal Items are not cursor-paginated
  client.runs("r").items.get({ cursor: "wrong" });
  // @ts-expect-error blocked tools cannot use an async execution response
  client.runs("r").resume({ x: { status: "succeeded", value: {} } });
  // @ts-expect-error protocol ingress is not an SDK method
  client.connectors.receiveWebhook();
  // @ts-expect-error range bounds require numbers
  client.runs("r").items.get({ before: "20" });
  // @ts-expect-error serialization keeps this inline discriminator closed
  client.runs("r").mcpInputs("x").respond({ action: "unknown" });
}
export const futureRunStatus: Run["status"] = "a_future_status";
export const skillPolicyError: ErrorCode = "invalid_skill_policy";
export const numericInputPrice: PriceComponentInput["price"] = 3;
// @ts-expect-error output prices are decimal strings on the wire
export const numericOutputPrice: PriceComponentOutput["price"] = 3;

export function multipartUpload(client: Client, upload: UploadCreate) {
  const file: Blob = upload.file;
  const options = { idempotencyKey: "upload" };
  void client.assets.uploads.create({ file }, options);
  // @ts-expect-error multipart requires a Blob, not a raw binary stream
  void client.assets.uploads.create({ file: file.stream() }, options);
}

type MediaTypeFields =
  | "supported_audio_media_types"
  | "supported_document_media_types"
  | "supported_image_media_types"
  | "supported_video_media_types";
type ExpectedMediaTypes = Partial<
  Record<MediaTypeFields, string[] | null | undefined>
>;

export function mediaProfileOverrides(
  input: Pick<MediaProfileOverrideInput, MediaTypeFields>,
  output: Pick<MediaProfileOverrideOutput, MediaTypeFields>,
  expected: ExpectedMediaTypes,
) {
  const asInput: typeof input = expected;
  const asOutput: typeof output = expected;
  const fromInput: ExpectedMediaTypes = input;
  const fromOutput: ExpectedMediaTypes = output;
  return { asInput, asOutput, fromInput, fromOutput };
}

export function boundedCatalogs(
  page:
    | ConnectorActionPage
    | EventTypePage
    | MemoryMountPage
    | MountPage
    | ProviderTypePage
    | ToolPage,
) {
  void page.items;
  // @ts-expect-error none of these catalogs has a cursor
  void page.next_cursor;
}

export async function nativePairingAndWorkspaceCatalogs(client: Client) {
  const raw = client.withRawResponse;
  const pairing = raw.environments.clients.pairings("pairing");
  const claim = {
    device_id: "device",
    name: "fixture",
    default_working_directory: "/work",
  };
  const recognize = { device_id: "device", environment_id: "environment" };
  await pairing.claim(claim, { deviceCredential: "token" });
  await pairing.recognize(recognize, { deviceCredential: "token" });
  // @ts-expect-error a pairing operation requires its explicit device credential
  await pairing.claim(claim);
  // @ts-expect-error the credential is a string, not an API key or header object
  await pairing.recognize(recognize, { deviceCredential: null });
  // @ts-expect-error ordinary operations do not accept a native device credential
  await raw.models.catalog.list({ deviceCredential: "token" });
  // @ts-expect-error workspace selection belongs to the login session derivative
  await raw.providers.types("model").list({ xWorkspaceId: "workspace" });
  const etag: string | null = (await raw.agents("agent").get()).etag;
  await client.traces.search.list({
    startedAfter: "2026-01-01T00:00:00Z",
    startedBefore: "2026-01-02T00:00:00Z",
    skillAvailable: "skill",
    skillAccessed: "skill",
  });
  return etag;
}

export async function service170CredentialInputs(client: Client) {
  const credentials = client.environments.egressCredentials;
  const base = {
    name: "sample",
    allowed_hosts: ["example.test"],
    description: "sample",
  };
  const secretRef: ExternalSecretRef = {
    store_id: `sstore_${"1".repeat(32)}`,
    key: "token",
  };
  const inline: CredentialCreate = { ...base, value: "inline" };
  const external: CredentialCreate = { ...base, secret_ref: secretRef };
  const created = await credentials.create(inline);
  await credentials.create(external);
  const handle = credentials(created.id);
  const replaceInline: CredentialRotation = { value: "rotation" };
  const replaceExternal: CredentialRotation = { secret_ref: secretRef };
  const rotated = await handle.value.replace(replaceInline, {
    ifMatch: created.etag,
  });
  await handle.value.replace(replaceExternal, { ifMatch: rotated.etag });
  const refreshed = await handle.refresh();
  const storeId: string | null = refreshed.secret_store_id;
  const store = await client.secretStores.create({
    name: "example",
    type: "vault_kv2",
  });
  for (const type of await client.secretStores.listTypes())
    void type.credential_schema;
  for await (const listed of client.secretStores.list()) void listed.etag;
  const selected = client.secretStores(store.id);
  const updated = await selected.update(
    { enabled: false },
    { ifMatch: store.etag },
  );
  await selected.test();
  await selected.delete({ ifMatch: updated.etag });
  // @ts-expect-error Create always requires both ordinary fields as well as a source.
  await credentials.create({ secret_ref: secretRef });
  // @ts-expect-error Create requires a source.
  await credentials.create(base);
  const both = { value: "both", secret_ref: secretRef };
  // @ts-expect-error Create cannot combine sources, including when passed as a variable.
  await credentials.create({ ...base, ...both });
  // @ts-expect-error Rotation requires a source.
  await handle.value.replace({}, { ifMatch: created.etag });
  // @ts-expect-error Rotation cannot combine sources, including when passed as a variable.
  await handle.value.replace(both, { ifMatch: created.etag });
  return storeId;
}

export async function service170RunOptions(
  client: Client,
  entry: EntryView,
  run: Run,
  frame: Extract<SessionStreamFrame, { type: "thread" }>,
) {
  const policy: PrivateNetworkAccess = "allow_local";
  const configuration: RunConfigurationInput = {
    private_network_access: null,
    allowed_hosts: undefined,
  };
  const legacyOptions: RunOptions = { configuration };
  const input: RunOptionsInput = legacyOptions;
  await client.agents("agent").submit("legacy", { options: legacyOptions });
  await client
    .agents("agent")
    .chat({ thread: "thread" })
    .submit("explicit", {
      options: { ...input, configuration: { private_network_access: policy } },
    });
  const invalid: RunOptions = {
    // @ts-expect-error Private network access is a closed request selector.
    configuration: { private_network_access: "allow_everywhere" },
  };
  const entryOptions: RunOptionsOutput = entry.options;
  const runOptions: RunOptionsOutput = run.options;
  const entryConfig: RunConfiguration | null | undefined =
    entryOptions.configuration;
  const runConfig: RunConfigurationOutput | null | undefined =
    runOptions.configuration;
  const acceptedPolicy: PrivateNetworkAccess | undefined =
    run.options.configuration?.private_network_access;
  // @ts-expect-error An Entry can echo null to inherit, while a resolved Run policy is non-null.
  const echoedPolicy: PrivateNetworkAccess | undefined =
    entry.options.configuration?.private_network_access;
  const streamEntry: RunOptionsOutput | undefined =
    frame.data.entries[0]?.options;
  const streamPolicy: PrivateNetworkAccess | undefined =
    frame.data.current_run?.options.configuration?.private_network_access;
  const streamRun = frame.data.current_run!;
  const legacyStreamEntryOptions: SessionStreamSchemas["RunOptions"] =
    frame.data.entries[0]!.options;
  const legacyStreamRunOptions: SessionStreamSchemas["RunOptions"] =
    streamRun.options;
  type LegacyStreamConfiguration =
    SessionStreamSchemas["RunConfiguration"] | null | undefined;
  const legacyStreamEntryConfig: LegacyStreamConfiguration =
    frame.data.entries[0]!.options.configuration;
  const legacyStreamRunConfig: LegacyStreamConfiguration =
    streamRun.options.configuration;
  type ResolvedStreamPolicy = NonNullable<
    typeof streamRun.options.configuration
  >["private_network_access"];
  // @ts-expect-error A Session frame's resolved Run policy cannot be null.
  const invalidStreamPolicy: ResolvedStreamPolicy = null;
  return {
    invalid,
    entryConfig,
    runConfig,
    acceptedPolicy,
    echoedPolicy,
    streamEntry,
    streamPolicy,
    legacyStreamEntryOptions,
    legacyStreamRunOptions,
    legacyStreamEntryConfig,
    legacyStreamRunConfig,
    invalidStreamPolicy,
  };
}
