export const PARTNERSHIP_DIMENSIONS = [
  { id: "customer", title: "Customer outcome relevance", question: "Does the proposed relationship address a meaningful customer requirement?", support: "Customer need, current limitations, customer evidence, existing alternatives and the intended outcome.", placeholder: "Describe the customer outcome and supporting evidence." },
  { id: "capability", title: "Complementary capability", question: "What material contribution would the external organisation provide?", support: "Existing internal capability, the capability gap, the external contribution, complementary resources, available alternatives and differentiation.", placeholder: "Describe the capability gap and the contribution of each organisation." },
  { id: "integration", title: "Product integration feasibility", question: "Can the combined capabilities become a useful and appropriately supported customer experience?", support: "Technical compatibility, implementation, product design, permissions, information handling, error conditions, customer support and technical ownership.", placeholder: "Consider integration, implementation, permissions and support." },
  { id: "joint", title: "Joint value and commercial alignment", question: "What would customers and each organisation receive?", support: "Customer value, each organisation's contribution, commercial incentives, revenue arrangements, continuing responsibilities and mutual sustainability.", placeholder: "Describe the value exchange and commercial arrangements." },
  { id: "dependency", title: "Dependency manageability", question: "Are the external dependencies and their potential consequences understood?", support: "Capability criticality, substitutability, control and visibility, direct and indirect concentration, migration, recovery and exit.", placeholder: "Consider criticality, alternatives, concentration, control and recovery." },
  { id: "commercial", title: "Commercial contribution", question: "Are the financial and resource requirements associated with the relationship understood?", support: "Incremental revenue, direct costs, partner payments, implementation and operating expenditure, supported avoided expenditure, uncertainty and resource commitments.", placeholder: "Describe costs, incremental value, assumptions and resource limits." },
  { id: "governance", title: "Governance and evidence", question: "Are continuing responsibilities, decision conditions and review arrangements understood?", support: "Accountable ownership, customer support, contractual requirements, technical responsibilities, security and confidentiality, decision rights, evidence, review and discontinuation.", placeholder: "Describe ownership, agreements, success evidence and exit conditions." },
] as const;

export type PartnershipDimensionId = (typeof PARTNERSHIP_DIMENSIONS)[number]["id"];
export type PartnershipStatus = "unassessed" | "supported" | "partial" | "unresolved";
export type PartnershipContributionForm = "undetermined" | "visibility" | "access" | "adoption" | "capability" | "joint" | "multiple";
export type RelationshipCondition = "unspecified" | "identified" | "exploratory" | "proposal" | "agreed" | "operational" | "value" | "continuing";
export type PartnershipDecision = "undecided" | "investigate" | "pilot" | "integrate" | "commercial" | "alternative" | "defer" | "reject";
export type AlternativeApproach = "undetermined" | "build" | "buy" | "partner" | "hybrid";

export const STATUS_LABEL: Record<PartnershipStatus, string> = {
  unassessed: "Not assessed",
  supported: "Sufficiently supported",
  partial: "Partly supported",
  unresolved: "Important unresolved issue",
};

export const CONTRIBUTION_LABEL: Record<PartnershipContributionForm, string> = {
  undetermined: "Not determined",
  visibility: "Visibility",
  access: "Commercial access",
  adoption: "Adoption support",
  capability: "Product capability",
  joint: "Joint value creation",
  multiple: "Multiple contribution forms",
};

export const CONDITION_LABEL: Record<RelationshipCondition, string> = {
  unspecified: "Not specified",
  identified: "Identified opportunity",
  exploratory: "Exploratory discussion",
  proposal: "Defined collaboration proposal",
  agreed: "Agreed arrangement",
  operational: "Operational capability",
  value: "Supported customer value",
  continuing: "Continuing strategic contribution",
};

export const DECISION_LABEL: Record<PartnershipDecision, string> = {
  undecided: "Not yet decided",
  investigate: "Conduct technical or commercial investigation",
  pilot: "Test a limited joint proposition",
  integrate: "Pursue deeper product integration",
  commercial: "Retain a conventional commercial arrangement",
  alternative: "Select an internal or supplier alternative",
  defer: "Defer the initiative",
  reject: "Do not proceed",
};

export const ALTERNATIVE_LABEL: Record<AlternativeApproach, string> = {
  undetermined: "Not yet determined",
  build: "Build internally",
  buy: "Purchase an existing service",
  partner: "Develop a strategic partnership",
  hybrid: "Hybrid approach",
};

export type AssessmentEntry = { status: PartnershipStatus; notes: string };

