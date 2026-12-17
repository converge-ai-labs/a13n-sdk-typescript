# Resource Management

The pinned overlay maps 464 callable operations into 25 top-level domain resources plus `health()` and `ready()`. Use callable collections for resource selection by ID, key, path or revision. Workspace business requests keep implicit key scope or explicit login-session scope; organization and workspace selectors target administration paths. The four provider/browser protocol ingress operations remain outside the resource graph.

Normal JSON results are structural models. Directional schemas retain separate input and output types; evolving response vocabularies allow unknown string values. Known wire discriminators remain closed. Optional `undefined` values are omitted. An omitted PATCH field keeps its current value. Explicit `null` is sent unchanged and clears a field where the schema allows it.

Versioned resources derive a non-enumerable readonly `etag` from ID and version. Models derive it from `key`; Memory files use their file ID. Inbox and Thread mounts use the Thread's tag. Organization AppPlugins use organization identity and version, and connector webhook configuration uses the Provider's ETag. Memory revision restoration conditionally requires the current file's ETag. Immutable records have no SDK ETag.

`PagePromise` resolves one cursor page and iterates items across continuation. Empty pages can have a next cursor. Repeated cursors fail instead of looping. The Model Catalog uses native detailed, filtered/compact/cursor or section representations. Run Items are ordinal windows. For App-filtered collections, a null filter omits the `app_id` query argument.

Asset upload stages the original bytes using a MIME type and a stable upload subkey. Asset creation reuses Service's native upload identity rather than an unsupported request header. The returned model is a valid conversation input and can be downloaded through an owned binary body.

## Periodic budgets

The workspace-scoped `budgets` collection supports cursor lists filtered by scope, Agent and principal. Create (201), get, update and reset (200) return versioned budgets with an ETag; delete returns 204. Update, reset and delete require `ifMatch`. Only list and get qualify for automatic retry. Service owns accounting windows, thresholds, reset generations and admission.

Create and update accept numbers and decimal strings as `limit_amount`; reads preserve decimal strings. PATCH omits `undefined`, preserves `false` and `0`, and accepts explicit `null` for `reset_day` and `warning_percent`. Admission failures preserve the `409 conflict` details, including `kind: "budget"`, `reason: "budget_exceeded"`, and `resets_at`.

## Model Providers and media policy

Provider/connector metadata is deployment-selected dynamic discovery, not a closed SDK whitelist. Native Model API strings and Connection schemas pass through generated bindings. MCP discovery, transports and issuer policy remain Service-owned; the SDK introduces no provider-specific client or MCP runtime.

The schema-derived Model Provider reference exposes `authorization.get()`, `authorize(body)`, `authorization.callback(body)`, `authorization.delete()` and `models.get()`. Status/disconnect retain nullable safe evidence, discovery returns the native model array, and all calls share workspace selection, session/CSRF, cancellation and non-replayed mutation behavior. Service owns grants (`read` for status, `write` for authorization changes, `run` for discovery) and restricts hosted/browser authorization to an unconfined user login. Manual workspace authorization does not imply that an API key can initiate a hosted flow. Clients follow the returned method and authorization contract; the SDK owns no OAuth browser, callback origin/client identity, credential store or token exchange.

Generated Model characteristics preserve `audio_input.max_audio_bytes`, nullable `image_input`, `video_input` byte budget and `url_input.video` native subtype support. Omitted image policy uses native preparation defaults, null disables automatic preparation, and zero image limits preserve their declared semantics. Message input uses native text/URL/Asset/JSON parts; it does not become AG-UI output parts. Service/Harness owns image preparation, video download/transformation, host/TLS enforcement and aggregate byte budgets; the SDK does not perform media I/O or infer modality support.

## Tool discovery configuration

Generated `tool_search` contains a strict proxy-only configuration. Omitted config/mode and an empty config use Service defaults; null config and native strategy fields are invalid. Run override omission/null inherits the revision; a non-null block replaces it and empty groups selects automatic grouping of eligible sources. Groups select admitted Connection, plugin, platform and capability sources. A group uses either `platform: true` or `platform_groups` (the same 13 named selectors on HTTP and Session streams); `exclude_connections` and `exclude_platform` control automatic selection. Service owns source admission and discovery execution.

