/** The overlay owns public navigation. OpenAPI owns wire shape and transport policy. */
export const camel = (value) =>
  value.replace(/[-_]([a-z])/g, (_, letter) => letter.toUpperCase());
const quote = JSON.stringify;
const verbs = new Set([
  "get",
  "head",
  "post",
  "put",
  "patch",
  "delete",
  "options",
  "trace",
]);
const excludedIngress = [
  "finish_oidc_sign_in",
  "oidc_backchannel_logout",
  "receive_connector_webhook",
  "start_oidc_sign_in",
];
const key = (segments) => segments.join(".");

function deviceCredentialHeader(document, operation) {
  const security = operation.security ?? document.security ?? [];
  if (!security.some((scheme) => Object.hasOwn(scheme, "deviceCredential")))
    return undefined;
  const scheme = document.components.securitySchemes.deviceCredential;
  if (
    security.length !== 1 ||
    Object.keys(security[0]).length !== 1 ||
    scheme?.type !== "apiKey" ||
    scheme.in !== "header" ||
    !scheme.name
  )
    throw new Error(
      `Unsupported device credential scheme: ${operation.operationId}`,
    );
  return scheme.name;
}

export function overlayOperations(document, overlay) {
  const operations = [];
  const names = new Set();
  const selectors = new Map();
  const children = new Set();
  const seen = new Set();
  const roots = new Set();
  const methods = new Set();
  const excluded = [];
  for (const [path, item] of Object.entries(document.paths)) {
    for (const [verb, operation] of Object.entries(item)) {
      if (!verbs.has(verb)) continue;
      const id = operation.operationId;
      const route = overlay.operations[id] ?? overlay.excluded[id];
      if (
        !id ||
        seen.has(id) ||
        !route ||
        route.path !== path ||
        route.method !== verb.toUpperCase()
      )
        throw new Error(`Wrong overlay coverage: ${verb} ${path} (${id})`);
      seen.add(id);
      if (Object.hasOwn(overlay.excluded, id)) {
        excluded.push(id);
        continue;
      }
      const parameters = [
        ...(item.parameters ?? []),
        ...(operation.parameters ?? []),
      ];
      const selectorNames = route.node.filter((part) => part.startsWith("{"));
      const headers = parameters
        .filter((p) => p.in === "header")
        .map((p) => p.name);
      const statuses = Object.keys(operation.responses)
        .filter((status) => /^2\d\d$/.test(status))
        .map(Number);
      const precondition = operation["x-a13n-if-match"];
      const if_match = precondition
        ? precondition.required
          ? "required"
          : "conditional"
        : "none";
      const keyed = headers.includes("Idempotency-Key");
      const retry =
        (verb === "get" || verb === "head") &&
        operation["x-a13n-retry"] !== "none"
          ? "safe_read"
          : keyed
            ? "idempotent_keyed_post"
            : operation["x-a13n-safe-repeat"] === true
              ? "safe_repeat_post"
              : "none";
      const query = new Set(
        parameters.filter((p) => p.in === "query").map((p) => p.name),
      );
      const pagination = query.has("cursor")
        ? query.has("offset")
          ? "hybrid"
          : "cursor"
        : ["before", "after", "limit"].every((name) => query.has(name))
          ? "ordinal"
          : "none";
      if (
        JSON.stringify(selectorNames) !==
          JSON.stringify(path.match(/\{[^}]+\}/g) ?? []) ||
        JSON.stringify(statuses) !== JSON.stringify(route.success_statuses) ||
        route.workspace_scoped !== headers.includes("X-Workspace-ID") ||
        route.idempotency_key !== keyed ||
        (if_match !== "none") !== headers.includes("If-Match") ||
        route.if_match !== if_match ||
        route.retry !== retry ||
        route.pagination !== pagination
      )
        throw new Error(`Wrong overlay wire metadata: ${id}`);
      const node = route.node.map((part) =>
        part.startsWith("{") ? part : camel(part),
      );
      const method = camel(route.sdk_method);
      const full = key([...node, method]);
      if (names.has(full)) throw new Error(`Duplicate SDK operation: ${full}`);
      names.add(full);
      if (node.length) roots.add(node[0]);
      else methods.add(method);
      node.forEach((part, index) => {
        const parent = key(node.slice(0, index));
        if (part.startsWith("{")) {
          if (selectors.has(parent) && selectors.get(parent) !== part)
            throw new Error(`Ambiguous SDK selector: ${parent}`);
          selectors.set(parent, part);
        } else children.add(key(node.slice(0, index + 1)));
      });
      operations.push({
        ...route,
        if_match,
        retry,
        id,
        operation,
        deviceCredentialHeader: deviceCredentialHeader(document, operation),
        parameters,
        statuses,
        node,
        method,
        httpMethod: route.method,
      });
    }
  }
  if (
    seen.size !==
      Object.keys(overlay.operations).length +
        Object.keys(overlay.excluded).length ||
    Object.keys(overlay.excluded).some((id) =>
      Object.hasOwn(overlay.operations, id),
    ) ||
    JSON.stringify(excluded.sort()) !== JSON.stringify(excludedIngress) ||
    JSON.stringify([...roots].sort()) !==
      JSON.stringify(overlay.top_level_resources.map(camel).sort()) ||
    JSON.stringify([...methods].sort()) !==
      JSON.stringify(overlay.top_level_methods.map(camel).sort())
  )
    throw new Error("Unexpected overlay coverage or resource roots");
  for (const name of names)
    if (children.has(name)) throw new Error(`Method/child collision: ${name}`);
  for (const name of new Set([...names, ...children])) {
    const segments = name.split(".");
    const leaf = segments.pop();
    // Own function fields (including their non-writable name/length) also collide.
    if (
      selectors.has(key(segments)) &&
      (leaf in Function.prototype || Object.hasOwn(function () {}, leaf))
    )
      throw new Error(`Function member collision: ${name}`);
  }
  return operations;
}

