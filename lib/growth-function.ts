export const CAPABILITIES = [
  {
    id: "market",
    title: "Market intelligence",
    question: "Can the organisation investigate and maintain useful customer and market knowledge?",
    support: "Customer requirements, purchasing behaviour, commercial objections, competing alternatives and market opportunities.",
  },
  {
    id: "proposition",
    title: "Proposition development",
    question: "Can the organisation develop relevant positioning, messaging and commercial offers?",
    support: "Product value, customer segments, commercial communication, competitive positioning and product information.",
  },
  {
    id: "distribution",
    title: "Distribution",
    question: "Can the organisation establish and evaluate access to appropriate customers?",
    support: "Acquisition mechanisms, commercial channels, partnerships, relevant customer relationships and distribution evidence.",
  },
  {
    id: "value",
    title: "Customer value development",
    question: "Can relevant teams investigate and improve activation, adoption, retention and expansion?",
    support: "Customer experience, product usage, onboarding, continuing value and, where relevant, marketplace interactions.",
  },
  {
    id: "measurement",
    title: "Measurement and learning",
    question: "Can the organisation consistently interpret relevant commercial and customer outcomes?",
    support: "Metric definitions, data quality, commercial reporting, customer evidence, experimentation and decision support.",
  },
  {
    id: "enablement",
    title: "Growth enablement",
    question: "Does the function have the information, tools and working resources required to perform its work?",
    support: "Knowledge accessibility, commercial information, working infrastructure, relevant tools, capability ownership and knowledge continuity.",
  },
] as const;

export type CapabilityId = (typeof CAPABILITIES)[number]["id"];
export type Requirement = "unknown" | "required" | "future" | "not-required";
export type Condition = "unassessed" | "absent" | "dependent" | "established" | "developing";
export type ProposedAction =
  | "undecided"
  | "investigate"
  | "internal"
  | "share"
  | "founder"
  | "external"
  | "hire"
  | "maintain"
  | "defer";

export const REQUIREMENT_LABEL: Record<Requirement, string> = {
  unknown: "Not determined",
  required: "Required now",
  future: "Potential future requirement",
  "not-required": "Not currently required",
};

export const CONDITION_LABEL: Record<Condition, string> = {
  unassessed: "Not assessed",
  absent: "Absent",
  dependent: "Dependent",
  established: "Established",
  developing: "Developing further",
};

export const ACTION_LABEL: Record<ProposedAction, string> = {
  undecided: "Not decided",
  investigate: "Investigate further",
  internal: "Develop internally",
  share: "Share responsibility",
  founder: "Founder-led development",
  external: "External specialist support",
  hire: "Evaluate a dedicated hire",
  maintain: "Maintain existing capability",
  defer: "Defer investment",
};

export const BUSINESS_MODELS = [
  "Not specified",
  "Founder-led B2B SaaS",
  "Product-led SaaS",
  "Multi-sided marketplace",
  "Developer-facing technology",
  "Consumer technology",
  "Other or hybrid",
] as const;

export const COMMERCIAL_CONDITIONS = [
  "Not assessed",
  "Commercial exploration",
  "Early commercial validation",
  "Repeatability development",
  "Growth expansion",
] as const;

export type CapabilityEntry = {
  requirement: Requirement;
  condition: Condition;
  owner: string;
  evidence: string;
  action: ProposedAction;
};

export type AssessmentState = {
  businessModel: (typeof BUSINESS_MODELS)[number];
  commercialCondition: (typeof COMMERCIAL_CONDITIONS)[number];
  mandate: string;
  entries: Record<CapabilityId, CapabilityEntry>;
};

export function emptyEntry(): CapabilityEntry {
  return { requirement: "unknown", condition: "unassessed", owner: "", evidence: "", action: "undecided" };
}

export function emptyAssessment(): AssessmentState {
  return {
    businessModel: "Not specified",
    commercialCondition: "Not assessed",
    mandate: "",
    entries: {
      market: emptyEntry(),
      proposition: emptyEntry(),
      distribution: emptyEntry(),
      value: emptyEntry(),
      measurement: emptyEntry(),
      enablement: emptyEntry(),
    },
  };
}

