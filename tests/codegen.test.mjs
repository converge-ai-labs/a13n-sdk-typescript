import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { Client } from "../dist/index.js";
import { operations } from "../dist/resources/generated.js";
import { overlayOperations } from "../resources.mjs";

const read = (name) =>
  JSON.parse(
    readFileSync(new URL(`../contract/${name}.json`, import.meta.url)),
  );
const document = read("openapi");
const overlay = read("sdk-overlay");
test("generates 426 callable operations for the complete 430-entry pinned overlay", async () => {
  const verified = overlayOperations(document, overlay);
  assert.equal(verified.length, 426);
  assert.equal(verified.filter((op) => op.pagination === "cursor").length, 76);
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
  assert.equal(overlay.service_commit, read("source").commit);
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
  for (const [node, method, operation] of operations) {
    spec = operation;
    let handle = client.withRawResponse;
    for (const part of node)
      handle = part.startsWith("{") ? handle("chosen") : handle[part];
    assert.equal(typeof handle[method], "function", operation.id);
    const reply = await (operation.media
      ? handle[method](operation.media === "binary" ? new Blob([]) : {}, {
          contentType: "image/png",
        })
      : handle[method]());
    assert.equal(request.method, operation.method, operation.id);
    assert.equal(
      new URL(request.url).pathname,
      operation.path.replace(/\{[^}]+\}/g, "chosen"),
      operation.id,
    );
    assert.equal(reply.status, operation.statuses.at(-1), operation.id);
    if (operation.binary) await reply.data.close();
  }
  assert.equal(Object.getPrototypeOf(client.agents), Function.prototype);
  client.close();
});
