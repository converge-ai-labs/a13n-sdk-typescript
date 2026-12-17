import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { Client } from "../dist/index.js";
import { operations } from "../dist/resources/generated.js";
import { overlayOperations } from "../resources.mjs";

const read = (name) =>
  JSON.parse(
    readFileSync(new URL(`../contract/${name}.json`, import.meta.url)),
  );
const document = read("openapi");
const overlay = read("sdk-overlay");
test("generates 464 callable operations for the complete 468-entry pinned overlay", async () => {
  const verified = overlayOperations(document, overlay);
  assert.equal(verified.length, 464);
  assert.equal(verified.filter((op) => op.pagination === "cursor").length, 82);
  assert.deepEqual(overlay.schema_merges, {});
  assert.equal(operations.length, verified.length);
  const one = structuredClone(overlay);
  delete one.operations.get_run;
  assert.throws(
    () => overlayOperations(document, one),
    /Wrong overlay coverage/,
  );
  const collision = structuredClone(overlay);
  collision.operations.create_asset.sdk_method = "list";
  assert.throws(
    () => overlayOperations(document, collision),
    /Duplicate SDK operation/,
  );
  const reserved = structuredClone(overlay);
  reserved.operations.create_asset.sdk_method = "call";
  assert.throws(
    () => overlayOperations(document, reserved),
    /Function member collision/,
  );
  const wrongRetry = structuredClone(overlay);
  wrongRetry.operations.session_stream.retry = "safe_read";
  assert.throws(
    () => overlayOperations(document, wrongRetry),
    /session_stream/,
  );
  const wrongPagination = structuredClone(overlay);
  wrongPagination.operations.list_cloudflare_deployments.pagination = "none";
  assert.throws(
    () => overlayOperations(document, wrongPagination),
    /list_cloudflare_deployments/,
  );
  assert.equal(Object.keys(overlay.excluded).length, 4);
  assert.equal(
    Object.keys(
      JSON.parse(
        readFileSync(
          new URL("../contract/session-stream.schema.json", import.meta.url),
        ),
      ).frames,
    ).length,
    8,
  );

  let request;
  let spec;
  const client = Client.public("https://service.invalid", {
    fetch: async (input) => {
      request = input;
      const status = spec.statuses.at(-1);
      return status === 204 || input.method === "HEAD"
        ? new Response(null, { status })
        : spec.binary
          ? new Response("content", { status })
          : Response.json({}, { status });
    },
  });
  for (const [index, [node, method, operation]] of operations.entries()) {
    const expected = verified[index];
    assert.equal(operation.id, expected.id);
    assert.deepEqual(node, expected.node, operation.id);
    assert.equal(method, expected.method, operation.id);
    assert.equal(operation.retry, expected.retry, operation.id);
    assert.deepEqual(
      operation.statuses,
      expected.success_statuses,
      operation.id,
    );
    spec = operation;
    let handle = client.withRawResponse;
    const choose = (parameter) => `${parameter.slice(1, -1)}/chosen`;
    for (const part of expected.node)
      handle = part.startsWith("{") ? handle(choose(part)) : handle[part];
    assert.equal(typeof handle[method], "function", operation.id);
    const reply = await (operation.media
      ? handle[method](operation.media === "binary" ? new Blob([]) : {}, {
          contentType: "image/png",
          ...(expected.deviceCredentialHeader && {
            deviceCredential: "fixture-device",
          }),
        })
      : handle[method]());
    assert.equal(request.method, expected.httpMethod, operation.id);
    assert.equal(
      new URL(request.url).pathname,
      expected.path.replace(/\{[^}]+\}/g, (part) =>
        encodeURIComponent(choose(part)),
      ),
      operation.id,
    );
    assert.equal(reply.status, operation.statuses.at(-1), operation.id);
    if (operation.binary) await reply.data.close();
  }
  assert.equal(Object.getPrototypeOf(client.agents), Function.prototype);
  client.close();
});

test("all 37 PATCH request bodies preserve schema optionality and nullability", () => {
  const schemaFile = fileURLToPath(
    new URL("../dist/schema.d.ts", import.meta.url),
  );
  const modelsFile = fileURLToPath(
    new URL("../dist/public-models.d.ts", import.meta.url),
  );
  const program = ts.createProgram([schemaFile, modelsFile], { strict: true });
  const checker = program.getTypeChecker();
  const exports = (file) =>
    checker.getExportsOfModule(
      checker.getSymbolAtLocation(program.getSourceFile(file)),
    );
  const operations = checker.getDeclaredTypeOfSymbol(
    exports(schemaFile).find(({ name }) => name === "operations"),
  );
  const models = new Map(
    exports(modelsFile).map((model) => [
      model.name,
      checker.getDeclaredTypeOfSymbol(model),
    ]),
  );
  const property = (type, key) => {
    const result = checker.getPropertyOfType(type, key);
    assert.ok(result, `Missing TypeScript property ${key}`);
    return result;
  };
  const typeOf = (symbol) =>
    checker.getTypeOfSymbolAtLocation(symbol, symbol.valueDeclaration);
  const counts = {
    schemas: 0,
    nullable: 0,
    optionalNonNullable: 0,
    requiredNonNullable: 0,
  };
  for (const { patch } of Object.values(document.paths)) {
    if (!patch) continue;
    counts.schemas++;
    const ref = patch.requestBody.content["application/json"].schema.$ref
      .split("/")
      .at(-1);
    const input = document.components.schemas[ref];
    const operation = typeOf(property(operations, patch.operationId));
    const requestBody = checker.getNonNullableType(
      typeOf(property(operation, "requestBody")),
    );
    const body = typeOf(
      property(typeOf(property(requestBody, "content")), "application/json"),
    );
    const model = models.get(ref);
    assert.ok(model, `Missing public model ${ref}`);
    for (const [field, spec] of Object.entries(input.properties)) {
      const optional = !input.required?.includes(field);
      const nullable =
        spec.type === "null" ||
        spec.anyOf?.some(({ type }) => type === "null") === true;
      counts[
        nullable
          ? "nullable"
          : optional
            ? "optionalNonNullable"
            : "requiredNonNullable"
      ]++;
      for (const type of [body, model]) {
        const label = `${patch.operationId} (${ref}.${field})`;
        const symbol = property(type, field);
        assert.equal(
          (symbol.flags & ts.SymbolFlags.Optional) !== 0,
          optional,
          label,
        );
        assert.equal(
          checker.isTypeAssignableTo(checker.getNullType(), typeOf(symbol)),
          nullable,
          label,
        );
      }
    }
  }
  assert.deepEqual(counts, {
    schemas: 37,
    nullable: 32,
    optionalNonNullable: 105,
    requiredNonNullable: 5,
  });
});