export function isAssessed(entry: CapabilityEntry): boolean {
  if (entry.requirement === "unknown") return false;
  if (entry.requirement === "not-required") return true;
  return entry.condition !== "unassessed";
}

export function assessmentCoverage(state: AssessmentState): number {
  return CAPABILITIES.filter((item) => isAssessed(state.entries[item.id])).length;
}

export function isDirty(state: AssessmentState): boolean {
  if (state.businessModel !== "Not specified") return true;
  if (state.commercialCondition !== "Not assessed") return true;
  if (state.mandate.trim()) return true;
  return CAPABILITIES.some((item) => {
    const entry = state.entries[item.id];
    return (
      entry.requirement !== "unknown" ||
      entry.condition !== "unassessed" ||
      entry.owner.trim() !== "" ||
      entry.evidence.trim() !== "" ||
      entry.action !== "undecided"
    );
  });
}

export type AssessmentSummary = {
  gaps: string[];
  unassessed: string[];
  established: string[];
  ownership: string[];
  undetermined: string[];
  actions: string[];
  warnings: string[];
};

export function assessmentSummary(state: AssessmentState): AssessmentSummary {
  const gaps: string[] = [];
  const unassessed: string[] = [];
  const established: string[] = [];
  const ownership: string[] = [];
  const undetermined: string[] = [];
  const actions: string[] = [];
  const warnings: string[] = [];

  for (const item of CAPABILITIES) {
    const entry = state.entries[item.id];
    if (entry.requirement === "unknown") undetermined.push(item.title);
    if (entry.requirement === "required" && (entry.condition === "absent" || entry.condition === "dependent")) {
      gaps.push(`${item.title}: ${CONDITION_LABEL[entry.condition]}`);
    }
    if (entry.requirement === "required" && entry.condition === "unassessed") unassessed.push(item.title);
    if (entry.condition === "established" || entry.condition === "developing") {
      established.push(`${item.title}: ${CONDITION_LABEL[entry.condition]}`);
    }
    if (entry.requirement === "required" && entry.owner.trim() === "") ownership.push(item.title);
    if (entry.action !== "undecided") actions.push(`${item.title}: ${ACTION_LABEL[entry.action]}`);

    if (entry.requirement === "required" && entry.condition === "absent" && entry.action === "maintain") {
      warnings.push(`${item.title}: this capability has been reported as absent. Review whether maintaining an existing capability is the appropriate development action.`);
    }
    if (entry.requirement === "not-required" && entry.action === "hire") {
      warnings.push(`${item.title}: you have identified a possible dedicated hire for a capability that is not currently required. Review the commercial justification before proceeding.`);
    }
    if (entry.requirement === "required" && entry.condition === "unassessed" && entry.action === "hire") {
      warnings.push(`${item.title}: the current capability condition has not yet been assessed. Establish the underlying requirement before committing to recruitment.`);
    }
    if (entry.requirement === "required" && entry.condition === "dependent" && entry.owner.trim() === "") {
      warnings.push(`${item.title}: ownership remains unclear for a required capability that depends on an existing arrangement.`);
    }
    if (entry.requirement === "required" && entry.condition === "absent" && entry.action === "defer") {
      warnings.push(`${item.title}: this capability has been identified as currently required but its development has been deferred. Record the reason and consider the consequences for the commercial mandate.`);
    }
    if (entry.condition === "established" && entry.evidence.trim() === "") {
      warnings.push(`${item.title}: Supporting evidence has not been recorded.`);
    }
    if (entry.condition === "developing" && entry.action === "undecided") {
      warnings.push(`${item.title}: consider identifying the intended development action or next review condition.`);
    }
  }

  if (gaps.length === 0 && undetermined.length > 0) {
    warnings.push("No absent or dependent required capabilities have been identified from the responses entered so far. Unassessed and undetermined areas remain relevant.");
  }

  return { gaps, unassessed, established, ownership, undetermined, actions, warnings };
}

function line(label: string, value: string) {
  return `${label}: ${value.trim() ? value.trim() : "Not entered"}`;
}

