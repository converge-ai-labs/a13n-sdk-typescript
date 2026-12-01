import assert from "node:assert/strict";
import test from "node:test";
import { Client, PagePromise, UnexpectedResponseError } from "../dist/index.js";

const ROOT = "https://service.invalid";
const clientWith = (fetch) => Client.public(ROOT, { fetch, maxRetries: 0 });

test("await resolves one page; iteration follows empty cursored pages and guards repeats", async () => {
  const seen = [];
  const client = clientWith(async (request) => {
    const query = new URL(request.url).searchParams;
    seen.push(query.toString());
    if (query.get("cursor") === "one")
      return Response.json({
        items: [{ id: "schedule", version: 2 }],
        next_cursor: "loop",
      });
    if (query.get("cursor") === "loop")
      return Response.json({ items: [], next_cursor: "loop" });
    return Response.json({ items: [], next_cursor: "one" });
  });
  const page = client.schedules.list({ limit: 1 });
  assert.ok(page instanceof PagePromise);
  assert.deepEqual(await page, { items: [], next_cursor: "one" });
  const rows = [];
  await assert.rejects(async () => {
    for await (const row of page) rows.push(row.etag);
  }, UnexpectedResponseError);
  assert.deepEqual(rows, ['"schedule:2"']);
  assert.deepEqual(seen, [
    "limit=1",
    "limit=1&cursor=one",
    "limit=1&cursor=loop",
  ]);
});

test("ordinal Items and Model Catalog hybrid choose native representations", async () => {
  const client = clientWith(async (request) => {
    const url = new URL(request.url);
    if (url.pathname.endsWith("/items")) {
      assert.equal(url.searchParams.get("before"), "9");
      assert.equal(url.searchParams.get("limit"), "2");
      assert.equal(url.searchParams.has("cursor"), false);
      return Response.json({ items: [{ ordinal: 7 }, { ordinal: 8 }] });
    }
    if (url.searchParams.has("section"))
      return Response.json({ representation: "text_read" });
    if (!url.searchParams.size)
      return Response.json({ items: [], status: "ready" });
    if (!url.searchParams.has("cursor"))
      return Response.json({ items: [], status: "ready", next_cursor: "next" });
    return Response.json({
      items: [{ name: "Found" }],
      status: "ready",
      next_cursor: null,
    });
  });
  const window = client.runs("r").items.get({ before: 9, limit: 2 });
  assert.equal(window instanceof PagePromise, false);
  assert.deepEqual((await window).items, [{ ordinal: 7 }, { ordinal: 8 }]);
  assert.equal(client.models.catalog.list() instanceof PagePromise, false);
  const page = client.models.catalog.list({
    view: "compact",
    capability: "audio",
  });
  assert.ok(page instanceof PagePromise);
  assert.deepEqual(await Array.fromAsync(page), [{ name: "Found" }]);
  assert.equal(
    (
      await client.models.catalog.list({
        section: "pricing",
        provider: "provider",
        model: "model",
      })
    ).representation,
    "text_read",
  );
});

test("ETag projections are read-only, cover key/file/parent exceptions, and leave JSON unchanged", async () => {
  const client = clientWith(async (request) => {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith("/api/v1/models/"))
      return Response.json({ key: "model-key", version: 4 });
    if (pathname.includes("/files/")) {
      assert.ok(pathname.endsWith("notes%2Fa.md"));
      return Response.json({ id: "file-id", path: "notes/a.md", version: 5 });
    }
    if (pathname.includes("/app-plugins"))
      return Response.json({ id: "org", version: 9, items: [] });
    if (request.method === "PATCH") {
      assert.equal(request.headers.get("If-Match"), '"thread:2"');
      assert.deepEqual(await request.json(), { access: null });
      return Response.json(
        { name: "mount" },
        { headers: { ETag: '"thread:3"' } },
      );
    }
    return Response.json({
      id: "thread",
      version: 2,
      metadata: { id: "not-a-resource", version: 3 },
    });
  });
  const model = await client.models("model-key").get();
  assert.equal(model.etag, '"model-key:4"');
  assert.throws(() => {
    model.etag = "other";
  }, TypeError);
  const file = await client.memories("m").files("notes/a.md").read();
  assert.equal(file.etag, '"file-id:5"');
  assert.deepEqual(JSON.parse(JSON.stringify(file)), {
    id: "file-id",
    path: "notes/a.md",
    version: 5,
  });
  const organization = await client.organizations("org").appPlugins.list();
  assert.equal(organization.etag, '"org:9"');
  const thread = await client.threads("thread").get();
  assert.equal(thread.metadata.etag, undefined);
  const mount = await client.withRawResponse
    .threads("thread")
    .memories("mount")
    .update({ access: null, recall: undefined }, { ifMatch: thread.etag });
  assert.equal(mount.data.etag, undefined);
  assert.equal(mount.headers.get("ETag"), '"thread:3"');
  assert.throws(() => client.memories("m").files(".."), /dot segment/);
});

test("binary downloads close their owned stream and expose HTTP metadata separately", async () => {
  let cancel = 0;
  const client = clientWith(
    async () =>
      new Response(
        new ReadableStream({
          cancel() {
            cancel++;
          },
        }),
        {
          headers: { "Content-Type": "image/png", "X-Request-ID": "download" },
        },
      ),
  );
  const body = await client.withRawResponse.assets("asset").content.get();
  assert.equal(body.requestId, "download");
  assert.equal(body.status, 200);
  await body.data.close();
  await body.data.close();
  assert.equal(cancel, 1);
});
