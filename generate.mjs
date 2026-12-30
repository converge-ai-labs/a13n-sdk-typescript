import fs from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";
import ts from "typescript";
import prettier from "prettier";
import { etagKey, generateResources, overlayOperations } from "./resources.mjs";

/** Closed discriminated alternatives exclude sibling-only fields, including on variables. */
function closedUnionTransform(schemas = {}) {
  const excluded = new Map();
  for (const schema of Object.values(schemas)) {
    if (!schema.discriminator || !schema.oneOf) continue;
    const variants = schema.oneOf.map((variant) => ({
      ref: variant.$ref,
      schema: schemas[variant.$ref?.split("/").at(-1)],
    }));
    if (
      !variants.every(
        (variant) => variant.schema?.additionalProperties === false,
      )
    )
      continue;
    const fields = new Set(
      variants.flatMap((variant) =>
        Object.keys(variant.schema.properties ?? {}),
      ),
    );
    for (const variant of variants) {
      const missing = [...fields].filter(
        (field) => !(field in (variant.schema.properties ?? {})),
      );
      excluded.set(variant.ref, [
        ...new Set([...(excluded.get(variant.ref) ?? []), ...missing]),
      ]);
    }
  }
  return (node, options) => {
    const fields = excluded.get(options.path);
    if (!fields?.length || !ts.isTypeLiteralNode(node)) return;
    return ts.factory.updateTypeLiteralNode(node, [
      ...node.members,
      ...fields.map((name) =>
        ts.factory.createPropertySignature(
          undefined,
          ts.factory.createStringLiteral(name),
          ts.factory.createToken(ts.SyntaxKind.QuestionToken),
          ts.factory.createKeywordTypeNode(ts.SyntaxKind.NeverKeyword),
        ),
      ),
    ]);
  };
}

export function projectOperations(document, overlay) {
  const projected = structuredClone(document);
  const verified = overlayOperations(document, overlay);
  const callable = new Set(verified.map(({ id }) => id));
  for (const [path, item] of Object.entries(projected.paths)) {
    for (const [method, op] of Object.entries(item)) {
      if (op.operationId && !callable.has(op.operationId)) delete item[method];
    }
    if (!Object.values(item).some((op) => op.operationId))
      delete projected.paths[path];
  }
  return projected;
}

function stringLiterals(values) {
  return values.map((value) =>
    ts.factory.createLiteralTypeNode(ts.factory.createStringLiteral(value)),
  );
}

function openStringEnum(values) {
  return ts.factory.createUnionTypeNode([
    ...stringLiterals(values),
    ts.factory.createTypeReferenceNode("OpenString"),
  ]);
}

// openapi-typescript treats required-only oneOf branches as unknown. Render
// their exclusive choice from the existing property types instead.
function exclusiveRequiredFields(schema) {
  const { oneOf, properties, required = [] } = schema;
  if (
    schema.type !== "object" ||
    !properties ||
    !oneOf?.every(
      (branch) =>
        Object.keys(branch).length === 1 &&
        branch.required?.length === 1 &&
        Object.hasOwn(properties, branch.required[0]) &&
        !required.includes(branch.required[0]),
    )
  )
    return;
  const fields = oneOf.map(({ required: [field] }) => field);
  if (fields.length > 1 && new Set(fields).size === fields.length)
    return fields;
}

