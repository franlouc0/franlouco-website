export type DimensionStatus = "unassessed" | "supported" | "partial" | "unresolved";

export type BusinessModel =
  | "unspecified"
  | "saas"
  | "developer"
  | "marketplace"
  | "consumer"
  | "industrial"
  | "mixed";

export type IncentiveArrangement = "undetermined" | "none" | "recognition" | "financial" | "mixed";

export type PrincipalObjective =
  | "unspecified"
  | "education"
  | "feedback"
  | "adoption"
  | "contribution"
  | "referrals"
  | "integration"
  | "partnership"
  | "mixed";

export type RecordedDecision =
  | "undecided"
  | "experiment"
  | "adapt"
  | "prepare"
  | "expand"
  | "maintain"
  | "defer"
  | "discontinue";

export const DIMENSIONS = [
  { id: "behaviour", label: "Intended behaviour", question: "Is the behaviour the initiative intends to encourage sufficiently clear?" },
  { id: "value", label: "Participant value", question: "Does participation provide meaningful value to the intended participants?" },
  { id: "compatibility", label: "Business-model compatibility", question: "Is the proposed mechanism appropriate for the receiving business?" },
  { id: "relationship", label: "Relationship with product and commercial objectives", question: "Is the relationship between the activity and its intended business contribution understood?" },
  { id: "incentive", label: "Incentive dependency", question: "Does the business understand how incentives may influence participation?" },
  { id: "capability", label: "Operating capability", question: "Can the organisation support the proposed initiative?" },
  { id: "evidence", label: "Evidence and review", question: "Can the business evaluate whether the activity remains useful?" },
] as const;

export type DimensionId = (typeof DIMENSIONS)[number]["id"];

export const STATUS_LABEL: Record<DimensionStatus, string> = {
  unassessed: "Not assessed",
  supported: "Sufficiently supported",
  partial: "Partly supported",
  unresolved: "Important unresolved issue",
};

export const DECISION_LABEL: Record<RecordedDecision, string> = {
  undecided: "Not yet decided",
  experiment: "Investigate through a limited experiment",
  adapt: "Adapt the proposed mechanism",
  prepare: "Prepare additional operating capability",
  expand: "Expand an existing initiative",
  maintain: "Maintain the existing arrangement",
  defer: "Defer the initiative",
  discontinue: "Discontinue or reject the proposed mechanism",
};

export const BUSINESS_MODEL_LABEL: Record<BusinessModel, string> = {
  unspecified: "Not specified",
  saas: "B2B SaaS",
  developer: "Developer platform or infrastructure",
  marketplace: "Technology marketplace",
  consumer: "Consumer technology",
  industrial: "Traditional industrial or B2B technology",
  mixed: "Other or mixed business model",
};

export const INCENTIVE_LABEL: Record<IncentiveArrangement, string> = {
  undetermined: "Not determined",
  none: "No external incentive",
  recognition: "Recognition or non-financial benefit",
  financial: "Financial or commercial incentive",
  mixed: "Mixed incentive arrangement",
};

export const OBJECTIVE_LABEL: Record<PrincipalObjective, string> = {
  unspecified: "Not specified",
  education: "Customer education",
  feedback: "Product feedback",
  adoption: "Product evaluation or adoption",
  contribution: "Useful community contribution",
  referrals: "Relevant referrals",
  integration: "Technical integration",
  partnership: "Commercial partnership",
  mixed: "Other or mixed objective",
};

export interface AssessmentInput {
  businessModel: BusinessModel;
  initiative: string;
  participants: string;
  behaviour: string;
  participantValue: string;
  incentive: IncentiveArrangement;
  objective: PrincipalObjective;
  statuses: Record<DimensionId, DimensionStatus>;
  notes: Record<DimensionId, string>;
  decision: RecordedDecision;
  rationale: string;
  owner: string;
  resources: string;
  learning: string;
  evidence: string;
  review: string;
  unresolvedNotes: string;
}

export function initialStatuses(): Record<DimensionId, DimensionStatus> {
  return {
    behaviour: "unassessed",
    value: "unassessed",
    compatibility: "unassessed",
    relationship: "unassessed",
    incentive: "unassessed",
    capability: "unassessed",
    evidence: "unassessed",
  };
}

export function initialNotes(): Record<DimensionId, string> {
  return {
    behaviour: "",
    value: "",
    compatibility: "",
    relationship: "",
    incentive: "",
    capability: "",
    evidence: "",
  };
}

export function emptyAssessmentInput(): AssessmentInput {
  return {
    businessModel: "unspecified",
    initiative: "",
    participants: "",
    behaviour: "",
    participantValue: "",
    incentive: "undetermined",
    objective: "unspecified",
    statuses: initialStatuses(),
    notes: initialNotes(),
    decision: "undecided",
    rationale: "",
    owner: "",
    resources: "",
    learning: "",
    evidence: "",
    review: "",
    unresolvedNotes: "",
  };
}

export function assessmentCoverage(statuses: Record<DimensionId, DimensionStatus>) {
  return DIMENSIONS.filter((item) => statuses[item.id] !== "unassessed").length;
}

export function assessmentCounts(statuses: Record<DimensionId, DimensionStatus>) {
  const counts = { supported: 0, partial: 0, unresolved: 0, unassessed: 0 };
  for (const item of DIMENSIONS) counts[statuses[item.id]] += 1;
  return counts;
}

