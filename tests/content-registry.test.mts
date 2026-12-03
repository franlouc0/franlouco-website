import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { SITE_URL } from "../lib/constants.ts";

const root = new URL("../", import.meta.url);
const placeholders = [
  "IDO and token launch",
  "From hype to systems",
  "When to use Web3",
  "GTM and positioning",
];

function read(path: string) {
  return readFileSync(new URL(path, root), "utf8");
}

function registryKeys(source: string) {
  const body = source.slice(source.indexOf("export const articles"));
  return [...body.matchAll(/^ {2}"([a-z0-9-]+)":/gm)].map((match) => match[1]);
}

function declaredIds(source: string) {
  return [...source.matchAll(/\bid: "([a-z0-9-]+)"/g)].map((match) => match[1]);
}

test("article registry keys match declared article ids", () => {
  const registry = read("lib/articles.ts");
  const keys = registryKeys(registry);
  assert.equal(new Set(keys).size, keys.length);
  const ids = [
    ...declaredIds(registry),
    ...readdirSync(new URL("lib", root))
      .filter((name) => name.startsWith("article-") && name.endsWith(".ts"))
      .flatMap((name) => declaredIds(read(`lib/${name}`))),
  ];
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), [...keys].sort());
});

test("the canonical site and person identifier stay stable", () => {
  assert.equal(SITE_URL, "https://franlou.co");
  const entity = read("lib/entity.ts");
  assert.match(entity, /export const PERSON_ID = `\$\{SITE_URL\}\/#person`/);
  assert.equal(`${SITE_URL}/#person`, "https://franlou.co/#person");
});

test("the featured article sidebar lists published articles and no placeholders", () => {
  const source = read("components/featured-articles-section.tsx");
  const keys = new Set(registryKeys(read("lib/articles.ts")));
  for (const title of placeholders) assert.equal(source.includes(title), false);
  const listed = [...source.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)+)"/g)].map((match) => match[1]);
  assert.ok(listed.length > 0);
  assert.equal(new Set(listed).size, listed.length);
  for (const slug of listed) assert.equal(keys.has(slug), true, `${slug} is not a published article`);
  assert.match(source, /items=\{ITEMS\}/);
});
