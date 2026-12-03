import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  BUSINESS_CONDITIONS,
  CURRENT_FOCUSES,
  FIVE_QUESTION_TEMPLATE,
  METHODOLOGY_ENTRIES,
  METHODOLOGY_URL,
  OPERATING_DOMAINS,
  READING_BRIEF_LIMITATION,
  filterMethodologyResources,
  generateExecutiveDecisionReadingBrief,
  getDecisionFinderResult,
  getFrameworkByEditorialId,
  getMethodologyDomain,
  getOriginalEditorialMethodologyMapping,
  resourceHref,
} from "../lib/methodology.ts";

const root = new URL("../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");

const EXPECTED_DOMAIN: Record<string, "D01" | "D02" | "D03" | "D04" | "D05"> = {
  E01: "D01",
  E02: "D05",
  E03: "D02",
  E04: "D04",
  E05: "D03",
  E06: "D04",
  E07: "D02",
  E08: "D03",
  E09: "D02",
  E10: "D03",
  E11: "D01",
  E12: "D02",
  E13: "D04",
  E14: "D01",
  E15: "D05",
  E16: "D04",
};

test("five operating domains keep stable names, questions and anchors", () => {
  assert.deepEqual(OPERATING_DOMAINS.map((domain) => domain.id), ["D01", "D02", "D03", "D04", "D05"]);
  assert.equal(new Set(OPERATING_DOMAINS.map((domain) => domain.anchor)).size, 5);
  assert.equal(getMethodologyDomain("D01").question, "What problem are we actually solving?");
  assert.equal(getMethodologyDomain("D02").question, "Where and how can the business create meaningful value?");
  assert.equal(getMethodologyDomain("D03").question, "What will this decision require from the business?");
  assert.equal(getMethodologyDomain("D04").question, "What must the organisation become capable of doing?");
  assert.equal(getMethodologyDomain("D05").question, "How will the business deliver, review and maintain its commitments?");
  assert.equal(getMethodologyDomain("D01").output, "Business condition and evidence brief");
});

test("the original collection has one principal entry per editorial", () => {
  const ids = METHODOLOGY_ENTRIES.map((entry) => entry.editorialId);
  assert.deepEqual(ids, ["E01", "E11", "E14", "E03", "E07", "E09", "E12", "E05", "E08", "E10", "E04", "E06", "E13", "E16", "E02", "E15"]);
  assert.equal(new Set(METHODOLOGY_ENTRIES.map((entry) => entry.id)).size, 16);
  assert.equal(new Set(METHODOLOGY_ENTRIES.map((entry) => entry.articleSlug)).size, 16);
  for (const entry of METHODOLOGY_ENTRIES) {
    assert.equal(entry.domainId, EXPECTED_DOMAIN[entry.editorialId]);
    assert.ok(entry.name.trim());
    assert.ok(entry.question.trim());
    assert.ok(entry.definition.trim());
    assert.ok(entry.application.trim());
    assert.ok(entry.limitation.trim());
    assert.ok(entry.articleSlug.startsWith("a") || entry.articleSlug.includes("-"));
    assert.equal(getFrameworkByEditorialId(entry.editorialId)?.id, entry.id);
    assert.equal(getOriginalEditorialMethodologyMapping(entry.articleSlug)?.editorialId, entry.editorialId);
    assert.equal(["D01", "D02", "D03", "D04", "D05"].includes(entry.secondaryDomainId), true);
  }
  const counts = { D01: 0, D02: 0, D03: 0, D04: 0, D05: 0 };
  for (const entry of METHODOLOGY_ENTRIES) counts[entry.domainId] += 1;
  assert.deepEqual(counts, { D01: 3, D02: 4, D03: 3, D04: 4, D05: 2 });
});

test("the methodology is not registered as another article", () => {
  const registry = read("lib/articles.ts");
  assert.equal(registry.includes("methodology"), false);
  assert.equal(registry.includes('"E17"'), false);
});

