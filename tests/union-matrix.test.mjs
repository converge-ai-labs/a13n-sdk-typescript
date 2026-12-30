import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const read = (name) =>
  JSON.parse(
    readFileSync(new URL(`../contract/${name}.json`, import.meta.url)),
  );
const quote = JSON.stringify;
const key = (type, name) => `${type}[${quote(name)}]`;
const tagValue = (schema) =>
  schema?.const ?? (schema?.enum?.length === 1 ? schema.enum[0] : undefined);

const tagValues = (schema) =>
  schema?.const !== undefined ? [schema.const] : (schema?.enum ?? []);
const multiAnyOf = (schema, includeNullable) =>
  schema.anyOf?.filter((part) => includeNullable || part.type !== "null")
    .length > 1;
function countAlternatives(schema, includeNullable = false) {
  if (!schema || typeof schema !== "object") return 0;
  return (
    Number(schema.oneOf?.length > 1 || multiAnyOf(schema, includeNullable)) +
    Object.values(schema).reduce(
      (count, child) => count + countAlternatives(child, includeNullable),
      0,
    )
  );
}

// Translate the inline leaves of alternative branches, leaving named models as
// references. Branch compatibility checks must use the raw schema, not the
// generator's branch list or casts to the generated union.
function branchType(schema, refType) {
  if (schema.$ref) return refType(schema.$ref.split("/").at(-1));
  const alternatives = schema.anyOf ?? schema.oneOf;
  if (alternatives)
    return alternatives
      .map((branch) => branchType(branch, refType))
      .join(" | ");
  if (schema.const !== undefined) return quote(schema.const);
  if (schema.enum) return schema.enum.map(quote).join(" | ");
  if (schema.type === "integer") return "number";
  if (schema.type === "array")
    return `(${branchType(schema.items, refType)})[]`;
  if (schema.type === "object") {
    if (schema.additionalProperties === true) return "Record<string, unknown>";
    if (
      schema.additionalProperties &&
      typeof schema.additionalProperties === "object"
    )
      return `Record<string, ${branchType(schema.additionalProperties, refType)}>`;
    return `{${Object.entries(schema.properties ?? {})
      .map(
        ([name, shape]) =>
          `${quote(name)}${schema.required?.includes(name) ? "" : "?"}: ${branchType(shape, refType)}`,
      )
      .join("; ")}}`;
  }
  if (["boolean", "number", "string", "null"].includes(schema.type))
    return schema.type;
  throw new Error(`Untested inline union branch: ${quote(schema)}`);
}

function compile(source) {
  const filename = fileURLToPath(
    new URL("./union-matrix.virtual.ts", import.meta.url),
  );
  const options = {
    noEmit: true,
    strict: true,
    exactOptionalPropertyTypes: true,
    noUncheckedIndexedAccess: true,
    module: ts.ModuleKind.NodeNext,
    target: ts.ScriptTarget.ES2023,
  };
  const host = ts.createCompilerHost(options);
  const read = host.getSourceFile.bind(host);
  host.getSourceFile = (name, language, ...args) =>
    name === filename
      ? ts.createSourceFile(name, source, language)
      : read(name, language, ...args);
  const diagnostics = ts.getPreEmitDiagnostics(
    ts.createProgram([filename], options, host),
  );
  assert.equal(
    diagnostics.length,
    0,
    ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCurrentDirectory: () => host.getCurrentDirectory(),
      getCanonicalFileName: (name) => name,
      getNewLine: () => "\n",
    }),
  );
}

