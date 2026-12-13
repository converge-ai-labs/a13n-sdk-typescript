import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { Client } from "../dist/index.js";
import { operations } from "../dist/resources/generated.js";

const read = (name) =>
  JSON.parse(
    readFileSync(new URL(`../contract/${name}.json`, import.meta.url)),
  );
const http = read("openapi");
const overlay = read("sdk-overlay");
const deviceHeader = http.components.securitySchemes.deviceCredential.name;
const generated = new Map(operations.map(([, , spec]) => [spec.id, spec]));
const camel = (value) =>
  value.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
const serviceUrl = "https://service.invalid";
const apiKey = "fixture-key";
const deviceCredential = "fixture-device";
const cookie = "__Host-a13n_session=fixture-session";
const login = {
  serviceUrl,
  email: "fixture@example.invalid",
  password: "fixture-password",
};
const pairingOperation = (operation) =>
  operation.security?.some((scheme) => "deviceCredential" in scheme) ?? false;

function requestOperation(client, route, definition, pairing) {
  let resource = client.withRawResponse;
  for (const part of route.node)
    resource = part.startsWith("{")
      ? resource("chosen-id")
      : resource[camel(part)];
  const media = Object.keys(definition.requestBody?.content ?? {});
  const binary = media.some((type) => type.startsWith("image/"));
  const options = {
    ...(route.idempotency_key ? { idempotencyKey: "fixture-idempotency" } : {}),
    ...(route.if_match !== "none" ? { ifMatch: '"fixture-version"' } : {}),
    ...(binary ? { contentType: media[0] } : {}),
    ...(pairing ? { deviceCredential } : {}),
  };
  return resource[camel(route.sdk_method)](
    ...(media.length ? [binary ? new Blob([]) : {}, options] : [options]),
  );
}

function success(status) {
  if ([204, 205].includes(status)) return new Response(null, { status });
  return Response.json(
    { items: [], csrf_token: "fixture-csrf" },
    {
      status,
      headers: { "Set-Cookie": `${cookie}; Secure; HttpOnly` },
    },
  );
}

