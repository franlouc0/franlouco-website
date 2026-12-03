export type PartnershipInputs = {
  assessmentMonths: number;
  incrementalCustomers: number;
  revenuePerCustomer: number;
  directCostPerCustomer: number;
  partnerRevenueSharePercent: number;
  implementationAndOperatingExpenditure: number;
  supportedAvoidedExpenditure: number;
};

export type VolumeThresholdType =
  | "minimum-volume"
  | "already-nonnegative"
  | "unattainable"
  | "constant-zero"
  | "constant-positive"
  | "zero-customers-only"
  | "maximum-volume";

export type PartnershipContribution = {
  incrementalRevenue: number;
  directCustomerCosts: number;
  partnerPayments: number;
  contributionPerCustomer: number;
  netFixedExpenditure: number;
  remainingContribution: number;
  baselineContribution: number;
  volumeThresholdType: VolumeThresholdType;
  continuousThreshold: number | null;
  wholeCustomerThreshold: number | null;
};

export type PartnershipFieldIssue = { field: keyof PartnershipInputs; message: string };

const EPS = 1e-8;
const MAX_MONEY = 1e12;
const MAX_CUSTOMERS = 1e7;

export const DEFAULT_PARTNERSHIP_INPUTS: PartnershipInputs = {
  assessmentMonths: 12,
  incrementalCustomers: 40,
  revenuePerCustomer: 1200,
  directCostPerCustomer: 350,
  partnerRevenueSharePercent: 15,
  implementationAndOperatingExpenditure: 12000,
  supportedAvoidedExpenditure: 0,
};

export function contributionAt(customers: number, inputs: PartnershipInputs): number {
  const share = inputs.partnerRevenueSharePercent / 100;
  const perCustomer = inputs.revenuePerCustomer * (1 - share) - inputs.directCostPerCustomer;
  const netFixed = inputs.implementationAndOperatingExpenditure - inputs.supportedAvoidedExpenditure;
  return customers * perCustomer - netFixed;
}

function nearlyZero(value: number) {
  return Math.abs(value) <= EPS;
}

function minimumWholeCustomers(perCustomer: number, netFixed: number): number {
  let candidate = Math.max(0, Math.round(netFixed / perCustomer));
  if (contributionFromParts(candidate, perCustomer, netFixed) < -EPS) candidate += 1;
  while (candidate > 0 && contributionFromParts(candidate - 1, perCustomer, netFixed) >= -EPS) candidate -= 1;
  while (contributionFromParts(candidate, perCustomer, netFixed) < -EPS) candidate += 1;
  return candidate;
}

function maximumWholeCustomers(perCustomer: number, netFixed: number): number {
  const continuous = -netFixed / Math.abs(perCustomer);
  let candidate = Math.floor(continuous + EPS);
  if (candidate < 0) candidate = 0;
  while (candidate >= 0 && contributionFromParts(candidate, perCustomer, netFixed) < -EPS) candidate -= 1;
  while (contributionFromParts(candidate + 1, perCustomer, netFixed) >= -EPS) candidate += 1;
  return Math.max(0, candidate);
}

function contributionFromParts(customers: number, perCustomer: number, netFixed: number) {
  return customers * perCustomer - netFixed;
}

export function calculatePartnershipVolumeThreshold(inputs: PartnershipInputs): Pick<
  PartnershipContribution,
  "volumeThresholdType" | "continuousThreshold" | "wholeCustomerThreshold" | "contributionPerCustomer" | "netFixedExpenditure" | "baselineContribution"
