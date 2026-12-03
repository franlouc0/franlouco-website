export type AbsorptionInputs = {
  opportunities: number;
  conversionPercent: number;
  hoursPerCustomer: number;
  availableHours: number;
  backlog: number;
};

export type AbsorptionResult = {
  expectedNew: number;
  totalCustomers: number;
  requiredHours: number;
  completeCapacity: number;
  shortfall: number;
  remaining: number;
  ratioPercent: number | null;
  outstandingEquivalents: number;
  notFullyOnboarded: number;
};

export type AbsorptionComputation =
  | { ok: false; message: string }
  | ({ ok: true } & AbsorptionResult);

function finite(value: number): boolean {
  return Number.isFinite(value);
}

/** Reject inputs that would invent capacity. Zero effort is not unlimited capacity. */
export function computeAbsorption(input: AbsorptionInputs): AbsorptionComputation {
  const issues: string[] = [];
  if (!finite(input.opportunities) || input.opportunities < 0 || !Number.isInteger(input.opportunities)) {
    issues.push("Opportunities must be a whole number of zero or more.");
  }
  if (!finite(input.conversionPercent) || input.conversionPercent < 0 || input.conversionPercent > 100) {
    issues.push("Conversion must be from 0 to 100.");
  }
  if (!finite(input.hoursPerCustomer) || input.hoursPerCustomer <= 0) {
    issues.push("Onboarding effort per customer must be finite and greater than zero. Zero effort is not treated as unlimited capacity.");
  }
  if (!finite(input.availableHours) || input.availableHours < 0) {
    issues.push("Available capacity must be finite and zero or more.");
  }
  if (!finite(input.backlog) || input.backlog < 0 || !Number.isInteger(input.backlog)) {
    issues.push("Existing backlog must be a whole number of zero or more.");
  }
  if (issues.length) return { ok: false, message: issues.join(" ") };

  const expectedNew = input.opportunities * (input.conversionPercent / 100);
  const totalCustomers = expectedNew + input.backlog;
  const requiredHours = totalCustomers * input.hoursPerCustomer;
  const completeCapacity = Math.floor(input.availableHours / input.hoursPerCustomer);
  const shortfall = Math.max(requiredHours - input.availableHours, 0);
  const remaining = Math.max(input.availableHours - requiredHours, 0);
  const ratioPercent = input.availableHours === 0 ? null : (requiredHours / input.availableHours) * 100;
  const result: AbsorptionResult = {
    expectedNew,
    totalCustomers,
    requiredHours,
    completeCapacity,
    shortfall,
    remaining,
    ratioPercent,
    outstandingEquivalents: shortfall / input.hoursPerCustomer,
    notFullyOnboarded: Math.max(totalCustomers - completeCapacity, 0),
  };
  const numbers = Object.values(result).filter((value): value is number => typeof value === "number");
  if (numbers.some((value) => !Number.isFinite(value))) {
    return { ok: false, message: "These inputs do not produce a finite workload. They are not treated as unlimited capacity." };
  }
  return { ok: true, ...result };
}

export type SegmentInputs = {
  revenue: number;
  directCosts: number;
  acquisitionCost: number;
  onboardingCost: number;
};

export type SegmentResult = {
  contribution: number;
  marginPercent: number | null;
  paybackMonths: number | null;
  combinedMonths: number | null;
};

export type SegmentComputation =
  | { ok: false; message: string }
  | ({ ok: true } & SegmentResult);

export function computeSegment(input: SegmentInputs): SegmentComputation {
  const amounts = [input.revenue, input.directCosts, input.acquisitionCost, input.onboardingCost];
  if (!amounts.every((value) => finite(value) && value >= 0)) {
    return {
      ok: false,
      message: "Revenue, costs and investment must be finite and zero or more. Enter a higher cost than revenue when contribution is negative. Do not enter a negative amount.",
    };
  }
  const contribution = input.revenue - input.directCosts;
  const marginPercent = input.revenue > 0 ? (contribution / input.revenue) * 100 : null;
  const paybackMonths = contribution > 0 ? input.acquisitionCost / contribution : null;
  const combinedMonths = contribution > 0 ? (input.acquisitionCost + input.onboardingCost) / contribution : null;
  if ((paybackMonths !== null && !Number.isFinite(paybackMonths)) || (combinedMonths !== null && !Number.isFinite(combinedMonths)) || !Number.isFinite(contribution)) {
    return { ok: false, message: "Payback cannot be represented for these inputs. An unattainable payback is not shown as a negative or infinite number." };
  }
  return { ok: true, contribution, marginPercent, paybackMonths, combinedMonths };
}

export function formatCount(value: number): string {
  if (!Number.isFinite(value)) return "Unavailable";
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, "").replace(/\.0$/, "");
}

export function formatRatio(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "Unavailable";
  const rounded = Math.round(value * 100) / 100;
  const text = Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(2).replace(/0$/, "");
  return `${text}%`;
}

export function formatMonths(value: number | null): string {
  if (value === null || !Number.isFinite(value) || value < 0) return "Unavailable";
  const text = formatCount(value);
  return `${text} ${value === 1 ? "month" : "months"}`;
}
