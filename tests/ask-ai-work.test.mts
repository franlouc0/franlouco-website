import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { caseStudyPromptForProvider, caseStudyPromptSet, getProvider, isRepositoryCanonical, PREFILL_LENGTH_LIMIT, promptSize } from "../lib/ask-ai.ts";
import { isCaseStudyResearchEligible, isExcludedWorkId, researchContextForWork, workResearchIds } from "../lib/ask-ai-work.ts";
import { getAllWorkIds, getWorkById } from "../lib/work.ts";

test("every registered public case study is eligible and excluded routes are not", () => {
  const ids = getAllWorkIds();
  assert.equal(ids.length, 6);
  for (const id of ids) {
    const work = getWorkById(id);
    assert.ok(work);
    assert.equal(work.noindex, undefined);
    assert.ok(researchContextForWork(work));
  }
  assert.equal(isExcludedWorkId("building-web3-marketing-strategies"), true);
  assert.equal(isExcludedWorkId("strategic-partnerships-web3-digital-marketing"), true);
  assert.equal(isExcludedWorkId("useless-ads"), true);
  assert.equal(researchContextForWork({ id: "building-web3-marketing-strategies", title: "Placeholder" }), null);
  assert.equal(researchContextForWork({ id: "useless-ads", title: "Alias" }), null);
  assert.equal(researchContextForWork({ id: "draft-project", title: "Draft", noindex: true }), null);
  assert.equal(isCaseStudyResearchEligible("missing-study", null), false);
  assert.equal(isCaseStudyResearchEligible("Not Valid", { id: "Not Valid", title: "Bad" }), false);
  assert.equal(isRepositoryCanonical("https://example.com/work/how-we-raised-715k-ido", "case_study"), false);
  assert.equal(isRepositoryCanonical("https://franlou.co/articles/how-we-raised-715k-ido", "case_study"), false);
  assert.equal(isRepositoryCanonical("https://franlou.co/work/how-we-raised-715k-ido?utm=1", "case_study"), false);
  assert.equal(isRepositoryCanonical("https://franlou.co/work/how-we-raised-715k-ido#results", "case_study"), false);
});

test("case study prompts use the case study and keep disputed figures out of the metadata", () => {
  const polka = researchContextForWork(getWorkById("how-we-raised-715k-ido")!);
  assert.ok(polka);
  const prompts = caseStudyPromptSet(polka);
  assert.equal(prompts.full.id, "professional_case_study");
  assert.equal(prompts.full.version, "v1.0");
  assert.equal(prompts.compact.id, "professional_case_study_compact");
  assert.equal(prompts.search.id, "professional_case_study_search");
  assert.match(prompts.full.text, /How we raised \$715K in an IDO without relying on hype/);
  assert.match(prompts.full.text, /https:\/\/franlou\.co\/work\/how-we-raised-715k-ido/);
  assert.match(prompts.full.text, /Francisco Lourenço/);
  assert.match(prompts.full.text, /Go-to-Market Strategy/);
  assert.match(prompts.full.text, /Do not treat funds raised/);
  assert.match(prompts.full.text, /Investor-authored analysis/);
  assert.equal(prompts.full.text.includes("$80M"), false);
  assert.equal(prompts.full.text.includes("R-021"), false);
  assert.equal(prompts.search.text.includes("open interest"), false);
  assert.equal(prompts.full.text.includes("["), false);

  const coompass = caseStudyPromptSet(researchContextForWork(getWorkById("how-we-achieved-166-mom-ngo-growth")!)!);
  assert.match(coompass.full.text, /baseline month/);
  assert.match(coompass.full.text, /same jury event/);
  assert.equal(coompass.full.text.includes("current title is Advisor"), false);

  const future = researchContextForWork({ id: "a-future-case-study", title: "A future case study" });
  assert.ok(future);
  assert.equal(future.primaryPillar, undefined);
  const generic = caseStudyPromptSet(future);
  assert.match(generic.full.text, /A future case study/);
  assert.match(generic.full.text, /Do not invent responsibilities/);
  assert.equal(generic.full.text.includes("Case study context:"), false);

  const google = getProvider("google_ai_mode");
  const chatgpt = getProvider("chatgpt");
  assert.ok(google && chatgpt);
  assert.equal(caseStudyPromptForProvider(google, polka).id, "professional_case_study_search");
  assert.equal(caseStudyPromptForProvider(chatgpt, polka).id, "professional_case_study");
  assert.equal(caseStudyPromptForProvider(getProvider("gemini")!, polka).text, prompts.full.text);
});

test("eligible case study prompts stay within the direct handoff safeguard", () => {
  const encoded: number[] = [];
  for (const id of workResearchIds()) {
    const work = getWorkById(id);
    assert.ok(work);
    const context = researchContextForWork(work);
    assert.ok(context);
    const prompts = caseStudyPromptSet(context);
    const full = promptSize(prompts.full.text);
    const compact = promptSize(prompts.compact.text);
    assert.ok(full.encodedLength <= PREFILL_LENGTH_LIMIT);
    assert.ok(compact.encodedLength <= PREFILL_LENGTH_LIMIT);
    assert.match(prompts.compact.text, /Do not invent achievements/);
    encoded.push(full.encodedLength);
    const chatgpt = getProvider("chatgpt")?.promptUrlBuilder?.(prompts.full.text);
    assert.ok(chatgpt);
    assert.ok(chatgpt.length <= PREFILL_LENGTH_LIMIT + 80);
  }
  encoded.sort((a, b) => a - b);
  assert.equal(encoded.length, 6);
  assert.ok(encoded[0] > 0);
});

test("case study research does not change indexing exclusions or article context", () => {
  const sitemap = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  const work = readFileSync(new URL("../lib/work.ts", import.meta.url), "utf8");
  const article = readFileSync(new URL("../app/articles/[slug]/page.tsx", import.meta.url), "utf8");
  const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const analytics = readFileSync(new URL("../lib/analytics-config.ts", import.meta.url), "utf8");
  assert.match(sitemap, /work\.noindex/);
  assert.equal(work.includes("building-web3-marketing-strategies"), false);
  assert.equal(work.includes("strategic-partnerships-web3-digital-marketing"), false);
  assert.match(article, /placement="article_toolbar"/);
  assert.equal(article.includes("case_study_footer"), false);
  assert.match(layout, /isProductionAnalyticsEnabled/);
  assert.match(analytics, /G-VSBRK1TQDG/);
  assert.match(analytics, /VERCEL_ENV === "production"/);
});