export function developmentBrief(state: AssessmentState): string {
  const summary = assessmentSummary(state);
  const blocks = CAPABILITIES.map((item, index) => {
    const entry = state.entries[item.id];
    return [
      `### ${index + 1}. ${item.title}`,
      line("Commercial requirement", REQUIREMENT_LABEL[entry.requirement]),
      line("Current condition", CONDITION_LABEL[entry.condition]),
      line("Current owner", entry.owner),
      line("Supporting evidence", entry.evidence),
      line("Proposed development action", ACTION_LABEL[entry.action]),
    ].join("\n\n");
  });
  const list = (items: string[]) => (items.length ? items.map((item) => `- ${item}`).join("\n") : "- None recorded");
  return [
    "# Growth Function Development Brief",
    "## Business context",
    line("Business model", state.businessModel),
    line("Commercial condition", state.commercialCondition),
    line("Commercial mandate", state.mandate),
    "## Capability assessment",
    ...blocks,
    "## Required capabilities with identified gaps",
    list(summary.gaps),
    "## Required capabilities not yet assessed",
    list(summary.unassessed),
    "## Commercial requirements not yet determined",
    list(summary.undetermined),
    "## Ownership requiring clarification",
    list(summary.ownership),
    "## Proposed capability development actions",
    list(summary.actions),
    "## Potential inconsistencies and considerations",
    list(summary.warnings),
    "## Assessment limitations",
    "This qualitative working document does not establish a validated maturity score, automatic recruitment recommendation, financial suitability or approval to increase expenditure.",
    "The appropriate organisational decisions depend on the business's commercial requirements, available evidence, resources and applicable obligations.",
  ].join("\n\n");
}

export type CostInputs = {
  salary: number;
  employerRate: number;
  otherAnnual: number;
  usableHours: number;
  hourlyRate: number;
  requiredHours: number;
  fixedExternal: number;
};

export type CostResult =
  | { ok: false; message: string }
  | {
      ok: true;
      annualInternal: number;
      monthlyInternal: number;
      hourlyInternal: number;
      monthlyExternal: number;
      difference: number;
      equivalence: number | null;
      unused: number;
      shortfall: number;
      utilisation: number;
      equivalenceExceedsCapacity: boolean;
      fixedExceedsInternal: boolean;
    };

function finiteNonNegative(value: number) {
  return Number.isFinite(value) && value >= 0;
}

export function compareCapabilityCost(input: CostInputs): CostResult {
  const { salary, employerRate, otherAnnual, usableHours, hourlyRate, requiredHours, fixedExternal } = input;
  if (![salary, employerRate, otherAnnual, hourlyRate, requiredHours, fixedExternal].every(finiteNonNegative)) {
    return { ok: false, message: "Enter finite, non-negative amounts. Empty values are not treated as zero." };
  }
  if (!(usableHours > 0)) {
    return { ok: false, message: "Estimated usable internal specialist hours must be greater than zero." };
  }
  const annualInternal = salary * (1 + employerRate) + otherAnnual;
  const monthlyInternal = annualInternal / 12;
  const hourlyInternal = monthlyInternal / usableHours;
  const monthlyExternal = hourlyRate * requiredHours + fixedExternal;
  const difference = monthlyInternal - monthlyExternal;
  const rawEquivalence = hourlyRate > 0 ? (monthlyInternal - fixedExternal) / hourlyRate : null;
  const equivalence = rawEquivalence !== null && rawEquivalence >= 0 ? rawEquivalence : null;
  return {
    ok: true,
    annualInternal,
    monthlyInternal,
    hourlyInternal,
    monthlyExternal,
    difference,
    equivalence,
    unused: Math.max(usableHours - requiredHours, 0),
    shortfall: Math.max(requiredHours - usableHours, 0),
    utilisation: (requiredHours / usableHours) * 100,
    equivalenceExceedsCapacity: equivalence !== null && equivalence > usableHours,
    fixedExceedsInternal: fixedExternal > monthlyInternal,
  };
}

export const DEFAULT_COST: CostInputs = {
  salary: 48000,
  employerRate: 0.25,
  otherAnnual: 3600,
  usableHours: 100,
  hourlyRate: 75,
  requiredHours: 40,
  fixedExternal: 0,
};
