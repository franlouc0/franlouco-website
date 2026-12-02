export type CapacityInputs = {
  baseline: number;
  production: number;
  verification: number;
  coordination: number;
  maintenance: number;
  repetitions: number;
  hourlyValue: number;
};

export type CapacityResult = {
  revised: number;
  netPerRun: number;
  monthlyHours: number;
  relativePercent: number | null;
  monthlyValue: number;
};

export function computeNetCapacity(input: CapacityInputs): CapacityResult {
  const revised = input.production + input.verification + input.coordination + input.maintenance;
  const netPerRun = input.baseline - revised;
  const monthlyHours = netPerRun * input.repetitions;
  const relativePercent = input.baseline === 0 ? null : (netPerRun / input.baseline) * 100;
  return {
    revised,
    netPerRun,
    monthlyHours,
    relativePercent,
    monthlyValue: monthlyHours * input.hourlyValue,
  };
}

export function formatHours(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, "").replace(/\.0$/, "");
  return `${text} ${rounded === 1 || rounded === -1 ? "hour" : "hours"}`;
}

export function formatPercent(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "Unavailable";
  const rounded = Math.round(value * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)}%`;
}

export function formatEuro(value: number): string {
  if (!Number.isFinite(value)) return "Unavailable";
  const abs = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));
  return value < 0 ? `-${abs}` : abs;
}
