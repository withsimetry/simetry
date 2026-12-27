import assert from "node:assert/strict";
import en from "../src/lib/en.json" with { type: "json" };
import id from "../src/lib/id.json" with { type: "json" };
import ms from "../src/lib/ms.json" with { type: "json" };

function structure(dict: object): object {
  return Object.fromEntries(
    Object.entries(dict).map(([key, value]) => [
      key,
      typeof value === "object"
        ? structure(value)
        : value.trim()
          ? (value.match(/\{\w+\}/g)?.sort() ?? [])
          : null,
    ]),
  );
}
for (const locale of [id, ms])
  assert.deepEqual(structure(en), structure(locale));
console.log("Web translations and placeholders match in all three languages.");
