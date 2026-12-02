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

export function computeAbsorption(input: AbsorptionInputs): AbsorptionResult {
  const expectedNew = input.opportunities * (input.conversionPercent / 100);
  const totalCustomers = expectedNew + input.backlog;
  const requiredHours = totalCustomers * input.hoursPerCustomer;
  const completeCapacity = Math.floor(input.availableHours / input.hoursPerCustomer);
  const shortfall = Math.max(requiredHours - input.availableHours, 0);
  const remaining = Math.max(input.availableHours - requiredHours, 0);
  const ratioPercent = input.availableHours === 0 ? null : (requiredHours / input.availableHours) * 100;
  return {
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

export function computeSegment(input: SegmentInputs): SegmentResult {
  const contribution = input.revenue - input.directCosts;
  const marginPercent = input.revenue > 0 ? (contribution / input.revenue) * 100 : null;
  const paybackMonths = contribution > 0 ? input.acquisitionCost / contribution : null;
  const combinedMonths = contribution > 0 ? (input.acquisitionCost + input.onboardingCost) / contribution : null;
  return { contribution, marginPercent, paybackMonths, combinedMonths };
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