function schemaOptions(schemas, exclusiveFields) {
  const closed = closedUnionTransform(schemas);
  return {
    defaultNonNullable: false,
    postTransform(node, options) {
      const name = options.path?.match(
        /^#\/components\/schemas\/([^/]+)$/,
      )?.[1];
      const extensions = [];
      if (name && etagKey(name, schemas[name]))
        extensions.push("readonly etag: string");
      if (name === "RunView")
        extensions.push(
          "readonly text: string | null",
          'readonly pendingApprovals: NonNullable<components["schemas"]["RunView"]["pending"]>["approvals"]',
          'readonly pendingCalls: NonNullable<components["schemas"]["RunView"]["pending"]>["calls"]',
          "outputAs<T>(schema: OutputSchema<T>): Promise<T>",
        );
      const transformed = closed(node, options) ?? node;
      if (!ts.isTypeLiteralNode(transformed)) return transformed;
      const members = transformed.members.map((member) => {
        if (
          !ts.isPropertySignature(member) ||
          !member.questionToken ||
          !member.type
        )
          return member;
        return ts.factory.updatePropertySignature(
          member,
          member.modifiers,
          member.name,
          member.questionToken,
          ts.factory.createUnionTypeNode([
            member.type,
            ts.factory.createKeywordTypeNode(ts.SyntaxKind.UndefinedKeyword),
          ]),
        );
      });
      if (extensions.length) {
        const declaration = ts.createSourceFile(
          "extensions.ts",
          `type Shape = { ${extensions.join(";")} };`,
          ts.ScriptTarget.ESNext,
        ).statements[0];
        members.push(
          ...declaration.type.members.map((member) =>
            ts.factory.cloneNode(member),
          ),
        );
      }
      const base = ts.factory.updateTypeLiteralNode(transformed, members);
      const fields = exclusiveFields.get(name);
      if (!fields) return base;
      const properties = fields.map((field) =>
        transformed.members.find(
          (member) =>
            ts.isPropertySignature(member) && member.name.text === field,
        ),
      );
      const choices = fields.map((_, selected) =>
        ts.factory.createTypeLiteralNode(
          properties.map((member, index) =>
            ts.factory.updatePropertySignature(
              member,
              member.modifiers,
              member.name,
              index === selected ? undefined : member.questionToken,
              index === selected
                ? member.type
                : ts.factory.createKeywordTypeNode(
                    ts.SyntaxKind.UndefinedKeyword,
                  ),
            ),
          ),
        ),
      );
      return ts.factory.createIntersectionTypeNode([
        base,
        ts.factory.createUnionTypeNode(choices),
      ]);
    },
    transform(schema, options) {
      // Multipart file parts need a Blob even when the schema also marks them binary.
      if (schema.contentMediaType === "application/octet-stream")
        return ts.factory.createTypeReferenceNode("Blob");
      if (schema.format === "binary")
        return ts.factory.createTypeReferenceNode("Binary");
      // Keep discriminators and inline request constraints closed. Widen named string vocabularies.
      const name = options.path?.match(
        /^#\/components\/schemas\/([^/]+)$/,
      )?.[1];
      // Close the request's enum references without narrowing shared response models.
      if (name === "BudgetCreate" || name === "BudgetUpdate") {
        const referenced = schemas[schema.$ref?.split("/").at(-1)];
        if (referenced?.type === "string" && referenced.enum)
          return ts.factory.createUnionTypeNode(
            stringLiterals(referenced.enum),
          );
      }
      if (
        name &&
        // These vocabularies also serve as closed request selectors.
        name !== "PlatformGroup" &&
        name !== "PrivateNetworkAccess" &&
        schemas[name]?.type === "string" &&
        schemas[name]?.enum &&
        schema.type === "string" &&
        schema.enum
      )
        return openStringEnum(schema.enum);
    },
  };
}

