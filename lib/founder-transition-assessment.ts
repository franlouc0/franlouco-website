export type Reversal = "unknown" | "easy" | "hard";
export type Exposure = "unknown" | "limited" | "substantial";
export type DimensionStatus = "unassessed" | "supported" | "partial" | "unresolved";
export type OperatingCondition =
  | "unspecified"
  | "exploration"
  | "founder-led"
  | "developing"
  | "established"
  | "transition"
  | "mixed";
export type OwnershipArrangement =
  | "undetermined"
  | "founder-dependent"
  | "delegation"
  | "bounded"
  | "distributed"
  | "mixed";
export type CommitmentsCondition = "unknown" | "none" | "identified" | "transition";
export type RecordedDecision =
  | "undecided"
  | "retain"
  | "clarify"
  | "delegate"
  | "transfer"
  | "develop"
  | "redesign"
  | "conclude";

export const DIMENSIONS = [
  { id: "clarity", label: "Decision and commitment clarity", question: "Does the organisation distinguish exploratory ideas, authorised initiatives and continuing commitments?" },
  { id: "consequences", label: "Organisational consequence awareness", question: "Are the consequences of important decisions sufficiently understood?" },
  { id: "authority", label: "Responsibility and authority alignment", question: "Do accountable owners possess appropriate decision authority?" },
  { id: "information", label: "Information and operating knowledge", question: "Can relevant people obtain the information and context required to exercise responsibility?" },
  { id: "resources", label: "Resources and organisational capability", question: "Can the organisation support the responsibilities it has acquired?" },
  { id: "review", label: "Accountability and review", question: "Can the business understand whether its commitments are being maintained?" },
  { id: "dependency", label: "Founder dependency and continuity", question: "Which operating responsibilities depend on particular individuals?" },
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
  retain: "Retain existing founder ownership",
  clarify: "Clarify the existing responsibility",
  delegate: "Delegate defined activities",
  transfer: "Transfer bounded operating responsibility",
  develop: "Develop operating capability before transferring",
  redesign: "Redesign the existing accountability arrangement",
  conclude: "Responsibly reduce or conclude the commitment",
};

export interface AssessmentInput {
  businessContext: string;
  operatingCondition: OperatingCondition;
  principalObjective: string;
  responsibility: string;
  currentOwner: string;
  ownership: OwnershipArrangement;
  commitments: string;
  commitmentsCondition: CommitmentsCondition;
  statuses: Record<DimensionId, DimensionStatus>;
  notes: Record<DimensionId, string>;
  decision: RecordedDecision;
  rationale: string;
  proposedOwner: string;
  mandate: string;
  resources: string;
  evidence: string;
  reviewCondition: string;
  transition: string;
}

