export const DIMENSIONS = [
  {
    id: "objective",
    title: "Commercial objective clarity",
    question: "Which business outcome should the investment improve?",
    support: "Intended customer behaviour, commercial objectives, the relevant segment, the business outcome and how it would be measured.",
    placeholder: "Describe the intended commercial outcome.",
  },
  {
    id: "evidence",
    title: "Constraint evidence",
    question: "What evidence supports the identified growth constraint?",
    support: "Observed performance, customer behaviour, symptoms, possible explanations and assumptions that are still open.",
    placeholder: "Describe observed performance, customer behaviour or unresolved assumptions.",
  },
  {
    id: "relevance",
    title: "Intervention relevance",
    question: "Can the proposed marketing activity influence the identified condition?",
    support: "The link between the activity and the constraint, what marketing can influence, and what depends on product, sales or operations.",
    placeholder: "Explain how the proposed intervention could address the underlying problem.",
  },
  {
    id: "economics",
    title: "Incremental economics",
    question: "What is known about the expected costs and additional commercial contribution?",
    support: "Expenditure, expected additional customers, contribution, other costs, uncertainty and the period the figures refer to.",
    placeholder: "Describe the financial assumptions, expenditure limits and important uncertainty.",
  },
  {
    id: "alternatives",
    title: "Alternative investment assessment",
    question: "What other uses of the same resources have been considered?",
    support: "Other marketing activity, conversion, product work, customer value, research, or keeping the money unspent.",
    placeholder: "Describe alternative commercial or business investments.",
  },
  {
    id: "criteria",
    title: "Decision criteria",
    question: "What would justify continuing, expanding, adjusting or stopping?",
    support: "Success evidence, what the investigation should teach, expenditure limits, review conditions and who decides.",
    placeholder: "Describe the required evidence and conditions for subsequent decisions.",
  },
] as const;

export type DimensionId = (typeof DIMENSIONS)[number]["id"];
export type AssessmentStatus = "unreviewed" | "understood" | "partial" | "material";
export type InvestmentPurpose = "undetermined" | "exploratory" | "expansion" | "mixed";
export type InvestmentDecision = "undecided" | "increase" | "reallocate" | "investigate" | "redirect" | "defer";

export const STATUS_LABEL: Record<AssessmentStatus, string> = {
  unreviewed: "Not assessed",
  understood: "Sufficiently understood",
  partial: "Partly understood",
  material: "Important unresolved issue",
};

export const PURPOSE_LABEL: Record<InvestmentPurpose, string> = {
  undetermined: "Not determined",
  exploratory: "Exploratory investment",
  expansion: "Expansion investment",
  mixed: "Mixed investment",
};

export const DECISION_LABEL: Record<InvestmentDecision, string> = {
  undecided: "Not yet decided",
  increase: "Increase investment",
  reallocate: "Reallocate existing expenditure",
  investigate: "Conduct a controlled investigation",
  redirect: "Redirect resources",
  defer: "Defer investment",
};

export type DimensionEntry = { status: AssessmentStatus; notes: string };

export type ReadinessState = {
  proposal: string;
  purpose: InvestmentPurpose;
  expenditure: string;
  context: string;
  entries: Record<DimensionId, DimensionEntry>;
  decision: InvestmentDecision;
  rationale: string;
  owner: string;
  review: string;
};

export function emptyReadiness(): ReadinessState {
  const entries = {} as Record<DimensionId, DimensionEntry>;
  for (const item of DIMENSIONS) entries[item.id] = { status: "unreviewed", notes: "" };
  return {
    proposal: "",
    purpose: "undetermined",
    expenditure: "",
    context: "",
    entries,
    decision: "undecided",
    rationale: "",
    owner: "",
    review: "",
  };
}

export function assessmentCoverage(state: ReadinessState): number {
  return DIMENSIONS.filter((item) => state.entries[item.id].status !== "unreviewed").length;
}

export function isReadinessDirty(state: ReadinessState): boolean {
  if (state.proposal.trim() || state.expenditure.trim() || state.context.trim()) return true;
  if (state.purpose !== "undetermined" || state.decision !== "undecided") return true;
  if (state.rationale.trim() || state.owner.trim() || state.review.trim()) return true;
  return DIMENSIONS.some((item) => state.entries[item.id].status !== "unreviewed" || state.entries[item.id].notes.trim() !== "");
}