> {
  const share = inputs.partnerRevenueSharePercent / 100;
  const contributionPerCustomer = inputs.revenuePerCustomer * (1 - share) - inputs.directCostPerCustomer;
  const netFixedExpenditure = inputs.implementationAndOperatingExpenditure - inputs.supportedAvoidedExpenditure;
  const baselineContribution = -netFixedExpenditure;
  const positiveUnit = contributionPerCustomer > EPS;
  const negativeUnit = contributionPerCustomer < -EPS;
  const zeroUnit = !positiveUnit && !negativeUnit;
  const positiveFixed = netFixedExpenditure > EPS;
  const negativeFixed = netFixedExpenditure < -EPS;
  const zeroFixed = !positiveFixed && !negativeFixed;

  if (positiveUnit && positiveFixed) {
    return {
      contributionPerCustomer,
      netFixedExpenditure,
      baselineContribution,
      volumeThresholdType: "minimum-volume",
      continuousThreshold: netFixedExpenditure / contributionPerCustomer,
      wholeCustomerThreshold: minimumWholeCustomers(contributionPerCustomer, netFixedExpenditure),
    };
  }
  if (positiveUnit && !positiveFixed) {
    return {
      contributionPerCustomer,
      netFixedExpenditure,
      baselineContribution,
      volumeThresholdType: "already-nonnegative",
      continuousThreshold: null,
      wholeCustomerThreshold: 0,
    };
  }
  if (zeroUnit && positiveFixed) {
    return {
      contributionPerCustomer,
      netFixedExpenditure,
      baselineContribution,
      volumeThresholdType: "unattainable",
      continuousThreshold: null,
      wholeCustomerThreshold: null,
    };
  }
  if (zeroUnit && zeroFixed) {
    return {
      contributionPerCustomer,
      netFixedExpenditure,
      baselineContribution,
      volumeThresholdType: "constant-zero",
      continuousThreshold: null,
      wholeCustomerThreshold: null,
    };
  }
  if (zeroUnit && negativeFixed) {
    return {
      contributionPerCustomer,
      netFixedExpenditure,
      baselineContribution,
      volumeThresholdType: "constant-positive",
      continuousThreshold: null,
      wholeCustomerThreshold: null,
    };
  }
  if (negativeUnit && positiveFixed) {
    return {
      contributionPerCustomer,
      netFixedExpenditure,
      baselineContribution,
      volumeThresholdType: "unattainable",
      continuousThreshold: null,
      wholeCustomerThreshold: null,
    };
  }
  if (negativeUnit && zeroFixed) {
    return {
      contributionPerCustomer,
      netFixedExpenditure,
      baselineContribution,
      volumeThresholdType: "zero-customers-only",
      continuousThreshold: 0,
      wholeCustomerThreshold: 0,
    };
  }
  return {
    contributionPerCustomer,
    netFixedExpenditure,
    baselineContribution,
    volumeThresholdType: "maximum-volume",
    continuousThreshold: -netFixedExpenditure / Math.abs(contributionPerCustomer),
    wholeCustomerThreshold: maximumWholeCustomers(contributionPerCustomer, netFixedExpenditure),
  };
}

export function calculatePartnershipContribution(inputs: PartnershipInputs): PartnershipContribution {
  const share = inputs.partnerRevenueSharePercent / 100;
  const incrementalRevenue = inputs.incrementalCustomers * inputs.revenuePerCustomer;
  const directCustomerCosts = inputs.incrementalCustomers * inputs.directCostPerCustomer;
  const partnerPayments = inputs.incrementalCustomers * inputs.revenuePerCustomer * share;
  const threshold = calculatePartnershipVolumeThreshold(inputs);
  const remainingContribution = contributionAt(inputs.incrementalCustomers, inputs);
  if (!Number.isFinite(remainingContribution)) {
    throw new Error("Non-finite partnership contribution");
  }
  return {
    incrementalRevenue,
    directCustomerCosts,
    partnerPayments,
    remainingContribution,
    ...threshold,
  };
}

function finiteNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function validatePartnershipContributionInputs(raw: Partial<Record<keyof PartnershipInputs, unknown>>): { ok: true; inputs: PartnershipInputs } | { ok: false; issues: PartnershipFieldIssue[] } {
  const issues: PartnershipFieldIssue[] = [];
  const months = finiteNumber(raw.assessmentMonths);
  const customers = finiteNumber(raw.incrementalCustomers);
  const revenue = finiteNumber(raw.revenuePerCustomer);
  const cost = finiteNumber(raw.directCostPerCustomer);
  const share = finiteNumber(raw.partnerRevenueSharePercent);
  const fixed = finiteNumber(raw.implementationAndOperatingExpenditure);
  const avoided = finiteNumber(raw.supportedAvoidedExpenditure);

  if (months === null) issues.push({ field: "assessmentMonths", message: "Enter a positive whole number of months." });
  else if (!Number.isInteger(months) || months <= 0 || months > 120) issues.push({ field: "assessmentMonths", message: "Enter a positive whole number of months." });

  if (customers === null) issues.push({ field: "incrementalCustomers", message: "Enter a non-negative customer expectation. An empty field is not zero." });
  else if (customers < 0 || customers > MAX_CUSTOMERS) issues.push({ field: "incrementalCustomers", message: "Enter a non-negative customer expectation within a reasonable bound." });

  const money: Array<[keyof PartnershipInputs, number | null, string]> = [
    ["revenuePerCustomer", revenue, "Enter a non-negative recognised revenue amount."],
    ["directCostPerCustomer", cost, "Enter a non-negative direct cost. A negative cost is not treated as a saving."],
    ["implementationAndOperatingExpenditure", fixed, "Enter a non-negative implementation and operating amount."],
    ["supportedAvoidedExpenditure", avoided, "Enter a non-negative avoided expenditure, or zero."],
  ];
  for (const [field, value, message] of money) {
    if (value === null || value < 0 || value > MAX_MONEY) issues.push({ field, message });
  }
  if (share === null || share < 0 || share > 100) issues.push({ field: "partnerRevenueSharePercent", message: "Enter a partner revenue share from 0 to 100. Values outside that range are not corrected." });

  if (issues.length) return { ok: false, issues };
  return {
    ok: true,
    inputs: {
      assessmentMonths: months as number,
      incrementalCustomers: customers as number,
      revenuePerCustomer: revenue as number,
      directCostPerCustomer: cost as number,
      partnerRevenueSharePercent: share as number,
      implementationAndOperatingExpenditure: fixed as number,
      supportedAvoidedExpenditure: avoided as number,
    },
  };
}

export function calculatePartnershipSensitivity(inputs: PartnershipInputs, multipliers = [0.5, 0.75, 1, 1.25, 1.5]) {
  if (inputs.incrementalCustomers <= EPS) return [];
  return multipliers.map((multiplier) => {
    const customers = inputs.incrementalCustomers * multiplier;
    return { multiplier, customers, contribution: contributionAt(customers, inputs) };
  });
}

export const DEFAULT_VOLUME_ROWS = [0, 10, 12, 17, 18, 20, 30, 40, 50, 60];
export const SHARE_SENSITIVITY_CUSTOMERS = [12, 20, 30, 40, 60];
export const SHARE_SENSITIVITY_RATES = [10, 15, 20, 25, 30];

export function partnershipVolumeTable(inputs: PartnershipInputs = DEFAULT_PARTNERSHIP_INPUTS, volumes = DEFAULT_VOLUME_ROWS) {
  return volumes.map((customers) => ({
    customers,
    revenue: customers * inputs.revenuePerCustomer,
    contribution: contributionAt(customers, { ...inputs, incrementalCustomers: customers }),
  }));
}

export function partnershipShareTable(
  base: PartnershipInputs = DEFAULT_PARTNERSHIP_INPUTS,
  volumes = SHARE_SENSITIVITY_CUSTOMERS,
  rates = SHARE_SENSITIVITY_RATES,
) {
  return volumes.map((customers) => ({
    customers,
    values: rates.map((rate) => contributionAt(customers, { ...base, partnerRevenueSharePercent: rate, incrementalCustomers: customers })),
  }));
}

export function thresholdLabel(result: PartnershipContribution): string {
  switch (result.volumeThresholdType) {
    case "minimum-volume":
      return `Minimum whole-customer requirement: ${result.wholeCustomerThreshold}. Continuous break-even is ${result.continuousThreshold?.toFixed(8)} customers.`;
    case "already-nonnegative":
      return "No positive customer volume is required to cover the entered net fixed expenditure under these assumptions.";
    case "unattainable":
      return result.contributionPerCustomer < -EPS
        ? "Non-negative contribution is not attainable through additional customer volume."
        : "Not attainable through additional customer volume.";
    case "constant-zero":
      return "Modelled contribution remains zero at all customer volumes.";
    case "constant-positive":
      return "Entered avoided expenditure exceeds fixed expenditure. Additional customers do not change contribution.";
    case "zero-customers-only":
      return "Only zero incremental customers produce non-negative contribution under these assumptions.";
    case "maximum-volume":
      return `Contribution declines as incremental customers are added. The entered avoided expenditure supports a non-negative result only up to ${result.wholeCustomerThreshold} customers. Continuous maximum is ${result.continuousThreshold?.toFixed(8)}.`;
  }
}
