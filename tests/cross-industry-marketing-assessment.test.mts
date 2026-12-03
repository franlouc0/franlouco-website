import assert from "node:assert/strict";
import test from "node:test";
import {
  DIMENSIONS,
  PARTICIPATION_EXAMPLE,
  assessmentCounts,
  assessmentCoverage,
  emptyAssessmentInput,
  generateCrossIndustryApplicationBrief,
  getCrossIndustryAssessmentWarnings,
  type AssessmentInput,
  type DimensionId,
  type DimensionStatus,
} from "../lib/cross-industry-marketing-assessment.ts";

function withStatus(id: DimensionId, status: DimensionStatus, extra: Partial<AssessmentInput> = {}): AssessmentInput {
  const input = emptyAssessmentInput();
  input.statuses = { ...input.statuses, [id]: status };
  return { ...input, ...extra, statuses: { ...input.statuses, ...extra.statuses } };
}

test("the assessment starts unassessed with no decision", () => {
  const input = emptyAssessmentInput();
  assert.equal(DIMENSIONS.length, 7);
  assert.equal(assessmentCoverage(input.statuses), 0);
  assert.equal(input.decision, "undecided");
  assert.deepEqual(getCrossIndustryAssessmentWarnings(input), []);
});

test("reviewing one dimension raises coverage to one", () => {
  const input = withStatus("behaviour", "supported");
  assert.equal(assessmentCoverage(input.statuses), 1);
});

test("returning a dimension to not assessed lowers coverage and keeps notes", () => {
  const input = withStatus("behaviour", "unassessed", { notes: { ...emptyAssessmentInput().notes, behaviour: "kept" } });
  assert.equal(assessmentCoverage(input.statuses), 0);
  assert.equal(input.notes.behaviour, "kept");
});

test("summary categories always total seven", () => {
  const input = withStatus("behaviour", "supported");
  input.statuses.value = "partial";
  input.statuses.compatibility = "unresolved";
  const counts = assessmentCounts(input.statuses);
  assert.equal(counts.supported + counts.partial + counts.unresolved + counts.unassessed, 7);
});

test("a limited experiment can remain selected while evidence is unresolved", () => {
  const input = withStatus("evidence", "unresolved", {
    decision: "experiment",
    behaviour: "Share a template",
    participantValue: "Better implementation notes",
    learning: "Whether customers use the template",
    owner: "Marketing lead",
  });
  assert.equal(input.decision, "experiment");
  assert.equal(getCrossIndustryAssessmentWarnings(input).some((item) => item.includes("resource boundaries")), true);
});

test("expansion with unresolved participant value keeps the decision and warns", () => {
  const input = withStatus("value", "unresolved", {
    decision: "expand",
    behaviour: "Contribute a template",
    participantValue: "",
    owner: "Owner",
    resources: "Two hours a week",
    evidence: "Three useful templates",
    statuses: { ...emptyAssessmentInput().statuses, value: "unresolved", compatibility: "supported", evidence: "supported" },
  });
  assert.equal(input.decision, "expand");
  assert.equal(getCrossIndustryAssessmentWarnings(input).some((item) => item.includes("useful to its intended participants")), true);
});

test("a financial incentive with an unresolved dependency adds a reminder", () => {
  const input = withStatus("incentive", "unresolved", {
    decision: "experiment",
    incentive: "financial",
    behaviour: "Refer a peer",
    participantValue: "Recognition",
    learning: "Whether referrals continue",
    owner: "Owner",
  });
  assert.equal(getCrossIndustryAssessmentWarnings(input).some((item) => item.includes("independently of the incentive")), true);
});

test("no external incentive does not invent a financial warning", () => {
  const input = withStatus("incentive", "unresolved", {
    decision: "experiment",
    incentive: "none",
    behaviour: "Answer a peer question",
    participantValue: "Faster implementation",
    learning: "Whether peers return",
    owner: "Owner",
  });
  const warnings = getCrossIndustryAssessmentWarnings(input);
  assert.equal(warnings.some((item) => item.includes("independently of the incentive")), false);
  assert.equal(warnings.some((item) => item.includes("high participant value")), false);
});

