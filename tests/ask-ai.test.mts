import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  EXECUTIVE_PROFILE,
  EXECUTIVE_PROFILE_COMPACT,
  PROFESSIONAL_PILLARS,
  buildArticleResearchPrompt,
  buildCaseStudyResearchPrompt,
  getEnabledProviders,
  getProvider,
  isRepositoryCanonical,
  placements,
  PREFILL_LENGTH_LIMIT,
  promptForHandoff,
  promptSize,
  providers,
} from "../lib/ask-ai.ts";

const root = new URL("../", import.meta.url);

function read(path: string) {
  return readFileSync(new URL(path, root), "utf8");
}

test("enabled providers are unique, ordered and use HTTPS", () => {
  const ids = providers.map((provider) => provider.id);
  assert.equal(new Set(ids).size, ids.length);
  const enabled = getEnabledProviders();
  assert.deepEqual(
    enabled.map((provider) => provider.id),
    ["chatgpt", "gemini", "claude", "grok", "perplexity", "copilot", "mistral", "deepseek", "google_ai_mode"],
  );
  assert.equal(enabled.at(-1)?.category, "ai_search");
  for (const provider of providers) {
    assert.equal(new URL(provider.officialUrl).protocol, "https:");
    assert.ok(["url_prefill", "url_submit", "clipboard", "manual_copy"].includes(provider.handoffMethod));
  }
});

test("clipboard handoff does not put the prompt in the destination URL", () => {
  for (const provider of getEnabledProviders().filter((item) => item.handoffMethod === "clipboard")) {
    assert.equal(provider.handoffMethod, "clipboard");
    const url = new URL(provider.officialUrl);
    assert.equal(url.searchParams.has("q"), false);
    assert.equal(url.searchParams.has("prompt"), false);
  }
});

test("candidate prefill URLs encode the prompt once and keep existing parameters", () => {
  const prompt = "Würth & Lourenço\nline";
  const chatgpt = getProvider("chatgpt")?.promptUrlBuilder?.(prompt);
  assert.ok(chatgpt);
  const parsed = new URL(chatgpt);
  assert.equal(parsed.origin, "https://chatgpt.com");
  assert.equal(parsed.searchParams.get("q"), prompt);
  assert.equal(chatgpt.includes("%25"), false);
  assert.match(chatgpt, /Louren%C3%A7o/);
  assert.match(chatgpt, /%26/);
  assert.match(chatgpt, /%0A/);

  const googlePrompt = promptForHandoff("url_prefill", "google_ai_mode");
  assert.equal(googlePrompt.id, "executive_profile_search");
  assert.equal(googlePrompt.text.includes("I'm researching"), false);
  const google = getProvider("google_ai_mode");
  assert.equal(google?.handoffMethod, "url_submit");
  assert.equal(google?.submitsOnOpen, true);
  const googleUrl = google?.promptUrlBuilder?.(googlePrompt.text);
  assert.ok(googleUrl);
  assert.equal(new URL(googleUrl).searchParams.get("q"), googlePrompt.text);
  const search = getProvider("google_ai_mode")?.promptUrlBuilder?.("hello");
  assert.ok(search);
  const searchUrl = new URL(search);
  assert.equal(searchUrl.searchParams.get("udm"), "50");
  assert.equal(searchUrl.searchParams.get("q"), "hello");
});

