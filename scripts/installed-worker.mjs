import assert from "node:assert/strict";
import { isMainThread, Worker } from "node:worker_threads";

if (isMainThread) {
  const worker = new Worker(new URL(import.meta.url));
  await new Promise((resolve, reject) => {
    worker.once("error", reject);
    worker.once("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Installed Worker exited with code ${code}.`));
    });
  });
} else {
  // Load the installed entrypoints after removing Node's process global.
  Reflect.deleteProperty(globalThis, "process");
  globalThis.WorkerGlobalScope = class WorkerGlobalScope {};
  assert.equal("process" in globalThis, false);
  const { Client } = await import("@converge.ai/a13n");
  const { connect } = await import("@converge.ai/a13n/realtime/browser");
  assert.equal(typeof connect, "function");
  assert.throws(
    () =>
      new Client({
        serviceUrl: "https://service.invalid",
        apiKey: "test-key",
      }),
    /disabled in browsers/,
  );
  let calls = 0;
  const session = await Client.loginSession({
    serviceUrl: "https://service.invalid",
    email: "test@example.invalid",
    password: "test-password",
    fetch: async (request) => {
      calls++;
      assert.equal(request.credentials, "include");
      assert.equal(request.headers.has("Cookie"), false);
      if (request.method === "POST") {
        assert.equal(request.headers.has("X-Workspace-ID"), false);
        return Response.json({ csrf_token: "test-csrf" });
      }
      assert.equal(request.headers.get("X-Workspace-ID"), "workspace");
      return Response.json({ items: [] }, { headers: { ETag: '"workspace"' } });
    },
  });
  const scoped = session.withOptions({ workspace: "workspace" });
  assert.equal(
    (await scoped.withRawResponse.providers.types("model").list()).etag,
    '"workspace"',
  );
  await assert.rejects(
    scoped.environments.clients
      .pairings("pair")
      .claim({}, { deviceCredential: "test-device" }),
    /only in native runtimes/,
  );
  assert.equal(calls, 2);
  session.close();
  console.log("Installed SDK passed the no-process Worker smoke.");
}
