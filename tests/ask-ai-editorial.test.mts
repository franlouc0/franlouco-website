import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { isProductionAnalyticsEnabled } from "../lib/analytics-config.ts";
import {
  editorialPromptForProvider,
  editorialPromptSet,
  getProvider,
  PREFILL_LENGTH_LIMIT,
  promptSize,
} from "../lib/ask-ai.ts";
import { editorialArticleIds, editorialResearchFor, PILLAR_LABELS, researchContextForArticle } from "../lib/ask-ai-editorial.ts";

const root = new URL("../", import.meta.url);

function read(path: string) {
  return readFileSync(new URL(path, root), "utf8");
}

test("editorial research covers the published registry and rejects other authors", () => {
  const registry = read("lib/articles.ts");
  const ids = [...registry.matchAll(/^\s{2}"([a-z0-9-]+)":/gm)].map((match) => match[1]);
  assert.equal(ids.length, editorialArticleIds().length);
  for (const id of ids) {
    assert.ok(editorialResearchFor(id)?.researchEnabled);
    const context = researchContextForArticle({ id, title: "Registered title", author: "Francisco Lourenço" });
    assert.ok(context);
    const prompts = editorialPromptSet(context);
    assert.match(prompts.full.text, new RegExp(`https://franlou.co/articles/${id}`));
    assert.equal(prompts.full.text.includes("[ARTICLE"), false);
    assert.equal(prompts.compact.text.includes("[ARTICLE"), false);
    assert.equal(prompts.search.text.includes("?"), false);
  }
  assert.equal(researchContextForArticle({ id: ids[0], title: "Registered title", author: "Someone Else" }), null);
  assert.throws(() => editorialPromptSet({ id: "Not Valid", title: "Missing", author: "Francisco Lourenço" }));
  const future = researchContextForArticle({ id: "a-future-essay", title: "A future essay", author: "Francisco Lourenço" });
  assert.equal(future?.primaryPillar, undefined);
  assert.match(editorialPromptSet(future!).full.text, /A future essay/);
});

test("an operations article keeps its real tools and uses the search query for Google", () => {
  const source = read("lib/article-intersection.ts");
  const title = source.match(/title: "([^"]+)"/)?.[1];
  assert.ok(title);
  const context = researchContextForArticle({
    id: "the-intersection-of-marketing-and-operations-in-early-stage-startups",
    title,
    author: "Francisco Lourenço",
    description: "Demand and delivery.",
  });
  assert.ok(context);
  const prompts = editorialPromptSet(context);
  assert.match(prompts.full.text, new RegExp(title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(prompts.full.text, /Can your operations support your growth\?/);
  assert.match(prompts.full.text, /Business Operations & COO Leadership/);
  assert.match(prompts.full.text, /commercial demand and operational capacity/);
  assert.equal(prompts.full.text.includes("localStorage"), false);
  assert.match(prompts.full.text, /Promise-Delivery Gap/);
  assert.match(prompts.full.text, /proposed in the article/);
  assert.equal(prompts.full.text.includes("the article says the author developed this method"), false);
  assert.equal(prompts.full.version, "v1.1");
  const google = getProvider("google_ai_mode");
  const chatgpt = getProvider("chatgpt");
  assert.ok(google && chatgpt);
  assert.equal(editorialPromptForProvider(google, context).id, "editorial_search");
  const chat = editorialPromptForProvider(chatgpt, context);
  const fullSize = promptSize(prompts.full.text).encodedLength;
  assert.equal(chat.id, fullSize <= PREFILL_LENGTH_LIMIT ? "editorial_analysis" : "editorial_analysis_compact");
  assert.equal(chat.text.includes(title), true);
  const meta = editorialResearchFor("go-to-market-is-an-operating-system-not-a-presentation");
  assert.deepEqual(meta?.models, [{ name: "From Slides to Systems", kind: "author_developed" }]);
  assert.equal(PILLAR_LABELS.web3_blockchain, "Web3 & Blockchain");
});

test("production analytics stays off outside a Vercel production deployment", () => {
  assert.equal(isProductionAnalyticsEnabled({}), false);
  assert.equal(isProductionAnalyticsEnabled({ VERCEL_ENV: "preview" }), false);
  assert.equal(isProductionAnalyticsEnabled({ VERCEL_ENV: "production" }), true);
  const layout = read("app/layout.tsx");
  assert.match(layout, /isProductionAnalyticsEnabled\(\)/);
  assert.equal(layout.includes('src="https://www.googletagmanager.com/gtag/js?id=G-VSBRK1TQDG"'), false);
});

test("the longest checked editorial prompts stay on the full variant", () => {
  const files = readdirSync(new URL("../lib", import.meta.url))
    .filter((name) => name.startsWith("article-") && name.endsWith(".ts") && name !== "article-utils.ts")
    .map((name) => `lib/${name}`);
  const chatgpt = getProvider("chatgpt");
  const google = getProvider("google_ai_mode");
  assert.ok(chatgpt?.promptUrlBuilder && google?.promptUrlBuilder);
  const encodedLengths: number[] = [];
  const urlLengths: number[] = [];
  for (const file of files) {
    const source = read(file);
    const id = source.match(/id: "([^"]+)"/)?.[1];
    const title = source.match(/title: "([^"]+)"/)?.[1];
    const description = source.match(/description:\s*"([^"]+)"/)?.[1];
    assert.ok(id && title);
    const context = researchContextForArticle({ id, title, author: "Francisco Lourenço", description });
    assert.ok(context);
    const prompts = editorialPromptSet(context);
    const encoded = promptSize(prompts.full.text).encodedLength;
    encodedLengths.push(encoded);
    urlLengths.push(chatgpt.promptUrlBuilder!(prompts.full.text).length);
    assert.equal(encoded <= PREFILL_LENGTH_LIMIT, true);
    assert.equal(editorialPromptForProvider(chatgpt, context).id, "editorial_analysis");
    assert.equal(editorialPromptForProvider(google, context).id, "editorial_search");
  }
  const imagining = read("lib/articles.ts");
  const imaginingTitle = imagining.match(/id: "imagining-ai-powered-fundraising-nonprofits"[\s\S]*?title: "([^"]+)"/)?.[1];
  assert.ok(imaginingTitle);
  const imaginingContext = researchContextForArticle({
    id: "imagining-ai-powered-fundraising-nonprofits",
    title: imaginingTitle,
    author: "Francisco Lourenço",
  });
  assert.ok(imaginingContext);
  encodedLengths.push(promptSize(editorialPromptSet(imaginingContext).full.text).encodedLength);
  encodedLengths.sort((a, b) => a - b);
  const median = encodedLengths[Math.floor(encodedLengths.length / 2)];
  assert.equal(encodedLengths.length, 19);
  assert.ok(encodedLengths[0] < median && median < encodedLengths.at(-1)!);
  assert.ok(Math.max(...urlLengths) < 12000);
});

test("the article page does not change the executive profile placements", () => {
  const home = read("app/page.tsx");
  assert.match(home, /placement="homepage_grid_navbar"/);
  assert.equal(home.includes("article_toolbar"), false);
});