test("the master prompt is versioned and the compact prompt is a separate text", () => {
  assert.equal(EXECUTIVE_PROFILE.id, "executive_profile");
  assert.equal(EXECUTIVE_PROFILE.version, "v1.1");
  assert.equal(EXECUTIVE_PROFILE_COMPACT.id, "executive_profile_compact");
  assert.equal(EXECUTIVE_PROFILE_COMPACT.version, "v1.0");
  assert.equal(PROFESSIONAL_PILLARS.length, 6);
  for (const pillar of PROFESSIONAL_PILLARS) assert.match(EXECUTIVE_PROFILE.text, new RegExp(pillar.replace(/[.]/g, "\\.")));
  assert.match(EXECUTIVE_PROFILE.text, /https:\/\/franlou\.co\//);
  assert.match(EXECUTIVE_PROFILE.text, /https:\/\/franlou\.co\/about/);
  assert.match(EXECUTIVE_PROFILE.text, /https:\/\/franlou\.co\/media/);
  assert.match(EXECUTIVE_PROFILE.text, /Würth Portugal/);
  const prefill = promptForHandoff("url_prefill", "chatgpt");
  assert.ok(encodeURIComponent(EXECUTIVE_PROFILE.text).length < PREFILL_LENGTH_LIMIT);
  assert.equal(prefill.id, "executive_profile");
  assert.equal(prefill.text, EXECUTIVE_PROFILE.text);
  const size = promptSize(EXECUTIVE_PROFILE.text);
  assert.equal(size.encodedLength, encodeURIComponent(EXECUTIVE_PROFILE.text).length);
  assert.ok(size.utf8Bytes >= size.characters);
  assert.equal(getProvider("chatgpt")?.handoffMethod, "url_prefill");
  assert.equal(getProvider("chatgpt")?.requiresConfirmation, false);
  assert.equal(getProvider("claude")?.handoffMethod, "clipboard");
  assert.equal(getProvider("perplexity")?.handoffMethod, "url_submit");
  assert.equal(getProvider("perplexity")?.submitsOnOpen, true);
  assert.equal(getProvider("perplexity")?.requiresConfirmation, false);
  assert.equal(promptForHandoff("url_submit", "perplexity").id, "executive_profile");
  assert.equal(getProvider("google_ai_mode")?.handoffMethod, "url_submit");
  assert.equal(getProvider("google_ai_mode")?.requiresConfirmation, false);
  assert.equal(getProvider("mistral")?.handoffMethod, "url_prefill");
  const mistral = getProvider("mistral")?.promptUrlBuilder?.(EXECUTIVE_PROFILE.text);
  assert.equal(new URL(mistral ?? "https://example.invalid").searchParams.get("q"), EXECUTIVE_PROFILE.text);
  assert.equal(getProvider("gemini")?.handoffMethod, "clipboard");
  assert.equal(getProvider("grok")?.handoffMethod, "clipboard");
  assert.equal(getProvider("copilot")?.handoffMethod, "clipboard");
  assert.equal(getProvider("deepseek")?.handoffMethod, "clipboard");
  assert.equal(promptForHandoff("clipboard", "chatgpt").text, EXECUTIVE_PROFILE.text);
  assert.equal(EXECUTIVE_PROFILE.text.includes(EXECUTIVE_PROFILE_COMPACT.text), false);
});

test("contextual prompts use published registry entries and reject other sources", () => {
  const articles = read("lib/articles.ts");
  const work = read("lib/work.ts");
  const articleId = "product-led-growth-for-web3-teams";
  const studyId = "how-we-raised-715k-ido";
  assert.match(articles, new RegExp(`"${articleId}":`));
  assert.match(work, new RegExp(`id: "${studyId}"`));
  const published = (id: string) => id === articleId || id === studyId;
  const article = buildArticleResearchPrompt(
    { id: articleId, title: "Product-led growth for Web3 teams" },
    published,
  );
  assert.match(article.text, /Product-led growth for Web3 teams/);
  assert.match(article.text, /https:\/\/franlou\.co\/articles\/product-led-growth-for-web3-teams/);
  assert.equal(article.text.includes("?"), false);
  const study = buildCaseStudyResearchPrompt(
    { id: studyId, title: "How we raised $715K in an IDO without relying on hype" },
    published,
  );
  assert.match(study.text, /How we raised \$715K in an IDO without relying on hype/);
  assert.match(study.text, /https:\/\/franlou\.co\/work\/how-we-raised-715k-ido/);
  assert.equal(isRepositoryCanonical("https://example.com/articles/product-led-growth-for-web3-teams", "article"), false);
  assert.equal(
    isRepositoryCanonical("https://franlou.co/articles/product-led-growth-for-web3-teams?utm=1", "article"),
    false,
  );
  assert.equal(isRepositoryCanonical("https://franlou.co/articles/product-led-growth-for-web3-teams", "article"), true);
  assert.throws(() =>
    buildArticleResearchPrompt({ id: "https://example.com/articles/not-published", title: "Outside" }, published),
  );
  assert.throws(() => buildCaseStudyResearchPrompt({ id: "not-a-case-study", title: "Missing" }, () => false));
});

test("active placements are the homepage grid, about and media", () => {
  assert.equal(placements.homepage_grid_navbar.active, true);
  assert.equal(placements.homepage_grid_navbar.id, "homepage_grid_navbar");
  assert.equal(placements.about.active, true);
  assert.equal(placements.media.active, true);
  assert.equal(placements.article.active, false);
  assert.equal(placements.article_toolbar.active, true);
  assert.equal(placements.article_footer.active, true);
  assert.equal(placements.case_study.active, false);
  assert.equal(placements.case_study_toolbar.active, true);
  assert.equal(placements.case_study_footer.active, true);
  assert.equal("sidebar" in placements, false);
  const home = read("app/page.tsx");
  const about = read("app/about/page.tsx");
  const media = read("components/media-kit-content.tsx");
  const sidebar = read("components/site-sidebar.tsx");
  assert.match(home, /AskAi placement="homepage_grid_navbar"/);
  assert.match(about, /AskAi placement="about"/);
  assert.match(media, /AskAi placement="media"/);
  assert.equal(sidebar.includes("AskAi"), false);
  assert.equal(sidebar.includes("Ask AI"), false);
  const articlePage = read("app/articles/[slug]/page.tsx");
  assert.match(articlePage, /placement="article_toolbar"/);
  assert.match(articlePage, /placement="article_footer"/);
  assert.equal(articlePage.includes("case_study_toolbar"), false);
  const workPage = read("app/work/[slug]/page.tsx");
  assert.match(workPage, /placement="case_study_toolbar"/);
  assert.match(workPage, /placement="case_study_footer"/);
  assert.equal(home.includes("case_study_toolbar"), false);
});