test("library filters combine domain and text without inventing a domain", () => {
  assert.equal(filterMethodologyResources("  ", "all").length, 16);
  assert.deepEqual(filterMethodologyResources("", "D01").map((entry) => entry.editorialId), ["E01", "E11", "E14"]);
  assert.deepEqual(filterMethodologyResources("", "D02").map((entry) => entry.editorialId), ["E03", "E07", "E09", "E12"]);
  assert.deepEqual(filterMethodologyResources("", "D03").map((entry) => entry.editorialId), ["E05", "E08", "E10"]);
  assert.deepEqual(filterMethodologyResources("", "D04").map((entry) => entry.editorialId), ["E04", "E06", "E13", "E16"]);
  assert.deepEqual(filterMethodologyResources("", "D05").map((entry) => entry.editorialId), ["E02", "E15"]);
  assert.deepEqual(
    filterMethodologyResources("PARTNERSHIP", "all").map((entry) => entry.editorialId),
    filterMethodologyResources("partnership", "all").map((entry) => entry.editorialId),
  );
  assert.deepEqual(filterMethodologyResources("  founder  ", "D05").map((entry) => entry.editorialId), ["E15"]);
  assert.deepEqual(filterMethodologyResources("onboarding", "D03").map((entry) => entry.editorialId), ["E05"]);
  assert.deepEqual(filterMethodologyResources("not-a-methodology (((", "all"), []);
  assert.deepEqual(filterMethodologyResources("capacity", "D99"), []);
  assert.deepEqual(filterMethodologyResources("Lourenço", "all").length >= 0, true);
});

test("every approved challenge maps to its editorial and domain", () => {
  const cases: Array<[string, string, string]> = [
    ["E01", "D01", "We need senior marketing leadership."],
    ["E11", "D01", "I need to audit or understand a business."],
    ["E14", "D01", "Growth has stalled or marketing is underperforming."],
    ["E03", "D02", "We need a go-to-market strategy."],
    ["E07", "D02", "We want to develop community-led growth."],
    ["E09", "D02", "We have built a product but cannot reach customers."],
    ["E12", "D02", "We are evaluating a strategic partnership."],
    ["E05", "D03", "Demand is exceeding our delivery capacity."],
    ["E08", "D03", "I am deciding whether to continue a solo product."],
    ["E10", "D03", "We are considering building a new product feature."],
    ["E04", "D04", "We need someone to take responsibility for execution."],
    ["E06", "D04", "My executive responsibilities are expanding."],
    ["E13", "D04", "We want to introduce AI into our growth operations."],
    ["E16", "D04", "We need to establish or expand a growth function."],
    ["E02", "D05", "Our strategy is not being executed effectively."],
    ["E15", "D05", "Too many decisions depend on the founder."],
  ];
  for (const [id, domain, challenge] of cases) {
    const result = getDecisionFinderResult(id);
    assert.ok(result);
    assert.equal(result.domainId, domain);
    assert.equal(result.challenge, challenge);
    assert.equal(result.reason.toLowerCase().includes("you should approve"), false);
    assert.equal(result.limitation.toLowerCase().includes("approved"), false);
  }
  assert.equal(getDecisionFinderResult(""), null);
  assert.equal(getDecisionFinderResult("E17"), null);
  assert.equal(getDecisionFinderResult("E01 "), null);
});

