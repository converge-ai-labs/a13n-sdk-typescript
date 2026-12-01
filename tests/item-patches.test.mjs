import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { applyItemPatch, UnexpectedResponseError } from "../dist/index.js";

const cases = JSON.parse(
  readFileSync(
    new URL("./fixtures/item-patches.json", import.meta.url),
    "utf8",
  ),
);

for (const { full_content, steps, items: expected } of cases) {
  test(`applies all ${steps.length} upstream ItemPatch vectors (full_content=${full_content})`, () => {
    const items = new Map();
    for (const { patch } of steps) {
      const before = structuredClone(items);
      const wire = structuredClone(patch);
      const changed = applyItemPatch(items, patch);
      assert.deepEqual(items, before);
      assert.deepEqual(patch, wire);
      assert.equal(new Set(changed.map(({ id }) => id)).size, changed.length);
      for (const item of changed) items.set(item.id, item);
    }
    assert.deepEqual([...items.values()], expected);
  });
}

test("patches use an exact base, preserve references on append, and retire them on set or unset", () => {
  const ref = {
    id: "ref",
    media_type: "text/plain",
    preview: "snippet",
    size_bytes: 24,
  };
  const item = {
    id: "a",
    kind: "text_message",
    state: "in_progress",
    content: { text: "snippet", nested: { part: "x" }, stale: 9 },
    content_refs: { text: ref, stale: ref },
  };
  const base = new Map([[item.id, item]]);
  const [updated] = applyItemPatch(base, {
    changes: [
      {
        op: "update",
        id: item.id,
        append: [
          { path: ["text"], text: " suffix" },
          { path: ["nested", "part"], text: "y" },
        ],
      },
      {
        op: "update",
        id: item.id,
        fields: { state: "waiting" },
        unset: ["stale"],
      },
    ],
  });
  assert.deepEqual(updated.content, {
    text: "snippet",
    nested: { part: "xy" },
  });
  assert.deepEqual(updated.content_refs, { text: ref });
  const [replaced] = applyItemPatch(new Map([[updated.id, updated]]), {
    changes: [
      {
        op: "update",
        id: item.id,
        set: { text: "full value" },
        append: [{ path: ["text"], text: "!" }],
      },
    ],
  });
  assert.equal(replaced.content.text, "full value!");
  assert.equal("content_refs" in replaced, false);
  assert.deepEqual(base.get(item.id), item);
  assert.deepEqual(applyItemPatch(base, null), []);
  assert.throws(
    () => applyItemPatch(base, { changes: [{ op: "update", id: "missing" }] }),
    UnexpectedResponseError,
  );
  assert.throws(
    () =>
      applyItemPatch(base, {
        changes: [
          {
            op: "update",
            id: item.id,
            append: [{ path: ["missing"], text: "x" }],
          },
        ],
      }),
    UnexpectedResponseError,
  );
});