test("a limited experiment without a learning objective is reminded", () => {
  const input = withStatus("behaviour", "supported", {
    decision: "experiment",
    behaviour: "Host one workshop",
    participantValue: "Shared practice",
    owner: "Owner",
    learning: "",
  });
  assert.equal(getCrossIndustryAssessmentWarnings(input).some((item) => item.includes("experiment is intended to establish")), true);
});

test("an operating decision without an owner is warned", () => {
  const input = withStatus("behaviour", "supported", {
    decision: "maintain",
    behaviour: "Keep the monthly discussion",
    participantValue: "Continuing peer help",
    owner: "",
  });
  assert.equal(getCrossIndustryAssessmentWarnings(input).some((item) => item.includes("who will coordinate")), true);
});

test("expansion without recorded evidence asks for it", () => {
  const input = withStatus("evidence", "unassessed", {
    decision: "expand",
    behaviour: "Open the programme",
    participantValue: "Recognition",
    owner: "Owner",
    resources: "A reviewer",
    evidence: "",
    statuses: { ...emptyAssessmentInput().statuses, value: "supported", compatibility: "supported", evidence: "unassessed" },
  });
  assert.equal(getCrossIndustryAssessmentWarnings(input).some((item) => item.includes("evidence supporting further investment")), true);
});

test("discontinuation reminds the reader about existing commitments", () => {
  const input = withStatus("behaviour", "supported", {
    decision: "discontinue",
    behaviour: "Close the forum",
    participantValue: "It no longer helps",
  });
  assert.equal(getCrossIndustryAssessmentWarnings(input).some((item) => item.includes("existing commitments")), true);
});

test("the brief records context, notes, states, the decision and warnings", () => {
  const input = withStatus("behaviour", "partial", {
    decision: "adapt",
    initiative: "Northwind contribution circle",
    behaviour: "Publish one template",
    participantValue: "A worked example",
    notes: { ...emptyAssessmentInput().notes, behaviour: "Only existing customers" },
  });
  const brief = generateCrossIndustryApplicationBrief(input);
  assert.match(brief, /Northwind contribution circle/);
  assert.match(brief, /Only existing customers/);
  assert.match(brief, /Partly supported/);
  assert.match(brief, /Adapt the proposed mechanism/);
});

test("an empty brief marks missing fields and invents nothing", () => {
  const brief = generateCrossIndustryApplicationBrief(emptyAssessmentInput());
  assert.match(brief, /Proposed initiative: Not recorded/);
  assert.equal(brief.includes("Acme"), false);
  assert.match(brief, /does not independently validate commercial demand/);
});

test("a complete assessment can still show unresolved issues", () => {
  const input = emptyAssessmentInput();
  for (const item of DIMENSIONS) input.statuses[item.id] = item.id === "value" ? "unresolved" : "supported";
  input.decision = "experiment";
  input.behaviour = "Contribute";
  input.participantValue = "Access";
  input.learning = "Use of the resource";
  input.owner = "Owner";
  assert.equal(assessmentCoverage(input.statuses), 7);
  const brief = generateCrossIndustryApplicationBrief(input);
  assert.match(brief, /Participant value/);
  assert.match(brief, /Important unresolved issue/);
  assert.equal(brief.includes("Approved"), false);
});

test("changing context does not require clearing assessment entries", () => {
  const input = withStatus("capability", "partial", { notes: { ...emptyAssessmentInput().notes, capability: "Needs a moderator" } });
  input.businessModel = "saas";
  assert.equal(input.notes.capability, "Needs a moderator");
  assert.equal(input.statuses.capability, "partial");
});

test("special characters are preserved as text", () => {
  const input = withStatus("behaviour", "supported", {
    decision: "adapt",
    initiative: `<script>alert("x")</script> & "quotes"`,
    behaviour: "Share",
    participantValue: "Help",
  });
  const brief = generateCrossIndustryApplicationBrief(input);
  assert.match(brief, /<script>alert\("x"\)<\/script>/);
});

test("the participation example uses the stated arithmetic", () => {
  assert.equal(PARTICIPATION_EXAMPLE.customerContribution, 2400);
  assert.equal(PARTICIPATION_EXAMPLE.afterDirect, 1800);
  assert.equal(PARTICIPATION_EXAMPLE.timeValue, 800);
  assert.equal(PARTICIPATION_EXAMPLE.timeAdjusted, 1000);
});