/** Generate only from this repository's pinned input; never execute Service. */
export async function generate({
  root = new URL("./", import.meta.url),
  check = false,
} = {}) {
  const source = new URL("contract/openapi.json", root);
  const upstream = await fs.readFile(source, "utf8");
  const overlay = JSON.parse(
    await fs.readFile(new URL("contract/sdk-overlay.json", root), "utf8"),
  );
  const original = JSON.parse(upstream);
  if (!overlay.schema_merges || Object.keys(overlay.schema_merges).length)
    throw new Error(
      "The SDK requires unmerged OpenAPI input and output schemas",
    );
  const document = projectOperations(original, overlay);
  const schemas = document.components.schemas;
  const operations = overlayOperations(original, overlay).map((op) => ({
    ...op,
    operation: document.paths[op.path][op.httpMethod.toLowerCase()],
  }));
  const exclusiveFields = new Map();
  for (const [name, schema] of Object.entries(schemas)) {
    const fields = exclusiveRequiredFields(schema);
    if (!fields) continue;
    exclusiveFields.set(name, fields);
    // Only change the TypeScript projection; publish the original OpenAPI bytes.
    delete schema.oneOf;
  }
  const ast = await openapiTS(
    document,
    schemaOptions(schemas, exclusiveFields),
  );
  const content = await prettier.format(
    'import type { OutputSchema } from "./models.js";\n' +
      astToString(ast) +
      "\nexport type Binary = Blob | ReadableStream<Uint8Array>;\nexport type OpenString = string & Record<never, never>;\n",
    { parser: "typescript" },
  );
  const reserved = new Set([
    "Run",
    "Thread",
    "Submitted",
    "Resume",
    "Transport",
    "OpenString",
    "Binary",
    "OutputSchema",
    "MessageInput",
    "WaitOptions",
    "SessionStreamFrame",
    "ClientOptions",
    "A13nError",
  ]);
  const aliases = new Map();
  function alias(name, schema) {
    if (reserved.has(name) || !/^[A-Za-z_$]\w*$/.test(name)) return;
    if (aliases.has(name)) throw new Error(`Duplicate public model: ${name}`);
    aliases.set(name, schema);
  }
  // EntryView echoes submitted options, while RunView uses the resolved
  // schemas. Keep the old output aliases assignable from both views.
  const compatibilityAliases = {
    RunOptions: "RunOptionsInput-Input",
    RunOptionsOutput: "RunOptionsInput-Output",
    RunConfiguration: "RunConfigurationInput-Output",
    RunConfigurationOutput: "RunConfigurationInput-Output",
  };
  for (const [name, schema] of Object.entries(compatibilityAliases)) {
    if (!schemas[schema])
      throw new Error(`Missing public model schema: ${schema}`);
    alias(name, schema);
  }
  for (const name of Object.keys(schemas).sort()) {
    const direction = name.match(/^(.*)-(Input|Output)$/);
    if (!direction) {
      if (!Object.hasOwn(compatibilityAliases, name)) alias(name, name);
      continue;
    }
    const [, base, suffix] = direction;
    alias(base + suffix, name);
    // Keep the established unsuffixed name without merging either wire schema.
    const preferred = base.endsWith("Input") ? "Input" : "Output";
    if (!schemas[base] && suffix === preferred) alias(base, name);
  }
  const publicModels = await prettier.format(
    'import type { components } from "./schema.js";\n' +
      [...aliases.entries()]
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(
          ([name, schema]) =>
            `export type ${name} = components["schemas"][${JSON.stringify(schema)}];`,
        )
        .join("\n") +
      "\nexport type Run = RunView;\nexport type Thread = ThreadView;\nexport type InboxEntry = EntryView;\n",
    { parser: "typescript" },
  );
  // Session stream frames share the display Item and ItemPatch wire shapes.
  const session = JSON.parse(
    await fs.readFile(
      new URL("contract/session-stream.schema.json", root),
      "utf8",
    ),
  );
  const definitions = JSON.parse(
    JSON.stringify(session.$defs).replaceAll(
      "#/$defs/",
      "#/components/schemas/",
    ),
  );
  const sessionAst = await openapiTS(
    {
      openapi: "3.1.0",
      info: { title: session.title, version: "1" },
      paths: {},
      components: { schemas: definitions },
    },
    {
      defaultNonNullable: false,
      postTransform: closedUnionTransform(definitions),
      transform(schema, { path }) {
        // The producer schema lists current values; v1 clients accept future statuses.
        if (
          path === "#/components/schemas/OccurrenceStatus" &&
          schema.type === "string" &&
          schema.enum
        )
          return openStringEnum(schema.enum);
      },
    },
  );
  const sessionUnion = Object.entries(session.frames)
    .map(([name, schema]) => {
      const model = schema.$ref.replace("#/$defs/", "");
      return `{ type: ${JSON.stringify(name)}; data: components["schemas"][${JSON.stringify(model)}] }`;
    })
    .join(" | ");
  const sessionContent = await prettier.format(
    'import type { OpenString } from "./schema.js";\n' +
      astToString(sessionAst) +
      `
// The legacy names accept both the Entry echo and the resolved Run options.
// Frame data keeps the producer's distinct wire schemas.
type SessionSchemas = components["schemas"];
export type SessionStreamSchemas = Omit<SessionSchemas, "RunOptions" | "RunConfiguration"> & {
  RunOptions: SessionSchemas["RunOptionsInput"];
  RunConfiguration: SessionSchemas["RunConfigurationInput"];
};
export type SessionStreamFrame = ${sessionUnion};
export const sessionFrameFields = ${JSON.stringify(Object.fromEntries(Object.entries(session.frames).map(([name, schema]) => [name, session.$defs[schema.$ref.split("/").at(-1)].required ?? []])))} as const;
`,
    { parser: "typescript" },
  );
  const realtime = JSON.parse(
    await fs.readFile(
      new URL("contract/realtime-stream.schema.json", root),
      "utf8",
    ),
  );
  const realtimeDefinitions = { ...realtime.$defs };
  const serverFrames = Object.entries(realtime.server_frames).map(
    ([tag, frame]) => {
      if (!frame.$ref) return frame;
      const name = frame.$ref.split("/").at(-1);
      const base = realtimeDefinitions[name];
      // JSON Schema permits sibling constraints alongside a reference.
      if (frame.properties)
        return {
          ...base,
          properties: { ...base.properties, ...frame.properties },
        };
      // The wire routes server frames by type even when a model default makes
      // that tag optional in its JSON Schema (e.g. desktop_overlay).
      if (
        base.properties?.type?.const === tag &&
        !base.required?.includes("type")
      )
        realtimeDefinitions[name] = {
          ...base,
          required: [...(base.required ?? []), "type"],
        };
      return frame;
    },
  );
  const realtimeSchemas = Object.fromEntries(
    Object.entries({
      ...realtimeDefinitions,
      ServerFrame: { oneOf: serverFrames },
    }).map(([name, schema]) => {
      // Constraint-only alternatives refine the parent object; they are not
      // standalone shapes. Keep the parent wire fields in every branch.
      if (
        !schema.properties ||
        !schema.anyOf?.every(
          (branch) =>
            branch.required?.every((field) => field in schema.properties) &&
            Object.keys(branch).every(
              (key) => key === "required" || key === "properties",
            ),
        )
      )
        return [name, schema];
      const { anyOf, ...base } = schema;
      return [
        name,
        {
          anyOf: anyOf.map((branch) => ({
            ...base,
            required: [
              ...new Set([...(base.required ?? []), ...branch.required]),
            ],
          })),
        },
      ];
    }),
  );
  const realtimeAst = await openapiTS(
    {
      openapi: "3.1.0",
      info: { title: realtime.title, version: "1" },
      paths: {},
      components: {
        schemas: JSON.parse(
          JSON.stringify(realtimeSchemas).replaceAll(
            "#/$defs/",
            "#/components/schemas/",
          ),
        ),
      },
    },
    { defaultNonNullable: false },
  );
  const realtimeContent = await prettier.format(
    astToString(realtimeAst) +
      `\nexport type RealtimeServerFrame = components["schemas"]["ServerFrame"];\nexport const realtimeServerTypes = ${JSON.stringify(Object.keys(realtime.server_frames))} as const;\nexport const realtimeSubprotocol = ${JSON.stringify(realtime.subprotocol)};\n`,
    { parser: "typescript" },
  );
  const rateLimit = Object.values(original.paths)
    .flatMap(Object.values)
    .flatMap((operation) => Object.entries(operation.responses ?? {}))
    .filter(
      ([, response]) => response.$ref === "#/components/responses/RateLimited",
    );
  const rateStatus = Number(rateLimit[0]?.[0]);
  const retryAfter = Object.keys(
    original.components.responses.RateLimited?.headers ?? {},
  ).find((header) => header.toLowerCase() === "retry-after");
  if (
    !Number.isInteger(rateStatus) ||
    rateLimit.some(([status]) => +status !== rateStatus) ||
    !retryAfter
  )
    throw new Error("Missing or conflicting OpenAPI rate limit metadata");
  const policy = await prettier.format(
    `export const rateLimitStatus = ${rateStatus};\nexport const retryAfterHeader = ${JSON.stringify(retryAfter)};\n`,
    { parser: "typescript" },
  );
  const resources = generateResources(operations, schemas);
  if (!check)
    await fs.mkdir(new URL("src/resources/", root), { recursive: true });
  const outputs = [
    [
      new URL("src/resources/generated.ts", root),
      await prettier.format(resources, { parser: "typescript" }),
    ],
    [new URL("src/schema.ts", root), content],
    [new URL("src/realtime-stream-schema.ts", root), realtimeContent],
    [new URL("src/http-policy.ts", root), policy],
    [new URL("src/session-stream-schema.ts", root), sessionContent],
    [new URL("src/public-models.ts", root), publicModels],
    [new URL("openapi.json", root), upstream],
  ];
  const drift = [];
  for (const [file, expected] of outputs) {
    if (check) {
      const actual = await fs.readFile(file, "utf8").catch((error) => {
        if (error.code === "ENOENT") return null;
        throw error;
      });
      if (actual !== expected) drift.push(fileURLToPath(file));
    } else await fs.writeFile(file, expected);
  }
  if (drift.length)
    throw new Error(
      `Generated files need npm run generate:\n${drift.join("\n")}`,
    );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await generate({ check: process.argv.includes("--check") });
