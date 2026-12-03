import assert from "node:assert/strict";
import { test } from "node:test";
import {
  assessmentCounts,
  assessmentCoverage,
  DECISION_LABEL,
  DIMENSIONS,
  generateFounderOperatorResponsibilityBrief,
  generateResponsibilityTransferWorkingAgreement,
  getFounderOperatorAssessmentWarnings,
  initialNotes,
  initialStatuses,
  type AssessmentInput,
  type DimensionStatus,
} from "../lib/founder-transition-assessment.ts";

function input(overrides: Partial<AssessmentInput> = {}): AssessmentInput {
  return {
    businessContext: "Synthetic context PA3-QUILL-8841",
    operatingCondition: "founder-led",
    principalObjective: "Keep a named operating commitment inspectable",
    responsibility: "Customer onboarding",
    currentOwner: "Founder",
    ownership: "founder-dependent",
    commitments: "Existing customers",
    commitmentsCondition: "identified",
    statuses: initialStatuses(),
    notes: initialNotes(),
    decision: "undecided",
    rationale: "",
    proposedOwner: "",
    mandate: "",
    resources: "",
    evidence: "",
    reviewCondition: "",
    transition: "",
    ...overrides,
  };
}

function withStatus(status: DimensionStatus, id: (typeof DIMENSIONS)[number]["id"] = "clarity") {
  return { ...initialStatuses(), [id]: status };
}

test("E15 coverage starts at zero and follows reviewed dimensions", () => {
  assert.equal(assessmentCoverage(initialStatuses()), 0);
  const reviewed = withStatus("supported");
  assert.equal(assessmentCoverage(reviewed), 1);
  assert.equal(assessmentCoverage({ ...reviewed, clarity: "unassessed" }), 0);
});

test("E15 summary categories reconcile to seven dimensions", () => {
  const counts = assessmentCounts({
    ...initialStatuses(),
    clarity: "supported",
    consequences: "partial",
    authority: "unresolved",
  });
  assert.equal(counts.supported + counts.partial + counts.unresolved + counts.unassessed, DIMENSIONS.length);
  assert.equal(counts.supported, 1);
  assert.equal(counts.partial, 1);
  assert.equal(counts.unresolved, 1);
  assert.equal(counts.unassessed, 4);
});

test("E15 retaining founder ownership does not require a receiving owner", () => {
  const state = input({ decision: "retain", rationale: "The founder still holds the operating commitment." });
  const warnings = getFounderOperatorAssessmentWarnings(state);
  assert.equal(warnings.some((warning) => warning.includes("receiving accountable owner")), false);
  assert.equal(state.decision, "retain");
  const brief = generateFounderOperatorResponsibilityBrief(state);
  assert.match(brief, new RegExp(DECISION_LABEL.retain));
  assert.match(brief, /Not recorded/);
});

test("E15 bounded transfer without an owner keeps the reminder and unresolved issues", () => {
  const state = input({
    decision: "transfer",
    rationale: "Move a bounded operating commitment.",
    statuses: withStatus("unresolved", "resources"),
  });
  const warnings = getFounderOperatorAssessmentWarnings(state);
  assert.equal(warnings.some((warning) => warning === "Identify the proposed receiving accountable owner."), true);
  assert.equal(warnings.some((warning) => warning.startsWith("Important unresolved issues remain")), true);
  const brief = generateFounderOperatorResponsibilityBrief(state);
  assert.match(brief, /Transfer bounded operating responsibility/);
  assert.match(brief, /Resources and organisational capability/);
  assert.match(brief, /Important unresolved issues remain/);
});

test("E15 working agreement keeps its authority limitation", () => {
  const agreement = generateResponsibilityTransferWorkingAgreement(input({ decision: "retain", rationale: "Retain." }));
  assert.match(agreement, /does not independently establish legal authority, contractual approval or formal organisational governance/);
  assert.match(agreement, /Retain existing founder ownership/);
});
