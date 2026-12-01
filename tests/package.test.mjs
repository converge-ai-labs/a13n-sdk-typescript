import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("ESM package exports an isolated browser Realtime entrypoint and has no runtime dependencies", async () => {
  const sdk = await import("../dist/index.js");
  assert.equal(typeof sdk.Client, "function");
  assert.equal(typeof sdk.A13nError, "function");
  assert.equal(typeof sdk.createClient, "undefined");
  assert.equal(typeof sdk.Interaction, "undefined");
  const manifest = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  assert.equal(manifest.name, "@converge.ai/a13n");
  assert.deepEqual(manifest.dependencies ?? {}, {});
  assert.equal(
    manifest.exports["./realtime/browser"].import,
    "./dist/realtime/browser.js",
  );
  const browser = await import("../dist/realtime/browser.js");
  assert.equal(typeof browser.connect, "function");
  assert.equal(typeof globalThis.RTCPeerConnection, "undefined");
});

test("the published OpenAPI snapshot preserves the pinned input bytes", async () => {
  assert.deepEqual(
    await readFile(new URL("../openapi.json", import.meta.url)),
    await readFile(new URL("../contract/openapi.json", import.meta.url)),
  );
});