test("every callable route follows the raw contract and the overlay workspace, header and retry policy", async () => {
  let status = 200;
  const requests = [];
  const fetch = async (request) => {
    requests.push(request);
    return success(status);
  };
  const session = await Client.loginSession({ ...login, fetch });
  const left = session.withOptions({ workspace: "left-workspace" });
  const right = session.withOptions({ workspace: "right-workspace" });
  const keyed = new Client({ serviceUrl, apiKey, fetch });
  const guest = Client.public(serviceUrl, { fetch });
  requests.length = 0;
  let scoped = 0;
  const deviceOps = [];
  try {
    for (const [id, route] of Object.entries(overlay.operations)) {
      const path = http.paths[route.path];
      const definition = path[route.method.toLowerCase()];
      const pairing = pairingOperation(definition);
      const spec = generated.get(id);
      assert.ok(spec, id);
      assert.equal(spec.workspace, route.workspace_scoped, id);
      assert.equal(spec.retry, route.retry, id);
      assert.deepEqual(spec.statuses, route.success_statuses, id);
      assert.equal(
        spec.deviceCredentialHeader,
        pairing ? deviceHeader : undefined,
        id,
      );
      assert.equal(
        [...(path.parameters ?? []), ...(definition.parameters ?? [])].some(
          (header) =>
            header.in === "header" && header.name === "X-Workspace-ID",
        ),
        route.workspace_scoped,
        id,
      );
      status = route.success_statuses[0];
      if (route.workspace_scoped) {
        scoped++;
        await assert.rejects(
          requestOperation(session, route, definition, false),
          /Select a workspace/,
          id,
        );
        assert.equal(requests.length, 0, id);
      }
      if (pairing) deviceOps.push(id);
      for (const [client, workspace, credential] of [
        [left, "left-workspace", "session"],
        [right, "right-workspace", "session"],
        [keyed, null, "key"],
        ...(pairing
          ? [
              [guest, null, "public"],
              [session, null, "session"],
            ]
          : []),
      ]) {
        const raw = await requestOperation(client, route, definition, pairing);
        if (raw.data?.close) await raw.data.close();
        assert.equal(requests.length, 1, id);
        const request = requests.pop();
        const authenticatedSession = !pairing && credential === "session";
        const write = !["GET", "HEAD", "OPTIONS"].includes(route.method);
        assert.equal(
          new URL(request.url).pathname,
          route.path.replace(/\{[^}]+\}/g, "chosen-id"),
          id,
        );
        assert.equal(request.method, route.method, id);
        assert.equal(
          request.headers.get("X-Workspace-ID"),
          authenticatedSession && route.workspace_scoped ? workspace : null,
          id,
        );
        assert.equal(
          request.headers.get("Authorization"),
          !pairing && credential === "key" ? `Bearer ${apiKey}` : null,
          id,
        );
        assert.equal(
          request.headers.get("Cookie"),
          authenticatedSession ? cookie : null,
          id,
        );
        assert.equal(
          request.headers.get("Origin"),
          authenticatedSession && write ? serviceUrl : null,
          id,
        );
        assert.equal(
          request.headers.get("X-CSRF-Token"),
          authenticatedSession && write ? "fixture-csrf" : null,
          id,
        );
        assert.equal(
          request.headers.get(deviceHeader),
          pairing ? `Bearer ${deviceCredential}` : null,
          id,
        );
        assert.equal(
          request.credentials,
          authenticatedSession ? "include" : "omit",
          id,
        );
        assert.equal(request.redirect, "error", id);
        assert.equal(
          request.headers.get("Idempotency-Key"),
          route.idempotency_key ? "fixture-idempotency" : null,
          id,
        );
        assert.equal(
          request.headers.get("If-Match"),
          route.if_match !== "none" ? '"fixture-version"' : null,
          id,
        );
      }
    }
    assert.equal(scoped, 371);
    assert.deepEqual(deviceOps.sort(), [
      "claim_client_pairing",
      "recognize_client_pairing",
    ]);
    for (const id of ["list_provider_types", "get_model_catalog"])
      assert.equal(overlay.operations[id].workspace_scoped, true, id);
  } finally {
    session.close();
    keyed.close();
    guest.close();
  }
});

test("a device credential is explicit, native, and limited to HTTPS or loopback", async () => {
  const fetch = async (request) => {
    assert.equal(
      request.headers.get(deviceHeader),
      `Bearer ${deviceCredential}`,
    );
    return Response.json({});
  };
  const pairing = (origin) =>
    Client.public(origin, { fetch }).environments.clients.pairings("pairing");
  await assert.rejects(
    pairing(serviceUrl).claim({}),
    /Pass a deviceCredential/,
  );
  await assert.rejects(
    pairing(serviceUrl).claim({}, { deviceCredential: "Bearer fixture" }),
    /Pass a deviceCredential/,
  );
  await assert.rejects(
    pairing("http://127.example.invalid").claim({}, { deviceCredential }),
    /require HTTPS/,
  );
  await pairing("http://127.0.0.1").claim({}, { deviceCredential });
});

test("list and search send the two independent Skill query filters", async () => {
  const requests = [];
  const client = new Client({
    serviceUrl,
    apiKey,
    fetch: async (request) => {
      requests.push(new URL(request.url));
      return Response.json({ items: [], next_cursor: null });
    },
  });
  const filters = {
    skillAvailable: "available skill",
    skillAccessed: "accessed/skill",
  };
  await client.traces.list(filters);
  await client.traces.search.list({
    ...filters,
    startedAfter: "2026-01-01T00:00:00Z",
    startedBefore: "2026-01-02T00:00:00Z",
  });
  assert.deepEqual(
    requests.map((url) => [url.pathname, Object.fromEntries(url.searchParams)]),
    [
      [
        "/api/v1/traces",
        {
          skill_available: "available skill",
          skill_accessed: "accessed/skill",
        },
      ],
      [
        "/api/v1/traces/search",
        {
          started_after: "2026-01-01T00:00:00Z",
          started_before: "2026-01-02T00:00:00Z",
          skill_available: "available skill",
          skill_accessed: "accessed/skill",
        },
      ],
    ],
  );
});