export type ReadinessSummary = {
  understood: string[];
  partial: string[];
  material: string[];
  unreviewed: string[];
  warnings: string[];
};

function expansionProposed(state: ReadinessState) {
  return state.purpose === "expansion" || state.purpose === "mixed";
}

function exploratoryProposed(state: ReadinessState) {
  return state.purpose === "exploratory" || state.purpose === "mixed" || state.decision === "investigate";
}

export function readinessSummary(state: ReadinessState): ReadinessSummary {
  const understood: string[] = [];
  const partial: string[] = [];
  const material: string[] = [];
  const unreviewed: string[] = [];
  for (const item of DIMENSIONS) {
    const status = state.entries[item.id].status;
    if (status === "understood") understood.push(item.title);
    if (status === "partial") partial.push(item.title);
    if (status === "material") material.push(item.title);
    if (status === "unreviewed") unreviewed.push(item.title);
  }
  const warnings: string[] = [];
  const decided = state.decision !== "undecided";
  if (decided && state.purpose === "undetermined") {
    warnings.push("The investment purpose has not been determined. Consider distinguishing exploratory expenditure from expansion expenditure.");
  }
  if (expansionProposed(state) && state.decision === "increase" && state.entries.economics.status !== "understood") {
    warnings.push("Incremental economics remain insufficiently understood for the proposed expansion investment.");
  }
  if (expansionProposed(state) && (state.entries.evidence.status === "unreviewed" || state.entries.evidence.status === "material")) {
    warnings.push("The evidence supporting the proposed growth constraint remains incomplete or contains an important unresolved issue.");
  }
  if (expansionProposed(state) && (state.entries.relevance.status === "unreviewed" || state.entries.relevance.status === "material")) {
    warnings.push("The relationship between the proposed marketing activity and the underlying commercial condition requires further review.");
  }
  if (state.decision === "increase" && material.length > 0) {
    warnings.push("Important unresolved issues remain despite the recorded decision to increase investment. Record why the proposed commitment remains appropriate.");
  }
  if (state.decision === "increase" && assessmentCoverage(state) < 6) {
    warnings.push("Some investment considerations remain unassessed.");
  }
  if (exploratoryProposed(state) && state.expenditure.trim() === "") {
    warnings.push("Consider establishing an explicit expenditure limit for the investigation.");
  }
  if ((state.purpose === "exploratory" || state.purpose === "mixed") && state.entries.criteria.status !== "understood") {
    warnings.push("Define what evidence the investigation should produce and how it will influence the next investment decision.");
  }
  if (decided && state.rationale.trim() === "") warnings.push("The recorded investment decision has no supporting rationale.");
  if (decided && state.owner.trim() === "") warnings.push("An accountable decision owner has not been recorded.");
  if (decided && state.review.trim() === "") warnings.push("Consider recording when or under which conditions the investment decision should be reviewed.");
  if (state.decision === "increase" && state.entries.alternatives.status === "unreviewed") {
    warnings.push("Other potential uses of the same resources have not yet been assessed.");
  }
  if (material.length === 0 && (unreviewed.length > 0 || partial.length > 0)) {
    warnings.push("No important unresolved issues have been explicitly recorded. Unassessed and partly understood considerations remain relevant.");
  }
  return { understood, partial, material, unreviewed, warnings };
}

function field(label: string, value: string) {
  return `${label}: ${value.trim() ? value.trim() : "Not entered"}`;
}

