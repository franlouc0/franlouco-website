export const DIMENSIONS = [
  {
    id: "strategic",
    title: "Strategic contribution",
    question: "What business objective does this commitment support?",
    guidance: "Describe the intended outcome, its strategic relevance and its relationship with existing priorities.",
  },
  {
    id: "evidence",
    title: "Evidence and uncertainty",
    question: "What supports the decision, and what remains unresolved?",
    guidance: "Identify customer evidence, commercial assumptions, technical requirements, uncertainty and relevant dependencies. Distinguish observed evidence from assumptions.",
  },
  {
    id: "displacement",
    title: "Resource displacement",
    question: "What other priorities may be affected?",
    guidance: "Consider budget, specialist time, management attention, implementation capacity and existing commitments. This is what may become unavailable, not only the direct cost.",
  },
  {
    id: "continuing",
    title: "Continuing organisational responsibility",
    question: "What will the business need to support after implementation?",
    guidance: "Consider maintenance, customer obligations, recurring expenditure, specialist requirements and continuing management attention.",
  },
  {
    id: "enterprise",
    title: "Enterprise consequences",
    question: "How could the commitment affect the wider business?",
    guidance: "Consider financial resources, customer relationships, product direction, organisational capability, business risk and strategic flexibility.",
  },
] as const;

export type DimensionId = (typeof DIMENSIONS)[number]["id"];
export type ReviewStatus = "unreviewed" | "understood" | "investigate" | "material";
export type MandatoryStatus = "unreviewed" | "satisfied" | "unresolved" | "na";
export type Decision = "undecided" | "commit" | "investigate" | "resequence" | "decline";

export const STATUS_LABEL: Record<ReviewStatus, string> = {
  unreviewed: "Not reviewed",
  understood: "Sufficiently understood",
  investigate: "Further investigation required",
  material: "Material unresolved issue",
};

export const MANDATORY_LABEL: Record<MandatoryStatus, string> = {
  unreviewed: "Not reviewed",
  satisfied: "Applicable requirements confirmed satisfied",
  unresolved: "Unresolved mandatory requirements",
  na: "Not applicable, where appropriately established",
};

export const DECISION_LABEL: Record<Decision, string> = {
  undecided: "Not yet decided",
  commit: "Commit",
  investigate: "Investigate further",
  resequence: "Resequence the commitment",
  decline: "Decline",
};

export type ReviewState = {
  initiative: string;
  context: string;
  notes: Record<DimensionId, string>;
  statuses: Record<DimensionId, ReviewStatus>;
  mandatory: MandatoryStatus;
  decision: Decision;
  rationale: string;
  owner: string;
  nextReview: string;
};

export function emptyReview(): ReviewState {
  return {
    initiative: "",
    context: "",
    notes: { strategic: "", evidence: "", displacement: "", continuing: "", enterprise: "" },
    statuses: { strategic: "unreviewed", evidence: "unreviewed", displacement: "unreviewed", continuing: "unreviewed", enterprise: "unreviewed" },
    mandatory: "unreviewed",
    decision: "undecided",
    rationale: "",
    owner: "",
    nextReview: "",
  };
}

export function reviewCounts(state: ReviewState) {
  const statuses = DIMENSIONS.map((item) => state.statuses[item.id]);
  return {
    understood: statuses.filter((status) => status === "understood").length,
    investigate: statuses.filter((status) => status === "investigate").length,
    material: statuses.filter((status) => status === "material").length,
    unreviewed: statuses.filter((status) => status === "unreviewed").length,
    reviewed: statuses.filter((status) => status !== "unreviewed").length,
  };
}

export function isDirty(state: ReviewState) {
  const blank = emptyReview();
  return JSON.stringify(state) !== JSON.stringify(blank);
}

export function reviewWarnings(state: ReviewState) {
  const counts = reviewCounts(state);
  const warnings: string[] = [];
  if (state.mandatory === "unresolved") {
    warnings.push("Mandatory requirements remain unresolved. Commercial attractiveness does not override applicable obligations.");
  }
  if (state.mandatory === "na") {
    warnings.push("Not applicable should rest on an appropriate review. This status does not verify legal compliance.");
  }
  if (counts.understood === 5 && state.mandatory === "unreviewed") {
    warnings.push("Mandatory requirements have not been reviewed. A completed dimension review does not establish readiness to proceed.");
  }
  if (state.decision === "commit" && counts.material > 0) {
    warnings.push("You have recorded a commitment while one or more material issues remain unresolved. Review the implications before proceeding.");
  }
  if (state.decision === "commit" && counts.unreviewed > 0) {
    warnings.push("Some dimensions remain unreviewed. The recorded commitment may require further consideration.");
  }
  if (state.decision === "commit" && counts.investigate > 0) {
    warnings.push("Important information remains outstanding. Establish whether the commitment is appropriate before the investigation is complete.");
  }
  if (state.decision === "commit" && state.mandatory === "unresolved") {
    warnings.push("Applicable mandatory requirements remain unresolved. The recorded decision does not establish authorisation to proceed.");
  }
  if (state.decision === "commit" && state.owner.trim() === "") {
    warnings.push("An accountable decision owner has not been recorded.");
  }
  if (state.decision !== "undecided" && state.rationale.trim() === "") {
    warnings.push("The decision has been recorded without a supporting rationale.");
  }
  return warnings;
}

function blank(value: string) {
  return value.trim() === "" ? "Not recorded." : value.trim();
}

export function decisionBrief(state: ReviewState) {
  const warnings = reviewWarnings(state);
  const lines = [
    "# Executive Decision Review",
    "",
    "## Proposed business commitment",
    "",
    blank(state.initiative),
    "",
    "## Business context",
    "",
    blank(state.context),
    "",
  ];
  DIMENSIONS.forEach((item, index) => {
    lines.push(
      `## ${index + 1}. ${item.title}`,
      "",
      "Review status:",
      "",
      STATUS_LABEL[state.statuses[item.id]],
      "",
      "Supporting considerations:",
      "",
      blank(state.notes[item.id]),
      "",
    );
  });
  lines.push(
    "## Mandatory requirements",
    "",
    MANDATORY_LABEL[state.mandatory],
    "",
    "## Recorded executive decision",
    "",
    DECISION_LABEL[state.decision],
    "",
    "## Decision rationale",
    "",
    blank(state.rationale),
    "",
    "## Accountable decision owner",
    "",
    blank(state.owner),
    "",
    "## Next review condition",
    "",
    blank(state.nextReview),
    "",
    "## Unresolved considerations",
    "",
  );
  const open = DIMENSIONS.filter((item) => state.statuses[item.id] !== "understood");
  if (open.length === 0 && warnings.length === 0) {
    lines.push("No unresolved dimension was recorded. This is not an approval to proceed.", "");
  } else {
    open.forEach((item) => {
      lines.push(`${item.title}: ${STATUS_LABEL[state.statuses[item.id]]}`, "");
    });
    warnings.forEach((warning) => {
      lines.push(warning, "");
    });
  }
  lines.push(
    "## Review limitations",
    "",
    "This qualitative working document does not establish legal compliance, financial suitability, investment readiness or authorisation to accept a business commitment.",
    "",
  );
  return lines.join("\n");
}