test("raw HTTP and stream alternatives are compatible and narrow without casts in strict TypeScript", () => {
  const http = read("openapi");
  const session = read("session-stream.schema");
  const thread = read("thread-stream.schema");
  const realtime = read("realtime-stream.schema");
  const overlay = read("sdk-overlay");
  const checks = [
    `
    import type {components, operations} from "../src/schema.js";
    import type {SessionStreamSchemas, SessionStreamFrame} from "../src/session-stream-schema.js";
    import type {ThreadStreamFrame} from "../src/streams/thread-stream.js";
    import type {components as Realtime, RealtimeServerFrame} from "../src/realtime-stream-schema.js";
    type Http = components["schemas"];
    type Defined<T> = Exclude<T, undefined>;
    type Need<T extends true> = T;
    type ElementOf<T> = NonNullable<T> extends readonly (infer I)[] ? I : never;
  `,
  ];
  let tested = 0;
  function compatible(label, actual, expected) {
    checks.push(`// ${label}
      type Actual${tested} = Defined<${actual}>;
      type Expected${tested} = ${expected};
      type Check${tested}A = Need<[Actual${tested}] extends [Expected${tested}] ? true : false>;
      type Check${tested}B = Need<[Expected${tested}] extends [Actual${tested}] ? true : false>;
    `);
    return tested++;
  }
  function tagged(label, actual, field, branches) {
    const n = compatible(
      label,
      actual,
      branches.map(({ type }) => type).join(" | "),
    );
    checks.push(`function narrow${n}(value: Actual${n}) {
      switch (value[${quote(field)}]) {
        ${branches.map(({ tag, type }) => `case ${quote(tag)}: { const narrowed: ${type} = value; return narrowed; }`).join("\n")}
        default: { const exhaustive: never = value; return exhaustive; }
      }
    }`);
  }
  let nullableTested = 0;
  function scanner(defs, refType) {
    const definition = (branch) =>
      branch.$ref ? defs[branch.$ref.split("/").at(-1)] : branch;
    function walk(schema, actual, label, includeNullable = false) {
      if (!schema) return;
      if (schema.oneOf?.length > 1 && !schema.discriminator) {
        assert.ok(schema.properties, `${label}: classify untagged oneOf`);
        const choices = schema.oneOf.map((branch) => {
          assert.deepEqual(Object.keys(branch), ["required"], label);
          assert.equal(branch.required.length, 1, label);
          const [field] = branch.required;
          assert.ok(Object.hasOwn(schema.properties, field), label);
          return field;
        });
        const alternatives = choices.map(
          (choice) =>
            `{${Object.entries(schema.properties)
              .map(([name, shape]) => {
                const required =
                  name === choice || schema.required?.includes(name);
                const type =
                  choices.includes(name) && name !== choice
                    ? "undefined"
                    : branchType(shape, refType);
                return `${quote(name)}${required ? "" : "?"}: ${type}${required || type === "undefined" ? "" : " | undefined"}`;
              })
              .join("; ")}}`,
        );
        compatible(label, actual, alternatives.join(" | "));
      } else if (schema.oneOf?.length > 1) {
        const field = schema.discriminator.propertyName;
        const branches = schema.oneOf.flatMap((branch) => {
          const tags = tagValues(definition(branch).properties[field]);
          assert.ok(tags.length, `${label}: missing literal for ${field}`);
          return tags.map((tag) => ({
            tag,
            type: branchType(branch, refType),
          }));
        });
        assert.equal(
          new Set(branches.map(({ tag }) => tag)).size,
          branches.length,
          label,
        );
        if (schema.discriminator.mapping)
          assert.deepEqual(
            Object.keys(schema.discriminator.mapping).sort(),
            branches.map(({ tag }) => tag).sort(),
            label,
          );
        tagged(label, actual, field, branches);
      }
      if (multiAnyOf(schema, includeNullable)) {
        if (!multiAnyOf(schema, false)) nullableTested++;
        const constrained =
          schema.properties &&
          schema.anyOf.every(
            (branch) => !branch.type && !branch.$ref && branch.required,
          );
        const branches = constrained
          ? schema.anyOf.map((branch) => ({
              ...schema,
              anyOf: undefined,
              required: [...(schema.required ?? []), ...branch.required],
            }))
          : schema.anyOf;
        const names = branches.map((branch) => branchType(branch, refType));
        const n = compatible(label, actual, names.join(" | "));
        // Structural anyOf alternatives can overlap in JSON Schema. Check
        // concrete discriminators where the contract offers one; otherwise
        // bidirectional assignability ensures all branches remain readable.
        const variants = branches.flatMap((branch, index) =>
          branch.type === "null"
            ? []
            : [{ shape: definition(branch), type: names[index] }],
        );
        if (variants.length > 1) {
          const field = Object.keys(variants[0]?.shape.properties ?? {}).find(
            (name) => {
              const tags = variants.map(({ shape }) =>
                tagValue(shape.properties?.[name]),
              );
              return (
                tags.every((tag) => tag !== undefined) &&
                new Set(tags).size === tags.length
              );
            },
          );
          if (field) {
            const omitted = variants.filter(
              ({ shape }) => !shape.required?.includes(field),
            );
            checks.push(`function narrowAny${n}(input: NonNullable<Actual${n}>) {
            switch(input[${quote(field)}]) {
              ${variants.map(({ shape, type }) => `case ${quote(tagValue(shape.properties[field]))}: { const branch: ${type} = input; return branch; }`).join("\n")}
              ${omitted.length ? `case undefined: { const branch: ${omitted.map(({ type }) => type).join(" | ")} = input; return branch; }` : ""}
              default: { const exhaustive: never = input; return exhaustive; }
            }
          }`);
          } else {
            for (const [index, { shape, type }] of variants.entries()) {
              const field = shape.required?.find((name) =>
                variants.every(
                  (variant, i) =>
                    i === index ||
                    (variant.shape.properties &&
                      !Object.hasOwn(variant.shape.properties, name)),
                ),
              );
              if (field)
                checks.push(`function byField${n}_${index}(input: NonNullable<Actual${n}>) {
              if (${quote(field)} in input) { const branch: ${type} = input; return branch; }
            }`);
            }
          }
        }
      }
      for (const [name, child] of Object.entries(schema.properties ?? {}))
        walk(
          child,
          key(`NonNullable<${actual}>`, name),
          `${label}.${name}`,
          includeNullable,
        );
      if (schema.items)
        walk(
          schema.items,
          `ElementOf<${actual}>`,
          `${label}[]`,
          includeNullable,
        );
      // A nullable union often wraps a tagged oneOf.
      if (schema.anyOf?.filter((part) => part.type !== "null").length === 1)
        walk(
          schema.anyOf.find((part) => part.type !== "null"),
          `NonNullable<${actual}>`,
          `${label} (non-null)`,
          includeNullable,
        );
    }
    return walk;
  }
  const httpRef = (name) => key("Http", name);
  const walkHttp = scanner(http.components.schemas, httpRef);
  // Include single non-null alternatives on the new 0.23 wire surfaces.
  // Across the rest of the API this matrix focuses on structural alternatives;
  // PATCH nullability is separately verified from raw request schemas.
  const releaseModels = new Set([
    "Budget",
    "BudgetCreate",
    "BudgetPage",
    "BudgetUpdate",
    "ConnectionSelection",
    "ConnectorConfig",
    "DiscoverySource",
    "McpConfig",
  ]);
  for (const [name, schema] of Object.entries(http.components.schemas))
    walkHttp(schema, httpRef(name), name, releaseModels.has(name));
  for (const id of Object.keys(overlay.operations)) {
    const route = overlay.operations[id];
    const operation = http.paths[route.path][route.method.toLowerCase()];
    assert.equal(operation.operationId, id);
    const op = key("operations", id);
    for (const parameter of operation.parameters ?? []) {
      const budget = route.node[0] === "budgets";
      if (parameter.in !== "query" && !(budget && parameter.in === "header"))
        continue;
      const params = `NonNullable<${op}["parameters"][${quote(parameter.in)}]>`;
      walkHttp(
        parameter.schema,
        key(params, parameter.name),
        `${id}.${parameter.in}.${parameter.name}`,
        budget,
      );
    }
    for (const [media, { schema }] of Object.entries(
      operation.requestBody?.content ?? {},
    ))
      walkHttp(
        schema,
        key(`NonNullable<${op}["requestBody"]>["content"]`, media),
        `${id}.request.${media}`,
      );
    for (const [status, response] of Object.entries(operation.responses))
      for (const [media, { schema }] of Object.entries(response.content ?? {}))
        walkHttp(
          schema,
          key(`${op}["responses"][${status}]["content"]`, media),
          `${id}.response.${status}.${media}`,
        );
  }
  assert.equal(countAlternatives(http), 100, "HTTP structural union count");
  assert.equal(
    tested - nullableTested,
    countAlternatives(http),
    "HTTP union inventory",
  );
  const nullableStart = nullableTested;
  const sessionStart = tested;
  const sessionRef = (name) => key("SessionStreamSchemas", name);
  const walkSession = scanner(session.$defs, sessionRef);
  for (const [name, schema] of Object.entries(session.$defs))
    walkSession(
      schema,
      sessionRef(name),
      `Session.${name}`,
      name === "ConnectionSelection",
    );
  assert.equal(
    tested - sessionStart - (nullableTested - nullableStart),
    countAlternatives(session),
    "Session union inventory",
  );
  assert.equal(
    countAlternatives(session),
    21,
    "Session structural union count",
  );
  assert.equal(
    nullableTested - nullableStart,
    2,
    "Session selection nullability inventory",
  );
  tagged(
    "Session SSE envelope",
    "SessionStreamFrame",
    "type",
    Object.entries(session.frames).map(([tag, frame]) => ({
      tag,
      type: `{type: ${quote(tag)}; data: ${branchType(frame, sessionRef)}}`,
    })),
  );

  const threadStart = tested;
  const threadChanges = `NonNullable<Extract<ThreadStreamFrame, {type: "delta"}>["data"]["item"]>["changes"][number]`;
  scanner(thread.$defs, sessionRef)(
    thread.$defs.ItemChange,
    threadChanges,
    "Thread delta.ItemChange",
  );
  assert.equal(
    tested - threadStart,
    countAlternatives(thread),
    "Thread union inventory",
  );
  // Thread delta deliberately reuses Session's recursive ItemPatch definition.
  const shared = new Set();
  function assertShared(name) {
    if (shared.has(name)) return;
    shared.add(name);
    const shape = thread.$defs[name];
    assert.deepEqual(
      shape,
      session.$defs[name],
      `shared ItemPatch schema ${name}`,
    );
    for (const [, ref] of quote(shape).matchAll(
      /"\$ref":"#\/\$defs\/([^"/]+)"/g,
    ))
      assertShared(ref);
  }
  assertShared("ItemPatch");
  tagged(
    "Thread SSE envelope",
    "ThreadStreamFrame",
    "type",
    Object.entries(thread.frames).map(([tag, frame]) => {
      const data = branchType(
        thread.$defs[frame.$ref.split("/").at(-1)],
        sessionRef,
      );
      return { tag, type: `{type: ${quote(tag)}; data: ${data}}` };
    }),
  );
  const realtimeStart = tested;
  const realtimeRef = (name) => key('Realtime["schemas"]', name);
  const walkRealtime = scanner(realtime.$defs, realtimeRef);
  for (const [name, schema] of Object.entries(realtime.$defs))
    walkRealtime(schema, realtimeRef(name), `Realtime.${name}`, true);
  const ready = realtime.server_frames.ready.oneOf.map((branch) =>
    branchType(branch, realtimeRef),
  );
  const readyIndex = compatible(
    "Realtime ready alternatives",
    'Extract<RealtimeServerFrame, {type: "ready"}>',
    ready.join(" | "),
  );
  checks.push(`function narrowReady(frame: Actual${readyIndex}) {
    if ("transport" in frame) { const webRTC: ${ready[1]} = frame; return webRTC; }
    const pcm: ${ready[0]} = frame; return pcm;
  }`);
  assert.equal(
    tested - realtimeStart,
    countAlternatives(realtime, true),
    "Realtime union inventory",
  );
  tagged(
    "Realtime server envelope",
    "RealtimeServerFrame",
    "type",
    Object.entries(realtime.server_frames).map(([tag, frame]) => {
      const type = frame.oneOf
        ? frame.oneOf
            .map((branch) => branchType(branch, realtimeRef))
            .join(" | ")
        : frame.$ref
          ? `Omit<${branchType(frame, realtimeRef)}, "type"> & { type: ${quote(tag)} }`
          : branchType(frame, realtimeRef);
      return { tag, type };
    }),
  );
  compile(checks.join("\n"));
});