export type PartnershipAssessmentState = {
  proposedRelationship: string;
  partnershipContribution: PartnershipContributionForm;
  relationshipCondition: RelationshipCondition;
  customerOutcome: string;
  capabilityGap: string;
  jointMechanism: string;
  alternativeApproach: AlternativeApproach;
  alternativeNotes: string;
  entries: Record<PartnershipDimensionId, AssessmentEntry>;
  recordedDecision: PartnershipDecision;
  decisionRationale: string;
  proposedInvestigation: string;
  accountableOwner: string;
  reviewCondition: string;
  exitCondition: string;
};

function blankEntries(): Record<PartnershipDimensionId, AssessmentEntry> {
  return {
    customer: { status: "unassessed", notes: "" },
    capability: { status: "unassessed", notes: "" },
    integration: { status: "unassessed", notes: "" },
    joint: { status: "unassessed", notes: "" },
    dependency: { status: "unassessed", notes: "" },
    commercial: { status: "unassessed", notes: "" },
    governance: { status: "unassessed", notes: "" },
  };
}

export function emptyPartnershipAssessment(): PartnershipAssessmentState {
  return {
    proposedRelationship: "",
    partnershipContribution: "undetermined",
    relationshipCondition: "unspecified",
    customerOutcome: "",
    capabilityGap: "",
    jointMechanism: "",
    alternativeApproach: "undetermined",
    alternativeNotes: "",
    entries: blankEntries(),
    recordedDecision: "undecided",
    decisionRationale: "",
    proposedInvestigation: "",
    accountableOwner: "",
    reviewCondition: "",
    exitCondition: "",
  };
}

export function isPartnershipAssessmentDirty(state: PartnershipAssessmentState) {
  const initial = emptyPartnershipAssessment();
  return JSON.stringify(state) !== JSON.stringify(initial);
}

export function calculatePartnershipAssessmentCoverage(state: PartnershipAssessmentState) {
  return PARTNERSHIP_DIMENSIONS.filter((item) => state.entries[item.id].status !== "unassessed").length;
}

export function getPartnershipAssessmentSummary(state: PartnershipAssessmentState) {
  const groups = {
    supported: [] as string[],
    partial: [] as string[],
    unresolved: [] as string[],
    unassessed: [] as string[],
  };
  for (const item of PARTNERSHIP_DIMENSIONS) {
    groups[state.entries[item.id].status].push(item.title);
  }
  return groups;
}

const ACTIVE = new Set<PartnershipDecision>(["investigate", "pilot", "integrate"]);
const COMMITTED = new Set<PartnershipDecision>(["pilot", "integrate"]);

function blank(value: string) {
  return value.trim().length === 0;
}

function notSupported(state: PartnershipAssessmentState, id: PartnershipDimensionId) {
  return state.entries[id].status !== "supported";
}

export function getPartnershipAssessmentWarnings(state: PartnershipAssessmentState): string[] {
  const warnings: string[] = [];
  const decision = state.recordedDecision;
  const active = ACTIVE.has(decision);
  const committed = COMMITTED.has(decision);
  if (decision !== "undecided" && blank(state.proposedRelationship)) warnings.push("The proposed relationship has not been specified.");
  if (active && state.partnershipContribution === "undetermined") warnings.push("Clarify the intended contribution of the proposed relationship.");
  if (active && state.relationshipCondition === "unspecified") warnings.push("The current condition of the relationship has not been recorded.");
  if (active && blank(state.customerOutcome)) warnings.push("Define the intended customer outcome.");
  if (committed && blank(state.capabilityGap)) warnings.push("Identify the capability gap before committing product resources.");
  if (committed && blank(state.jointMechanism)) warnings.push("Describe how the complementary capabilities would become useful together.");
  if (committed && notSupported(state, "customer")) warnings.push("Customer outcome relevance requires further consideration.");
  if (committed && notSupported(state, "capability")) warnings.push("Clarify what material capability each organisation contributes and whether an alternative would be more appropriate.");
  if (committed && notSupported(state, "integration")) warnings.push("Product integration feasibility requires further investigation.");
  if (committed && notSupported(state, "joint")) warnings.push("Clarify what customers and each organisation obtain from the arrangement, including continuing responsibilities.");
  if (committed && notSupported(state, "dependency")) warnings.push("Review external dependency, concentration, recovery and exit conditions.");
  if (decision === "integrate" && notSupported(state, "commercial")) warnings.push("The commercial contribution and resource requirements need further review.");
  if (decision === "pilot" && notSupported(state, "commercial")) warnings.push("For a limited test, establish an appropriate expenditure limit rather than treating the commercial model as complete.");
  if (committed && notSupported(state, "governance")) warnings.push("Review governance, continuing ownership, customer support and evidence requirements.");
  if (decision === "integrate" && (state.relationshipCondition === "identified" || state.relationshipCondition === "exploratory")) {
    warnings.push("The relationship remains exploratory. Distinguish the proposed integration decision from an agreed or operational capability.");
  }
  if (committed && state.entries && PARTNERSHIP_DIMENSIONS.some((item) => state.entries[item.id].status === "unresolved")) {
    warnings.push("Important unresolved issues remain. Record how they will be investigated or accommodated before committing the relevant resources.");
  }
  if (active && calculatePartnershipAssessmentCoverage(state) < 7) warnings.push("Some partnership considerations remain unassessed.");
  if (active && blank(state.proposedInvestigation)) warnings.push("Define the investigation or test scope, resource limit and intended evidence.");
  if (decision !== "undecided" && blank(state.decisionRationale)) warnings.push("The recorded decision has no supporting rationale.");
  if (active && blank(state.accountableOwner)) warnings.push("An accountable owner has not been recorded.");
  if (active && blank(state.reviewCondition)) warnings.push("Record when or under which conditions the relationship should be reviewed.");
  const summary = getPartnershipAssessmentSummary(state);
  if (active && summary.unresolved.length === 0 && (summary.unassessed.length > 0 || summary.partial.length > 0)) {
    warnings.push("No important unresolved issues have been explicitly recorded. Unassessed and partly supported considerations remain relevant.");
  }
  return warnings;
}

