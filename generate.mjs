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

function unifyModels(document) {
  const schemas = document.components.schemas;
  const pairs = new Set(
    Object.keys(schemas)
      .filter(
        (name) =>
          name.endsWith("-Input") &&
          schemas[name.replace(/-Input$/, "-Output")],
      )
      .map((name) => name.slice(0, -6)),
  );
  const rewrite = (value) => {
    if (
      typeof value === "string" &&
      value.startsWith("#/components/schemas/")
    ) {
      const name = value.split("/").at(-1);
      if (pairs.has(name.replace(/-(Input|Output)$/, "")))
        return value.replace(/-(Input|Output)$/, "");
    }
    if (Array.isArray(value)) return value.map(rewrite);
    if (value && typeof value === "object")
      return Object.fromEntries(
        Object.entries(value).map(([k, v]) => [k, rewrite(v)]),
      );
    return value;
  };
  const unified = rewrite(document);
  const target = unified.components.schemas;
  for (const name of pairs) {
    const input = target[`${name}-Input`];
    const output = target[`${name}-Output`];
    if (target[name]) throw new Error(`Unified schema name collision: ${name}`);
    const both = { ...input };
    if (input.properties && output.properties) {
      both.properties = { ...input.properties, ...output.properties };
      for (const [field, rule] of Object.entries(input.properties)) {
        const other = output.properties[field];
        if (other && JSON.stringify(rule) !== JSON.stringify(other))
          both.properties[field] = { anyOf: [rule, other] };
      }
      both.required = (input.required ?? []).filter((field) =>
        output.required?.includes(field),
      );
    }
    target[name] = both;
    delete target[`${name}-Input`];
    delete target[`${name}-Output`];
  }
  return unified;
}

function schemaOptions(schemas) {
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
      return ts.factory.updateTypeLiteralNode(transformed, members);
    },
    transform(schema, options) {
      if (schema.format === "binary")
        return ts.factory.createTypeReferenceNode("Binary");
      if (schema.contentMediaType === "application/octet-stream")
        return ts.factory.createTypeReferenceNode("Blob");
      // Keep discriminators and inline request constraints closed. Widen named string vocabularies.
      const name = options.path?.match(
        /^#\/components\/schemas\/([^/]+)$/,
      )?.[1];
      if (
        name &&
        schemas[name]?.type === "string" &&
        schemas[name]?.enum &&
        schema.type === "string" &&
        schema.enum
      )
        return ts.factory.createUnionTypeNode([
          ...schema.enum.map((value) =>
            ts.factory.createLiteralTypeNode(
              ts.factory.createStringLiteral(value),
            ),
          ),
          ts.factory.createTypeReferenceNode("OpenString"),
        ]);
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
  const document = unifyModels(projectOperations(original, overlay));
  const schemas = document.components.schemas;
  const operations = overlayOperations(original, overlay).map((op) => ({
    ...op,
    operation: document.paths[op.path][op.httpMethod.toLowerCase()],
  }));
  const ast = await openapiTS(document, schemaOptions(schemas));
  const content = await prettier.format(
    'import type { OutputSchema } from "./models.js";\n' +
      astToString(ast) +
      "\nexport type Binary = Blob | ReadableStream<Uint8Array>;\nexport type OpenString = string & Record<never, never>;\n",
    { parser: "typescript" },
  );
  const aliases = Object.keys(schemas)
    .sort()
    .filter(
      (name) =>
        /^[A-Za-z_$]\w*$/.test(name) &&
        ![
          "Run",
          "Thread",
          "Submitted",
          "Resume",
          "Transport",
          "OpenString",
          "Binary",
          "OutputSchema",
          "RunOptions",
          "MessageInput",
          "WaitOptions",
          "SessionStreamFrame",
          "ClientOptions",
          "A13nError",
        ].includes(name),
    );
  aliases.push("RunOptions");
  const publicModels = await prettier.format(
    'import type { components } from "./schema.js";\n' +
      aliases
        .map(
          (name) =>
            `export type ${name} = components["schemas"][${JSON.stringify(name)}];`,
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
    },
  );
  const sessionUnion = Object.entries(session.frames)
    .map(([name, schema]) => {
      const model = schema.$ref.replace("#/$defs/", "");
      return `{ type: ${JSON.stringify(name)}; data: components["schemas"][${JSON.stringify(model)}] }`;
    })
    .join(" | ");
  const sessionContent = await prettier.format(
    astToString(sessionAst) +
      `\nexport type SessionStreamSchemas = components["schemas"];\nexport type SessionStreamFrame = ${sessionUnion};\nexport const sessionFrameFields = ${JSON.stringify(Object.fromEntries(Object.entries(session.frames).map(([name, schema]) => [name, session.$defs[schema.$ref.split("/").at(-1)].required ?? []])))} as const;\n`,
    { parser: "typescript" },
  );
  const realtime = JSON.parse(
    await fs.readFile(
      new URL("contract/realtime-stream.schema.json", root),
      "utf8",
    ),
  );
  const serverFrames = Object.values(realtime.server_frames).map((frame) => {
    if (!frame.$ref || !frame.properties) return frame;
    // JSON Schema permits sibling constraints alongside a reference.
    const base = realtime.$defs[frame.$ref.split("/").at(-1)];
    return { ...base, properties: { ...base.properties, ...frame.properties } };
  });
  const realtimeSchemas = {
    ...realtime.$defs,
    ServerFrame: { oneOf: serverFrames },
  };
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