MCP and connector configuration accepts string or boolean `tool_prefix` and defaults to `true`. Connection selections retain nullable `tool_prefix` and `tool_prefix_explicit` on HTTP and Session streams. Discovery exposes `default_tool_prefix` as string, false, or null and `fallback_group_name` as string or null; Service can omit either field.

## Desktop access and control

`environments(id).desktopControl.get()`, `.takeover({thread_id,lease_seconds},{ifMatch})`, `.renew({episode,generation,lease_seconds})`, and `.handback({ifMatch})` expose Environment-scoped control. `desktopViewer(body)` opens a view or fenced control viewer. Takeover and handback use the ETag of `desktopControl.get()`. Viewer credentials are sensitive and must not be logged; access responses carry no-store metadata. Browser control has distinct schemas and operations.

Service owns target authority, fencing, safe admission, leases and cleanup. A takeover is not a Run waiting transition; handback restores eligible execution and does not create a successor Run or answer a pending tool. The SDK does not automatically acquire, renew, retry, reclaim or hand back control. Historical desktop wait records are read-only projections, not a revival of the retired assistance API.

## Memory

`client.memories` lists, creates and selects Memory resources. `client.providers.memories` manages/tests provider accounts independently of file content or provider records. File Memory is JSON text: `memory.files` supports list/create/read/replace/delete/move, and nested Unicode paths encode once. File writes use the file ETag; Memory metadata uses the Memory ETag. `memory.revisions` supports integer selectors, read, restore and history purge. Restore undoes that change; undoing creation removes the file and can return `file:null`. It permits an omitted precondition only when the target file is absent.

`memory.records` supports list/create/search and (id).replace/delete, with no item GET, PATCH or record ETag; search sends its query in a POST body. Uncertain writes are not replayed. Generated `threads(id).memories` supports list, conditional create, and (name).update/delete. Mount mutations require the **Thread** ETag. New Thread/Fork inputs accept mounts, Agent configuration accepts default mounts, and Run views retain accepted mount snapshots rather than live later Thread changes.

`client.memories.spaces` owns native CRUD, organization status, organization history/action and attached Session reads. A Space owns managed file Memory; selection uses `Session.memory` Space bindings rather than direct Thread mounts of that backing Memory. The first accepted business Run settles omitted Agent defaults on the Session. Run readback preserves the `MemoryMount | RunMemoryMount` union; `RunMemoryMount` includes optional non-null `roots` and nullable `space_id`, authored request mounts remain `MemoryMount` and accept neither host-only field. Service freezes allowed roots and authority at Run acceptance. Session edits require the Session ETag; Space configuration edits require the Space ETag.

Manual `organizations.create()` has no body and returns HTTP 202 `SpaceOrganizationStatus`, independently of any organizer Run. Status is separate from configuration versioning. Service owns external-change counts, minimum check/cooldown delays, coalescing and execution in an isolated `memory_organization` Session. The SDK neither schedules organization nor converts admission into a business Run observation. Once status names an actual Run, callers may explicitly observe that exact identity.

## Diagnostics and attributed reads

Generated `findings` supports create/list and item get/update; assessment updates require the Finding ETag. `findings.analyses` supports list/create with an explicit creation idempotency key and native 201/200 creation/replay status. `findings.prepareAgent()` posts without a body, but analysis creation prepares the Finding Agent as part of the managed operation and does not require a separate call. Organization App plugin policy uses generated organization-scoped list and conditional replacement operations; Service owns activation. Run and Session readback may include `finding_analysis_id`. The SDK preserves native evidence, scope, trigger, assessment and nullable fields; Service owns diagnostic validation, Run selection and authorization. Agent `preset_kind` uses native `PresetKind`, including `composer`, `finding` and `memory_organizer`. Toolset keys include `traces`, `findings` and `computer`, with native Tool/Toolset descriptions.