function section(title: string, body: string) {
  return `### ${title}\n\nAssessment:\n${body}`;
}

export function generatePartnershipStrategyBrief(state: PartnershipAssessmentState): string {
  const summary = getPartnershipAssessmentSummary(state);
  const coverage = calculatePartnershipAssessmentCoverage(state);
  const warnings = getPartnershipAssessmentWarnings(state);
  const dimensions = PARTNERSHIP_DIMENSIONS.map((item, index) => {
    const entry = state.entries[item.id];
    return section(`${index + 1}. ${item.title}`, `${STATUS_LABEL[entry.status]}\n\nSupporting notes:\n${entry.notes.trim() || "Not entered."}`);
  }).join("\n\n");
  const list = (items: string[]) => (items.length ? items.map((item) => `- ${item}`).join("\n") : "None recorded.");
  return [
    "# Partnership Product Strategy Brief",
    "",
    "## Proposed relationship",
    state.proposedRelationship.trim() || "Not entered.",
    "",
    "## Principal partnership contribution",
    CONTRIBUTION_LABEL[state.partnershipContribution],
    "",
    "## Current relationship condition",
    CONDITION_LABEL[state.relationshipCondition],
    "",
    "## Intended customer outcome",
    state.customerOutcome.trim() || "Not entered.",
    "",
    "## Existing capability gap",
    state.capabilityGap.trim() || "Not entered.",
    "",
    "## Proposed joint mechanism",
    state.jointMechanism.trim() || "Not entered.",
    "",
    "## Alternative approach",
    [ALTERNATIVE_LABEL[state.alternativeApproach], state.alternativeNotes.trim()].filter(Boolean).join("\n"),
    "",
    "## Applicability assessment",
    "",
    dimensions,
    "",
    "## Recorded decision",
    DECISION_LABEL[state.recordedDecision],
    "",
    "## Decision rationale",
    state.decisionRationale.trim() || "Not entered.",
    "",
    "## Proposed investigation or test",
    state.proposedInvestigation.trim() || "Not entered.",
    "",
    "## Accountable owner",
    state.accountableOwner.trim() || "Not entered.",
    "",
    "## Next review condition",
    state.reviewCondition.trim() || "Not entered.",
    "",
    "## Recovery or exit condition",
    state.exitCondition.trim() || "Not entered.",
    "",
    "## Assessment coverage",
    `${coverage} of seven dimensions reviewed.`,
    "",
    "## Important unresolved considerations",
    list(summary.unresolved),
    "",
    "## Partly supported considerations",
    list(summary.partial),
    "",
    "## Unassessed considerations",
    list(summary.unassessed),
    "",
    "## Additional warnings and reminders",
    warnings.length ? warnings.map((item) => `- ${item}`).join("\n") : "None generated for the current entries.",
    "",
    "## Assessment limitations",
    "This qualitative working document does not establish a validated partnership score, guaranteed commercial outcomes or authorisation to enter a commercial or technical agreement.",
    "",
    "The appropriate decision depends on the business's actual requirements, evidence, technical conditions, resources and applicable obligations.",
  ].join("\n");
}