test("optional context does not change the suggested framework", () => {
  const first = generateExecutiveDecisionReadingBrief({ challengeId: "E05" });
  const second = generateExecutiveDecisionReadingBrief({
    challengeId: "E05",
    businessCondition: "Established operating business",
    currentFocus: "Evaluate a proposed decision",
    additionalContext: "A <script>alert(1)</script> note with \"quotes\" and an accented word: decisão.",
  });
  assert.ok(first && second);
  assert.match(first, /Framework: Commercial-Operational Alignment Framework/);
  assert.match(second, /Framework: Commercial-Operational Alignment Framework/);
  assert.match(second, /Business condition: Established operating business/);
  assert.match(second, /Additional context: A <script>alert\(1\)<\/script> note/);
  assert.match(second, new RegExp(READING_BRIEF_LIMITATION.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(second, /https:\/\/franlou\.co\/articles\/the-intersection-of-marketing-and-operations-in-early-stage-startups/);
  assert.match(second, /Growth absorption calculator/);
  assert.equal(second.includes("```"), false);
});

test("a reading brief records missing context and omits unverified tools", () => {
  const brief = generateExecutiveDecisionReadingBrief({
    challengeId: "E01",
    businessCondition: "   ",
    currentFocus: "",
    additionalContext: "  \n  ",
  });
  assert.ok(brief);
  assert.match(brief, /Business condition: Not specified/);
  assert.match(brief, /Current focus: Not specified/);
  assert.match(brief, /Additional context: Not recorded/);
  assert.match(brief, /Available practical resources\n\nNot recorded/);
  assert.match(brief, new RegExp(METHODOLOGY_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.equal(generateExecutiveDecisionReadingBrief({ challengeId: "nope" }), null);
  assert.deepEqual(BUSINESS_CONDITIONS[0], "Not specified");
  assert.deepEqual(CURRENT_FOCUSES[0], "Not specified");
});

test("links are created only when a verified anchor exists", () => {
  const entry = getFrameworkByEditorialId("E10");
  assert.ok(entry);
  assert.equal(entry.interactiveResources.length, 0);
  assert.equal(resourceHref({ name: "Missing tool" }), null);
  assert.equal(resourceHref(entry.complementary), "/articles/the-hidden-cost-of-building-features-nobody-needs#the-feature-investment-matrix");
});

test("the five-question template stays a discussion record", () => {
  assert.match(FIVE_QUESTION_TEMPLATE, /What do we know about the business problem/);
  assert.match(FIVE_QUESTION_TEMPLATE, /What value could the decision create/);
  assert.match(FIVE_QUESTION_TEMPLATE, /What resources, costs, dependencies and obligations/);
  assert.match(FIVE_QUESTION_TEMPLATE, /What must the organisation be capable of doing/);
  assert.match(FIVE_QUESTION_TEMPLATE, /Who will own the commitment/);
  assert.match(FIVE_QUESTION_TEMPLATE, /https:\/\/franlou\.co\/methodology/);
  assert.match(FIVE_QUESTION_TEMPLATE, /does not independently validate the decision/);
  assert.equal(FIVE_QUESTION_TEMPLATE.includes("Approved:"), false);
  assert.equal(FIVE_QUESTION_TEMPLATE.includes("Decision: Yes"), false);
});

test("page, sitemap and article references use the methodology route", () => {
  assert.match(read("lib/constants.ts"), /export const SITE_URL = "https:\/\/franlou\.co"/);
  assert.equal(METHODOLOGY_URL, "https://franlou.co/methodology");
  const page = read("app/methodology/page.tsx");
  const content = read("components/methodology-content.tsx");
  const sitemap = read("app/sitemap.ts");
  const article = read("app/articles/[slug]/page.tsx");
  const home = read("app/page.tsx");
  assert.match(page, /canonical: `\$\{SITE_URL\}\/methodology`/);
  assert.match(content, /id="understand-the-business"/);
  assert.match(content, /id="determine-the-opportunity"/);
  assert.match(content, /id="evaluate-the-commitment"/);
  assert.match(content, /id="develop-operating-capability"/);
  assert.match(content, /id="execution-and-accountability"/);
  assert.match(content, /id="decision-finder"/);
  assert.match(content, /id="framework-library"/);
  assert.match(sitemap, /\/methodology/);
  assert.match(article, /MethodologyArticleReference/);
  assert.match(home, /label="Methodology"[\s\S]*href="\/methodology"/);
  assert.equal(content.includes("I am not a founder of Coompass"), false);
  assert.equal(content.includes("$80"), false);
});