Generated `sessions(id).messageAuthors.list({entryId})` requires 1–100 native repeated Entry-ID query values and retains nullable identity details; it is not a cursor collection. Provider discovery returns `ProviderModel[]` with native slug/display name/nullable characteristics; the obsolete `ChatGPTModel` schema is retired. `supports_model_discovery` is dynamic provider metadata.

Memory record responses retain nullable `provenance:{created,last_write,content_matches}`. Platform-confirmed attribution is best-effort, separate from provider content and remote mutation order. Nullable creation and Run/attempt/tool-call fields, current principal names, and content mismatch remain native; a matching digest does not prove absence of external edits. The SDK adds neither source-message citations nor record versions/ETags.

## Executed configuration and usage

Native `runs.list()` exposes filtered cursor pages; exact Run references expose `agent.get()` and `attempts(id).get()`. `RunAgent` preserves the effective Agent configuration after the frozen Run override; snapshot selection can have a null revision. Referenced Models, Connections and templates remain live, while Run `options.configuration` retains its separate request-level meaning. The SDK does not reconstruct execution from the current Agent head.

Native `usage.get()` returns model totals; `usage.runs.list()` returns cursor-paged per-Run breakdowns. Model-request metrics and model aggregates preserve required nullable TTFT/token-speed fields and valid zero values without SSE-derived substitutes. Model catalog filters preserve exact provider and case-sensitive Model IDs; filter and compact requests use cursor pagination.

`usage.context.get({threadId})` (or exactly one `runId`/`recordId`) preserves native `ContextUsage | null`. Service validates selector cardinality and resource visibility; callers omit unused selectors. Every non-null object requires Run/record IDs and nullable `input_tokens`, `output_tokens` and `context_window_tokens`, preserving zero. Thread/Run selection uses the latest completed main-Agent contribution, so a pending prompt is not an estimate and a later pending Run does not erase an older eligible Thread contribution. Existing resources without a contribution return HTTP 200 JSON null; missing resources return 404. An explicit record selects that contribution, including a failed or child contribution. Capacity follows current Model configuration and may be unknown. The SDK computes no totals, utilization ratio or cache subtraction.

## Environment and Skill policy

Native Agent configuration defaults `lazy_environment` to true; nullable Run overrides inherit on omission/null and replace on a boolean. Reserved identities do not prove native allocation. False prepares frozen managed instances before Harness execution; connectors remain first-use in either mode. Explicit Environment creation remains eager. Mount `working_directory` retains its native shape and is checked at execution open without automatic directory creation.

Environment mount `permission_ceiling` preserves exact native `EnvironmentAction` values. Omission retains native file/execution defaults without Computer authority; `operations:[]` grants none. Thread mount updates require the Thread ETag and affect future Runs. Native `environments(id).computer.check()` is a bodyless explicit probe with `checked`, `unsupported` or `not_ready` results, not an environment-start or authority-grant operation. Agent Computer tools, mount permissions and provider readiness are independent requirements.

Retained Run `images(id).get()` returns an owned unbuffered PNG/JPEG `BinaryBody`, preserving bytes, response metadata, local cancellation/close and ordinary API errors. Raw `a13n.tool_images` references and child attribution pass through unchanged. A streamed reference can precede committed publication and return 404. Images are distinct from Assets and saved JSON/text content. Download failure never replays the Computer action.

Agent `builtin_skills` preserves omission, null and empty selections. The `object_store` built-in toolset can be selected in native Agent overrides and tool search. MCP connection `object_ref_tools` preserves omitted, empty and boolean rule maps; Service and Harness own raw tool-name matching, transport, authority, retention and cleanup. Object references are not public URLs or workspace Assets and do not grant access. Service owns tool admission, credentials and instruction initialization before inference.

Native `skill_sync` is a mode-tagged union. Shared mode defaults to overwrite=true and cleanup=false, publishing conventional mutable names; isolated mode defaults to cache_count=128 and immutable digest-keyed packages, with zero disabling trimming. The complete Run block replaces the Agent block. Cross-mode fields are rejected by the generated types. Service owns preparation, overwrite, cleanup, caching and filesystem publication; forwarding these options adds no SDK I/O or readiness operation.