export function decisionBrief(state: ReadinessState): string {
  const summary = readinessSummary(state);
  const blocks = DIMENSIONS.map((item, index) => {
    const entry = state.entries[item.id];
    return [`### ${index + 1}. ${item.title}`, field("Assessment", STATUS_LABEL[entry.status]), field("Supporting notes", entry.notes)].join("\n\n");
  });
  const list = (items: string[]) => (items.length ? items.map((item) => `- ${item}`).join("\n") : "- None recorded");
  const unresolved = summary.material.map((title) => {
    const item = DIMENSIONS.find((entry) => entry.title === title);
    const notes = item ? state.entries[item.id].notes.trim() : "";
    return notes ? `${title}: ${notes}` : title;
  });
  return [
    "# Marketing Investment Decision Brief",
    "## Proposed investment",
    field("Proposed investment", state.proposal),
    field("Investment purpose", PURPOSE_LABEL[state.purpose]),
    field("Expenditure or budget limit", state.expenditure),
    field("Customer or commercial context", state.context),
    "## Assessment",
    ...blocks,
    "## Recorded investment decision",
    DECISION_LABEL[state.decision],
    field("Decision rationale", state.rationale),
    field("Accountable decision owner", state.owner),
    field("Next review condition", state.review),
    "## Assessment coverage",
    `${assessmentCoverage(state)} of six dimensions reviewed.`,
    "## Important unresolved considerations",
    list(unresolved),
    "## Unassessed considerations",
    list(summary.unreviewed),
    "## Additional warnings and reminders",
    list(summary.warnings),
    "## Assessment limitations",
    "This qualitative working document does not establish a validated readiness score, verified financial suitability or authorisation to increase expenditure.",
    "The appropriate investment decision depends on the business's actual evidence, resources, commercial requirements and applicable obligations.",
  ].join("\n\n");
}

export type ContributionInputs = {
  marketing: number;
  customers: number;
  revenue: number;
  directCost: number;
  fixed: number;
  period: number;
};

export type ContributionResult =
  | { ok: false; message: string }
  | {
      ok: true;
      revenueTotal: number;
      directTotal: number;
      contributionEach: number;
      contributionBefore: number;
      investment: number;
      remaining: number;
      marginalAcquisition: number | null;
      continuousBreakEven: number | null;
      wholeCustomers: number | null;
      breakEvenReason: string | null;
      contributionReturn: number | null;
      maxMarketing: number;
    };

function finiteNonNegative(value: number) {
  return Number.isFinite(value) && value >= 0;
}

function wholeCustomers(value: number) {
  const nearest = Math.round(value);
  if (Math.abs(value - nearest) < 1e-8) return nearest;
  return Math.ceil(value);
}

export function marketingContribution(input: ContributionInputs): ContributionResult {
  const { marketing, customers, revenue, directCost, fixed, period } = input;
  if (![marketing, customers, revenue, directCost, fixed].every(finiteNonNegative) || !(Number.isFinite(period) && period > 0)) {
    return { ok: false, message: "Enter finite, non-negative amounts. The assessment period must be greater than zero. Empty values are not treated as zero." };
  }
  const contributionEach = revenue - directCost;
  const revenueTotal = customers * revenue;
  const directTotal = customers * directCost;
  const contributionBefore = customers * contributionEach;
  const investment = marketing + fixed;
  const remaining = contributionBefore - investment;
  if (![revenueTotal, directTotal, contributionBefore, remaining].every(Number.isFinite)) {
    return { ok: false, message: "These inputs produce a result that cannot be represented. Reduce the values and try again." };
  }
  let continuousBreakEven: number | null = null;
  let whole: number | null = null;
  let breakEvenReason: string | null = null;
  if (contributionEach > 0) {
    continuousBreakEven = investment / contributionEach;
    whole = wholeCustomers(continuousBreakEven);
  } else if (investment > 0 && contributionEach === 0) {
    breakEvenReason = "Expected contribution per incremental customer is zero. Additional customers cannot recover positive entered investment expenditure.";
  } else if (contributionEach < 0) {
    breakEvenReason = "Expected contribution per incremental customer is negative. Increasing customer volume worsens the modelled direct contribution under these assumptions.";
  } else if (investment === 0 && contributionEach === 0) {
    breakEvenReason = "No positive investment expenditure needs to be recovered. Contribution per customer is also zero.";
  }
  return {
    ok: true,
    revenueTotal,
    directTotal,
    contributionEach,
    contributionBefore,
    investment,
    remaining,
    marginalAcquisition: customers > 0 ? marketing / customers : null,
    continuousBreakEven,
    wholeCustomers: whole,
    breakEvenReason,
    contributionReturn: investment > 0 ? (remaining / investment) * 100 : null,
    maxMarketing: contributionBefore - fixed,
  };
}

export const DEFAULT_CONTRIBUTION: ContributionInputs = {
  marketing: 5000,
  customers: 50,
  revenue: 300,
  directCost: 160,
  fixed: 0,
  period: 12,
};

export function sensitivityContribution(customers: number) {
  return 140 * customers - 5000;
}