function blank(value: string) {
  return value.trim().length === 0;
}

const needsOwner = new Set<RecordedDecision>(["experiment", "expand", "maintain"]);
const financial = new Set<IncentiveArrangement>(["financial", "mixed"]);

export function getCrossIndustryAssessmentWarnings(input: AssessmentInput): string[] {
  if (input.decision === "undecided") return [];
  const warnings: string[] = [];
  const expand = input.decision === "expand";
  const experiment = input.decision === "experiment";

  if (blank(input.behaviour)) {
    warnings.push("Define the participant behaviour the initiative is intended to encourage.");
  }
  if (blank(input.participantValue) || input.statuses.value === "unresolved") {
    warnings.push("Clarify why the activity would be useful to its intended participants.");
  }
  if (expand && input.statuses.compatibility !== "supported") {
    warnings.push("Review whether the proposed mechanism is appropriate for the product and its customers.");
  }
  if (financial.has(input.incentive) && input.statuses.incentive !== "supported") {
    warnings.push("Consider which participation may continue independently of the incentive.");
  }
  if (needsOwner.has(input.decision) && blank(input.owner)) {
    warnings.push("Identify who will coordinate the proposed activity.");
  }
  if (expand && blank(input.resources)) {
    warnings.push("Identify the operating resources required to support expansion.");
  }
  if (expand && (blank(input.evidence) || input.statuses.evidence !== "supported")) {
    warnings.push("Record the evidence supporting further investment in the initiative.");
  }
  if (experiment && blank(input.learning)) {
    warnings.push("Define what the experiment is intended to establish.");
  }
  if (experiment && DIMENSIONS.some((item) => input.statuses[item.id] === "unresolved")) {
    warnings.push("Establish appropriate resource boundaries and learning requirements before treating unresolved issues as a reason to stop the experiment.");
  }
  if (input.decision === "discontinue") {
    warnings.push("Review continuing participant expectations, external relationships and existing commitments before concluding the initiative.");
  }
  return warnings;
}

function recorded(value: string) {
  return blank(value) ? "Not recorded" : value.trim();
}

export function generateCrossIndustryApplicationBrief(input: AssessmentInput) {
  const coverage = assessmentCoverage(input.statuses);
  const warnings = getCrossIndustryAssessmentWarnings(input);
  const lines = [
    "# Cross-Industry Marketing Application Brief",
    "",
    `Business model: ${BUSINESS_MODEL_LABEL[input.businessModel]}`,
    `Proposed initiative: ${recorded(input.initiative)}`,
    `Intended participants: ${recorded(input.participants)}`,
    `Intended behaviour: ${recorded(input.behaviour)}`,
    `Participant value: ${recorded(input.participantValue)}`,
    `Incentive arrangement: ${INCENTIVE_LABEL[input.incentive]}`,
    `Principal objective: ${OBJECTIVE_LABEL[input.objective]}`,
    "",
    "## Assessment",
  ];
  DIMENSIONS.forEach((item, index) => {
    lines.push(
      "",
      `### ${index + 1}. ${item.label}`,
      "",
      `Assessment: ${STATUS_LABEL[input.statuses[item.id]]}`,
      "",
      "Supporting notes:",
      "",
      recorded(input.notes[item.id]),
    );
  });
  lines.push(
    "",
    "## Recorded decision",
    DECISION_LABEL[input.decision],
    "",
    "## Decision rationale",
    recorded(input.rationale),
    "",
    "## Accountable owner",
    recorded(input.owner),
    "",
    "## Required operating resources",
    recorded(input.resources),
    "",
    "## Proposed learning objective",
    recorded(input.learning),
    "",
    "## Observable evidence",
    recorded(input.evidence),
    "",
    "## Review condition",
    recorded(input.review),
    "",
    "## Assessment coverage",
    `${coverage} of seven dimensions reviewed.`,
    "",
    "Assessment coverage counts reviewed considerations. It is not a marketing readiness score.",
    "",
    "## Unresolved issues",
    recorded(input.unresolvedNotes),
  );
  const unresolved = DIMENSIONS.filter((item) => input.statuses[item.id] === "unresolved");
  if (unresolved.length) {
    lines.push("", ...unresolved.map((item) => `- ${item.label}`));
  }
  lines.push(
    "",
    "## Contextual warnings",
    ...(warnings.length ? warnings.map((item) => `- ${item}`) : ["- None"]),
    "",
    "## Limitations",
    "",
    "This document does not independently validate commercial demand, marketing suitability or investment approval.",
  );
  return lines.join("\n");
}

export function participationContribution(input: {
  customers: number;
  perCustomer: number;
  expenditure: number;
  hours: number;
  hourly: number;
}) {
  const customerContribution = input.customers * input.perCustomer;
  const afterDirect = customerContribution - input.expenditure;
  const timeValue = input.hours * input.hourly;
  return {
    customerContribution,
    afterDirect,
    timeValue,
    timeAdjusted: afterDirect - timeValue,
  };
}

export const PARTICIPATION_EXAMPLE = participationContribution({
  customers: 8,
  perCustomer: 300,
  expenditure: 600,
  hours: 20,
  hourly: 40,
});