export function classifyFounderDecisionConsequence(reversal: Reversal, exposure: Exposure) {
  if (reversal === "unknown" || exposure === "unknown") {
    return {
      title: "Decision condition not yet classified.",
      detail: "Further information concerning reversibility and commitment exposure is required.",
    };
  }
  if (reversal === "easy" && exposure === "limited") {
    return {
      title: "Lightweight experimentation",
      detail: "Define a useful learning objective, an appropriate resource limit and any relevant safeguards.",
    };
  }
  if (reversal === "hard" && exposure === "limited") {
    return {
      title: "Contained commitment",
      detail: "Examine alternatives, the resources committed and the consequences of reversing the decision.",
    };
  }
  if (reversal === "easy" && exposure === "substantial") {
    return {
      title: "Coordinated change",
      detail: "Identify affected stakeholders, coordination requirements and how a reversal would be managed.",
    };
  }
  return {
    title: "Executive commitment",
    detail: "Examine the business case, existing obligations, resources, governance, alternatives and continuing ownership.",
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

function sameOwner(current: string, proposed: string) {
  const normalise = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");
  return !blank(current) && normalise(current) === normalise(proposed);
}

const materialChange = new Set<RecordedDecision>(["delegate", "transfer", "develop", "redesign", "conclude"]);

export function getFounderOperatorAssessmentWarnings(input: AssessmentInput): string[] {
  if (input.decision === "undecided") {
    const unresolved = DIMENSIONS.filter((item) => input.statuses[item.id] === "unresolved").length;
    if (unresolved === 0 && assessmentCoverage(input.statuses) > 0) {
      return ["No important unresolved issues have been explicitly recorded. Partly supported and unassessed conditions remain relevant."];
    }
    return [];
  }

  const warnings: string[] = [];
  const transfer = input.decision === "transfer";
  const weak = (id: DimensionId) => input.statuses[id] === "unresolved" || input.statuses[id] === "partial" || input.statuses[id] === "unassessed";

  if (blank(input.responsibility)) warnings.push("Specify the business responsibility being evaluated.");
  if (input.operatingCondition === "unspecified") warnings.push("Clarify the current organisational condition.");
  if (blank(input.currentOwner)) warnings.push("Identify where current accountability resides.");
  if (input.ownership === "undetermined") warnings.push("Describe the current ownership arrangement.");
  if (materialChange.has(input.decision) && blank(input.commitments) && input.commitmentsCondition !== "none") {
    warnings.push("Identify existing customer and organisational commitments affected by the proposed change.");
  }
  if (input.commitmentsCondition === "none") {
    warnings.push("The statement that no material commitments have been identified has not been independently verified.");
  }
  if (transfer && weak("clarity")) warnings.push("Clarify the business commitment before transferring responsibility.");
  if (materialChange.has(input.decision) && weak("consequences")) warnings.push("Review the organisational consequences of the proposed change.");
  if (transfer && weak("authority")) warnings.push("Review whether the receiving owner will possess appropriate decision authority.");
  if (transfer && weak("information")) warnings.push("Review information access and operating knowledge requirements.");
  if (transfer && weak("resources")) warnings.push("Review the receiving owner's resources, expertise and operating capacity.");
  if (transfer && weak("review")) warnings.push("Establish appropriate accountability and review conditions.");
  if (materialChange.has(input.decision) && weak("dependency")) warnings.push("Examine founder dependency and continuity requirements.");
  if (transfer && blank(input.proposedOwner)) warnings.push("Identify the proposed receiving accountable owner.");
  if (transfer && blank(input.mandate)) warnings.push("Define the proposed operating mandate and decision boundaries.");
  if (transfer && blank(input.resources)) warnings.push("Record the resources, information and support required for the transfer.");
  if (materialChange.has(input.decision) && blank(input.reviewCondition)) warnings.push("Record an appropriate review condition.");
  if (materialChange.has(input.decision) && input.commitmentsCondition !== "none" && blank(input.transition)) {
    warnings.push("Describe the proposed transition, preparation or continuity arrangements.");
  }
  if (blank(input.rationale)) warnings.push("The recorded decision has no supporting rationale.");
  if (transfer && DIMENSIONS.some((item) => input.statuses[item.id] === "unresolved")) {
    warnings.push("Important unresolved issues remain. Record how they will be investigated or accommodated before committing to the transfer.");
  }
  if (materialChange.has(input.decision) && DIMENSIONS.some((item) => input.statuses[item.id] === "unassessed")) {
    warnings.push("Some operating considerations remain unassessed.");
  }
  if (input.decision === "conclude") {
    warnings.push("Check existing customer, contractual, technical and organisational obligations before concluding the commitment.");
  }
  if (input.commitmentsCondition === "identified" && blank(input.transition)) {
    warnings.push("Existing commitments have been identified. Record how they will be maintained, transferred or responsibly concluded.");
  }
  if (input.decision === "delegate") {
    warnings.push("Delegating defined activities does not automatically transfer the complete operating mandate or continuing accountability.");
  }
  if (input.decision === "retain" && weak("dependency")) {
    warnings.push("Review whether the current founder involvement and continuity arrangements remain appropriate.");
  }
  if (transfer && sameOwner(input.currentOwner, input.proposedOwner)) {
    warnings.push("Clarify whether the proposed decision concerns transferring ownership or redefining the existing owner's operating mandate.");
  }
  if (!warnings.some((item) => item.startsWith("Important unresolved")) && DIMENSIONS.every((item) => input.statuses[item.id] !== "unresolved") && assessmentCoverage(input.statuses) > 0) {
    warnings.push("No important unresolved issues have been explicitly recorded. Partly supported and unassessed conditions remain relevant.");
  }
  return warnings;
}

function recorded(value: string) {
  return blank(value) ? "Not recorded." : value.trim();
}

export function generateFounderOperatorResponsibilityBrief(input: AssessmentInput) {
  const coverage = assessmentCoverage(input.statuses);
  const warnings = getFounderOperatorAssessmentWarnings(input);
  const lines = [
    "# Founder-to-Operator Responsibility Brief",
    "",
    "## Business context",
    recorded(input.businessContext),
    "",
    `Current operating condition: ${input.operatingCondition}`,
    `Principal objective: ${recorded(input.principalObjective)}`,
    "",
    "## Responsibility under review",
    recorded(input.responsibility),
    "",
    `Current accountable owner: ${recorded(input.currentOwner)}`,
    `Current ownership arrangement: ${input.ownership}`,
    "",
    "## Existing commitments",
    recorded(input.commitments),
    "",
    `Existing commitments condition: ${input.commitmentsCondition}`,
    "",
    "## Operating arrangement assessment",
  ];
  DIMENSIONS.forEach((item, index) => {
    lines.push("", `### ${index + 1}. ${item.label}`, "", `Assessment: ${STATUS_LABEL[input.statuses[item.id]]}`, "", "Supporting notes:", "", recorded(input.notes[item.id]));
  });
  lines.push(
    "",
    "## Recorded operating decision",
    DECISION_LABEL[input.decision],
    "",
    "## Decision rationale",
    recorded(input.rationale),
    "",
    "## Proposed accountable owner",
    recorded(input.proposedOwner),
    "",
    "## Operating mandate and decision boundaries",
    recorded(input.mandate),
    "",
    "## Resources, information and support",
    recorded(input.resources),
    "",
    "## Observable evidence",
    recorded(input.evidence),
    "",
    "## Next review condition",
    recorded(input.reviewCondition),
    "",
    "## Transition and continuity arrangements",
    recorded(input.transition),
    "",
    "## Responsibility Transfer Working Agreement",
    "",
    ...workingAgreementLines(input),
    "",
    "## Assessment coverage",
    `${coverage} of seven dimensions reviewed.`,
    "",
    "Assessment coverage indicates how many considerations have been reviewed. It does not establish readiness to transfer responsibility.",
    "",
    "## Important unresolved considerations",
    listDimensions(input, "unresolved"),
    "",
    "## Partly supported considerations",
    listDimensions(input, "partial"),
    "",
    "## Unassessed considerations",
    listDimensions(input, "unassessed"),
    "",
    "## Additional warnings and reminders",
    ...(warnings.length ? warnings.map((item) => `- ${item}`) : ["- None"]),
    "",
    "## Limitations",
    "",
    "This qualitative working document evaluates an operating arrangement rather than the personal competence of a founder or executive.",
    "",
    "It does not establish a validated leadership score or independently verify readiness to transfer responsibility.",
    "",
    "Formal authority, governance, legal obligations, contractual approvals and continuing business commitments remain separate considerations.",
  );
  return lines.join("\n");
}

function listDimensions(input: AssessmentInput, status: DimensionStatus) {
  const items = DIMENSIONS.filter((item) => input.statuses[item.id] === status);
  return items.length ? items.map((item) => `- ${item.label}`).join("\n") : "- None";
}

function workingAgreementLines(input: AssessmentInput) {
  return [
    `Business commitment: ${recorded(input.responsibility)}`,
    `Existing ownership: ${recorded(input.currentOwner)} (${input.ownership})`,
    `Proposed accountable owner: ${recorded(input.proposedOwner)}`,
    `Intended outcome: ${recorded(input.notes.clarity)}`,
    `Decision authority: ${recorded(input.mandate)}`,
    `Information and access: ${recorded(input.notes.information)}`,
    `Resources and capability: ${recorded(input.resources || input.notes.resources)}`,
    `Cross-functional interfaces: ${recorded(input.notes.consequences)}`,
    `Continuing obligations: ${recorded(input.commitments)}`,
    `Transition arrangements: ${recorded(input.transition)}`,
    `Observable evidence: ${recorded(input.evidence)}`,
    `Review and escalation: ${recorded(input.reviewCondition)}`,
    `Unresolved considerations: ${listDimensions(input, "unresolved")}`,
    `Recorded decision: ${DECISION_LABEL[input.decision]}`,
    "This working agreement documents an operating arrangement. It does not independently establish legal authority, contractual approval or formal organisational governance.",
  ];
}

export function generateResponsibilityTransferWorkingAgreement(input: AssessmentInput) {
  return ["# Responsibility Transfer Working Agreement", "", ...workingAgreementLines(input)].join("\n");
}

export function initialStatuses(): Record<DimensionId, DimensionStatus> {
  return { clarity: "unassessed", consequences: "unassessed", authority: "unassessed", information: "unassessed", resources: "unassessed", review: "unassessed", dependency: "unassessed" };
}

export function initialNotes(): Record<DimensionId, string> {
  return { clarity: "", consequences: "", authority: "", information: "", resources: "", review: "", dependency: "" };
}