export function generateResources(operations, schemas) {
  const makeNode = () => ({
    children: new Map(),
    operations: [],
    selector: undefined,
  });
  const root = makeNode();
  const declarations = [];
  const ids = [];
  const schema = (name) => `Schemas[${quote(name)}]`;
  const encounter = (segments) => {
    let node = root;
    for (const name of segments) {
      if (!node.children.has(name)) node.children.set(name, makeNode());
      node = node.children.get(name);
    }
    return node;
  };
  const responsePlans = {};
  const modelNames = new Set();
  // Response plans follow declared schema edges, never arbitrary JSON fields.
  function plan(value) {
    if (value?.$ref) {
      const name = value.$ref.split("/").at(-1);
      if (!modelNames.has(name)) {
        modelNames.add(name);
        responsePlans[name] = plan(schemas[name]);
      }
      return name;
    }
    if (value?.type === "array") return { each: plan(value.items) };
    if (value?.anyOf || value?.oneOf || value?.allOf)
      return {
        alternatives: (value.anyOf ?? value.oneOf ?? value.allOf)
          .map(plan)
          .filter(Boolean),
      };
    if (value?.properties)
      return {
        fields: Object.fromEntries(
          Object.entries(value.properties)
            .map(([k, v]) => [k, plan(v)])
            .filter(([, v]) => v),
        ),
      };
    return undefined;
  }
  for (const op of operations) {
    const wire = op.operation;
    const node = encounter(op.node);
    for (const [index, segment] of op.node.entries()) {
      if (segment.startsWith("{")) {
        const parameter = segment.slice(1, -1);
        encounter(op.node.slice(0, index)).selector ??= {
          name: segment,
          type: `Operations[${quote(op.id)}]["parameters"]["path"][${quote(parameter)}]`,
        };
      }
    }
    const alias = `Operations[${quote(op.id)}]`;
    const responseExpressions = [];
    const responseSpecs = op.statuses.flatMap((status) =>
      Object.entries(wire.responses[status].content ?? {}).map(
        ([media, entry]) => [status, media, entry.schema],
      ),
    );
    const accept = [...new Set(responseSpecs.map(([, media]) => media))];
    const binaryResponse =
      accept.length > 0 && !accept.includes("application/json");
    for (const status of op.statuses) {
      responseExpressions.push(
        wire.responses[status].content?.["application/json"]
          ? `${alias}["responses"][${status}]["content"]["application/json"]`
          : "undefined",
      );
    }
    const result = binaryResponse
      ? "BinaryBody"
      : [...new Set(responseExpressions)].join(" | ");
    const responseSchema = responseSpecs.find(
      ([, media]) => media === "application/json",
    )?.[2];
    const detailed =
      op.parameters.some(
        (p) =>
          p.in === "query" &&
          p.name === "view" &&
          p.schema.default === "detailed",
      ) && responseSchema?.anyOf?.[0]?.$ref?.split("/").at(-1);
    const query = op.parameters.filter((p) => p.in === "query");
    const headers = op.parameters.filter(
      (p) => p.in === "header" && p.name !== "X-Workspace-ID",
    );
    const body = wire.requestBody;
    const mediaTypes = Object.keys(body?.content ?? {});
    const media =
      [
        "application/json",
        "multipart/form-data",
        "application/x-www-form-urlencoded",
      ].find((type) => mediaTypes.includes(type)) ?? mediaTypes[0];
    const binary = !!media && media.startsWith("image/");
    if (
      media &&
      !binary &&
      ![
        "application/json",
        "multipart/form-data",
        "application/x-www-form-urlencoded",
      ].includes(media)
    )
      throw new Error(`Unsupported media ${media}`);
    const options = [`signal?: AbortSignal | undefined`];
    for (const param of query)
      options.push(
        `${camel(param.name)}${param.required ? "" : "?"}: NonNullable<${alias}["parameters"]["query"]>[${quote(param.name)}]`,
      );
    for (const param of headers) {
      const required =
        param.name === "If-Match" ? op.if_match === "required" : param.required;
      options.push(
        `${camel(param.name.toLowerCase())}${required ? "" : "?"}: ${required ? "NonNullable<" : ""}NonNullable<${alias}["parameters"]["header"]>[${quote(param.name)}]${required ? ">" : ""}`,
      );
    }
    if (binary)
      options.push(`contentType: ${mediaTypes.map(quote).join(" | ")}`);
    if (op.deviceCredentialHeader) options.push("deviceCredential: string");
    const requiredOptions =
      !!op.deviceCredentialHeader ||
      binary ||
      query.some((p) => p.required) ||
      headers.some((p) =>
        p.name === "If-Match" ? op.if_match === "required" : p.required,
      );
    const opt = `Options${ids.length}`;
    declarations.push(`type ${opt} = { ${options.join("; ")} };`);
    const bodyType = binary
      ? "Binary"
      : `NonNullable<${alias}["requestBody"]>["content"][${quote(media)}]`;
    const args = `${media ? `body: ${bodyType}${body.required ? "" : " | undefined"}, ` : ""}options${requiredOptions ? "" : "?"}: ${opt}`;
    const submitted = responseSchema?.$ref?.endsWith("/Submitted");
    const decorate = plan(responseSchema);
    let returns = `Decoded<A, ${result}>`;
    if (op.pagination === "cursor")
      returns = `A extends true ? Promise<RawResponse<${result}>> : PagePromise<${result}>`;
    if (submitted)
      returns = `A extends true ? Promise<RawResponse<${result}>> : Promise<InboxEntryHandle>`;
    let signatures = `(${args}): ${returns}`;
    if (detailed && !media && op.pagination === "none") {
      const omitted = query.some((p) => p.name === "section")
        ? '"view" | "section"'
        : '"view"';
      signatures = `(options${requiredOptions ? "" : "?"}: Omit<${opt}, ${omitted}> & {view?: "detailed"${omitted.includes("section") ? "; section?: null" : ""}}): Decoded<A, ${schema(detailed)}>; ${signatures}`;
    }
    if (op.id === "resume_run")
      signatures = `A extends true ? { ${signatures} } : RunMethods["resume"]`;
    else if (op.id === "session_stream")
      signatures = `A extends true ? { ${signatures} } : SessionMethods["stream"]`;
    else if (op.id === "thread_stream")
      signatures = `A extends true ? { ${signatures} } : ThreadMethods["stream"]`;
    else if (op.pagination === "hybrid")
      signatures = `{(options?: ${opt} & { view?: "detailed"; query?: null | undefined; capability?: null | undefined; limit?: null | undefined; cursor?: null | undefined; section?: null | undefined }): Decoded<A, ${schema("ModelCatalog")}>; (options: ${opt} & ({ limit: number } | { cursor: string } | { view: "compact" } | { query: string } | { capability: string }) & { section?: null | undefined }): A extends true ? Promise<RawResponse<${schema("ModelCatalogPage")}>> : PagePromise<${schema("ModelCatalogPage")}>; ${signatures}}`;
    else signatures = `{ ${signatures} }`;
    node.operations.push(`${op.method}: ${signatures};`);
    ids.push([
      op.node,
      op.method,
      {
        id: op.id,
        path: op.path,
        method: op.httpMethod,
        statuses: op.statuses,
        workspace: op.workspace_scoped,
        ...(op.deviceCredentialHeader && {
          deviceCredentialHeader: op.deviceCredentialHeader,
        }),
        retry: op.retry,
        ...(query.length && { query: query.map((param) => param.name) }),
        ...(headers.length && { headers: headers.map((param) => param.name) }),
        ...(media && { media: binary ? "binary" : media }),
        ...(binaryResponse && { binary: true }),
        ...(accept.length && { accept: accept.join(", ") }),
        ...(decorate && { model: decorate }),
        ...(submitted && { submitted: true }),
        ...(["cursor", "hybrid"].includes(op.pagination) && {
          page: op.pagination,
        }),
      },
    ]);
  }
  const feature = {
    "agents.{agent_id}": "AgentMethods",
    "runs.{run_id}": 'Omit<RunMethods, "resume">',
    "runs.{run_id}.mcpInputs.{request_id}": "McpInputMethods",
    "threads.{thread_id}.inbox.{entry_id}": "InboxEntryHandle",
    "threads.{thread_id}.toolExecutions.{execution_id}": "ToolExecutionMethods",
    assets: "AssetMethods",
    realtime: "RealtimeMethods",
  };
  function emit(node, segments) {
    const name = segments.length
      ? `Resource${nodeIndex++}`
      : "ServiceResources";
    const parts = [];
    if (node.selector)
      parts.push(
        `(id: ${node.selector.type}): ${emit(node.children.get(node.selector.name), [...segments, node.selector.name])}<A>;`,
      );
    parts.push(...node.operations);
    for (const [childName, child] of node.children)
      if (childName !== node.selector?.name)
        parts.push(
          `readonly ${childName}: ${emit(child, [...segments, childName])}<A>;`,
        );
    const extra = feature[key(segments)];
    declarations.push(
      `${segments.length ? "" : "export "}type ${name}<A extends boolean = false> = { ${parts.join("\n")} }${extra ? ` & (A extends true ? unknown : ${extra})` : ""};`,
    );
    return name;
  }
  let nodeIndex = 0;
  emit(root, []);
  // Drop subtrees that cannot add ETags or Run conveniences.
  const meaningful = new Set(
    Object.keys(schemas).filter(
      (name) => etagKey(name, schemas[name]) || name === "RunView",
    ),
  );
  function keep(value) {
    if (typeof value === "string")
      return meaningful.has(value) ? value : undefined;
    if (value?.each) {
      const item = keep(value.each);
      return item && { each: item };
    }
    if (value?.alternatives) {
      const alternatives = value.alternatives.map(keep).filter(Boolean);
      return alternatives.length ? { alternatives } : undefined;
    }
    if (value?.fields) {
      const fields = Object.fromEntries(
        Object.entries(value.fields)
          .map(([k, v]) => [k, keep(v)])
          .filter(([, v]) => v),
      );
      return Object.keys(fields).length ? { fields } : undefined;
    }
  }
  for (let changed = true; changed;) {
    changed = false;
    for (const [name, value] of Object.entries(responsePlans))
      if (!meaningful.has(name) && keep(value)) {
        meaningful.add(name);
        changed = true;
      }
  }
  const models = Object.fromEntries(
    [...meaningful].map((name) => [
      name,
      {
        plan: keep(responsePlans[name]),
        etag: etagKey(name, schemas[name]),
        ...(name === "RunView" && { run: true }),
      },
    ]),
  );
  for (const [, , spec] of ids) spec.model = keep(spec.model);
  return `/** Generated from the pinned OpenAPI and SDK overlay. */
import type { Binary, components, operations as Operations } from "../schema.js";
import type { Decoded, BinaryBody, PagePromise, RawResponse, OperationSpec } from "./base.js";
import type { AgentMethods, RunMethods, SessionMethods, ThreadMethods, InboxEntryHandle, ToolExecutionMethods, McpInputMethods, AssetMethods } from "../conversations.js";
import type { RealtimeMethods } from "../realtime/core.js";
import type { ModelProjection } from "../models.js";
type Schemas = components["schemas"];
${declarations.join("\n")}
export const operations: readonly (readonly [readonly string[], string, OperationSpec])[] = ${quote(ids)};
export const projections: Readonly<Record<string, ModelProjection>> = ${quote(models)};
`;
}

export function etagKey(name, schema) {
  if (schema.properties?.version?.type !== "integer" || name === "Webhook")
    return undefined;
  // AppPlugins.id is the owning organization ID, not an AppPlugin ID.
  return name === "Model"
    ? "key"
    : schema.properties.id?.type === "string"
      ? "id"
      : undefined;
}
