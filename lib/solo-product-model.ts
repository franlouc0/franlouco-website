/** Simplified monthly model for an independent product. Not accounting profit. */

export type BreakEvenType = "finite" | "zero-minimum" | "constant-zero" | "not-attainable";

export type CapacityState = "remaining" | "exact" | "deficit" | "none-entered" | "undefined";

export interface SoloProductInputs {
  monthlyCashReceipts: number;
  variablePaymentRate: number;
  fixedMonthlyOperatingPayments: number;
  monthlyFounderOperatingHours: number;
  founderHourlyEconomicValue: number;
  availableMonthlyFounderHours: number;
}

export interface BreakEvenResult {
  type: BreakEvenType;
  receipts: number | null;
}

export interface CapacityResult {
  state: CapacityState;
  remainingHours: number;
  deficitHours: number;
  utilisationPercent: number | null;
}

export interface SoloProductResults {
  variableOperatingPayments: number;
  totalCashOperatingPayments: number;
  cashOperatingContribution: number;
  illustrativeFounderTimeValue: number;
  timeAdjustedEconomicContribution: number;
  cashBreakEven: BreakEvenResult;
  timeAdjustedBreakEven: BreakEvenResult;
  capacity: CapacityResult;
  cashContributionPerFounderHour: number | null;
  additionalReceiptsToTimeAdjustedThreshold: number | null;
}

export const DEFAULT_SOLO_PRODUCT_INPUTS: SoloProductInputs = {
  monthlyCashReceipts: 400,
  variablePaymentRate: 0.08,
  fixedMonthlyOperatingPayments: 50,
  monthlyFounderOperatingHours: 12,
  founderHourlyEconomicValue: 40,
  availableMonthlyFounderHours: 20,
};

const NEAR_ZERO = 1e-8;

export function nearZero(value: number): boolean {
  return Math.abs(value) < NEAR_ZERO;
}

export function cashOperatingContribution(
  receipts: number,
  variableRate: number,
  fixedPayments: number,
): number {
  return receipts * (1 - variableRate) - fixedPayments;
}

export function timeAdjustedContribution(
  receipts: number,
  variableRate: number,
  fixedPayments: number,
  hours: number,
  hourlyValue: number,
): number {
  return cashOperatingContribution(receipts, variableRate, fixedPayments) - hours * hourlyValue;
}

export function calculateBreakEven(
  variableRate: number,
  economicCommitment: number,
): BreakEvenResult {
  if (variableRate > 1 + NEAR_ZERO) {
    return { type: "not-attainable", receipts: null };
  }
  if (Math.abs(variableRate - 1) <= NEAR_ZERO) {
    if (economicCommitment <= NEAR_ZERO) return { type: "constant-zero", receipts: null };
    return { type: "not-attainable", receipts: null };
  }
  if (economicCommitment <= NEAR_ZERO) return { type: "zero-minimum", receipts: 0 };
  return { type: "finite", receipts: economicCommitment / (1 - variableRate) };
}

export function calculateCapacity(requiredHours: number, availableHours: number): CapacityResult {
  const remaining = availableHours - requiredHours;
  if (availableHours <= NEAR_ZERO) {
    if (requiredHours <= NEAR_ZERO) {
      return { state: "none-entered", remainingHours: 0, deficitHours: 0, utilisationPercent: null };
    }
    return {
      state: "undefined",
      remainingHours: remaining,
      deficitHours: requiredHours,
      utilisationPercent: null,
    };
  }
  const utilisation = (requiredHours / availableHours) * 100;
  if (nearZero(remaining)) {
    return { state: "exact", remainingHours: 0, deficitHours: 0, utilisationPercent: utilisation };
  }
  if (remaining > 0) {
    return { state: "remaining", remainingHours: remaining, deficitHours: 0, utilisationPercent: utilisation };
  }
  return {
    state: "deficit",
    remainingHours: remaining,
    deficitHours: requiredHours - availableHours,
    utilisationPercent: utilisation,
  };
}

export function calculateSoloProductSustainability(input: SoloProductInputs): SoloProductResults {
  const variableOperatingPayments = input.monthlyCashReceipts * input.variablePaymentRate;
  const totalCashOperatingPayments = variableOperatingPayments + input.fixedMonthlyOperatingPayments;
  const cash = input.monthlyCashReceipts - totalCashOperatingPayments;
  const timeValue = input.monthlyFounderOperatingHours * input.founderHourlyEconomicValue;
  const adjusted = cash - timeValue;
  const cashBreakEven = calculateBreakEven(input.variablePaymentRate, input.fixedMonthlyOperatingPayments);
  const timeAdjustedBreakEven = calculateBreakEven(
    input.variablePaymentRate,
    input.fixedMonthlyOperatingPayments + timeValue,
  );
  const capacity = calculateCapacity(input.monthlyFounderOperatingHours, input.availableMonthlyFounderHours);
  const perHour =
    input.monthlyFounderOperatingHours > NEAR_ZERO ? cash / input.monthlyFounderOperatingHours : null;
  const gap =
    timeAdjustedBreakEven.type === "finite" && timeAdjustedBreakEven.receipts !== null
      ? Math.max(0, timeAdjustedBreakEven.receipts - input.monthlyCashReceipts)
      : null;
  return {
    variableOperatingPayments,
    totalCashOperatingPayments,
    cashOperatingContribution: cash,
    illustrativeFounderTimeValue: timeValue,
    timeAdjustedEconomicContribution: adjusted,
    cashBreakEven,
    timeAdjustedBreakEven,
    capacity,
    cashContributionPerFounderHour: perHour,
    additionalReceiptsToTimeAdjustedThreshold: gap,
  };
}

export const REVENUE_SENSITIVITY_RECEIPTS = [0, 100, 200, 300, 400, 500, 600, 800, 1000];
export const TIME_SENSITIVITY_RECEIPTS = [200, 400, 600, 800, 1000];
export const TIME_SENSITIVITY_HOURS = [4, 8, 12, 16, 20];

export function calculateRevenueSensitivity(input: SoloProductInputs, receipts: number[]) {
  return receipts.map((monthlyCashReceipts) => ({
    monthlyCashReceipts,
    cashOperatingContribution: cashOperatingContribution(
      monthlyCashReceipts,
      input.variablePaymentRate,
      input.fixedMonthlyOperatingPayments,
    ),
    timeAdjustedEconomicContribution: timeAdjustedContribution(
      monthlyCashReceipts,
      input.variablePaymentRate,
      input.fixedMonthlyOperatingPayments,
      input.monthlyFounderOperatingHours,
      input.founderHourlyEconomicValue,
    ),
  }));
}

export function calculateFounderTimeSensitivity(
  input: SoloProductInputs,
  receipts: number[],
  hours: number[],
) {
  return receipts.map((monthlyCashReceipts) => ({
    monthlyCashReceipts,
    byHours: hours.map((monthlyHours) =>
      timeAdjustedContribution(
        monthlyCashReceipts,
        input.variablePaymentRate,
        input.fixedMonthlyOperatingPayments,
        monthlyHours,
        input.founderHourlyEconomicValue,
      ),
    ),
  }));
}

export function calculateRelativeRevenueSensitivity(input: SoloProductInputs) {
  if (input.monthlyCashReceipts <= NEAR_ZERO) return null;
  return [0.5, 0.75, 1, 1.25, 1.5].map((share) => {
    const monthlyCashReceipts = input.monthlyCashReceipts * share;
    return {
      share,
      monthlyCashReceipts,
      cashOperatingContribution: cashOperatingContribution(
        monthlyCashReceipts,
        input.variablePaymentRate,
        input.fixedMonthlyOperatingPayments,
      ),
      timeAdjustedEconomicContribution: timeAdjustedContribution(
        monthlyCashReceipts,
        input.variablePaymentRate,
        input.fixedMonthlyOperatingPayments,
        input.monthlyFounderOperatingHours,
        input.founderHourlyEconomicValue,
      ),
    };
  });
}

export type InputField =
  | "monthlyCashReceipts"
  | "variablePaymentRatePercent"
  | "fixedMonthlyOperatingPayments"
  | "monthlyFounderOperatingHours"
  | "founderHourlyEconomicValue"
  | "availableMonthlyFounderHours";

export interface FieldValidation {
  field: InputField;
  message: string;
}

function parseAmount(raw: string, field: InputField, label: string, errors: FieldValidation[]): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") {
    errors.push({ field, message: `Enter ${label}.` });
    return null;
  }
  if (!/^\d+(\.\d+)?$/.test(trimmed)) {
    errors.push({ field, message: `${label} must be a finite number of zero or more.` });
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    errors.push({ field, message: `${label} must be a finite number.` });
    return null;
  }
  return value;
}

export function validateSoloProductSustainabilityInputs(raw: Record<InputField, string>): {
  errors: FieldValidation[];
  input: SoloProductInputs | null;
} {
  const errors: FieldValidation[] = [];
  const receipts = parseAmount(raw.monthlyCashReceipts, "monthlyCashReceipts", "monthly customer cash receipts", errors);
  const rate = parseAmount(raw.variablePaymentRatePercent, "variablePaymentRatePercent", "the variable operating payment rate", errors);
  const fixed = parseAmount(raw.fixedMonthlyOperatingPayments, "fixedMonthlyOperatingPayments", "fixed monthly operating payments", errors);
  const hours = parseAmount(raw.monthlyFounderOperatingHours, "monthlyFounderOperatingHours", "founder operating hours", errors);
  const wage = parseAmount(raw.founderHourlyEconomicValue, "founderHourlyEconomicValue", "the illustrative hourly value", errors);
  const available = parseAmount(raw.availableMonthlyFounderHours, "availableMonthlyFounderHours", "available founder hours", errors);
  if (rate !== null && rate > 100) {
    errors.push({
      field: "variablePaymentRatePercent",
      message: "This calculator accepts a variable payment rate from 0% to 100%. It does not model a rate above 100%.",
    });
  }
  if (errors.length || receipts === null || rate === null || fixed === null || hours === null || wage === null || available === null) {
    return { errors, input: null };
  }
  return {
    errors,
    input: {
      monthlyCashReceipts: receipts,
      variablePaymentRate: rate / 100,
      fixedMonthlyOperatingPayments: fixed,
      monthlyFounderOperatingHours: hours,
      founderHourlyEconomicValue: wage,
      availableMonthlyFounderHours: available,
    },
  };
}

export function formatEuro(value: number): string {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  const sign = rounded < 0 ? "-" : "";
  const abs = Math.abs(rounded);
  const [whole, fraction] = abs.toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${sign}€${grouped}.${fraction}`;
}

export function formatHours(value: number): string {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  return `${text} ${text === "1" ? "hour" : "hours"}`;
}

export function formatPercent(value: number): string {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(2)}%`;
}

export function describeBreakEven(result: BreakEvenResult, kind: "cash" | "time"): string {
  if (result.type === "finite" && result.receipts !== null) return formatEuro(result.receipts);
  if (result.type === "zero-minimum") return "€0 minimum under these assumptions";
  if (result.type === "constant-zero") {
    return kind === "cash"
      ? "Cash operating contribution remains zero at all receipt levels."
      : "Time-adjusted contribution remains zero at all receipt levels.";
  }
  return kind === "cash"
    ? "Cash operating break-even is not attainable through additional receipts under these assumptions."
    : "Time-adjusted break-even is not attainable through additional receipts under these assumptions.";
}

export function describeSustainability(result: SoloProductResults): string {
  const cash =
    result.cashOperatingContribution > NEAR_ZERO
      ? "covers the entered cash operating payments"
      : nearZero(result.cashOperatingContribution)
        ? "matches the entered cash operating payments"
        : "does not cover the entered cash operating payments";
  const time =
    result.timeAdjustedEconomicContribution > NEAR_ZERO
      ? "covers the selected economic value of founder time"
      : nearZero(result.timeAdjustedEconomicContribution)
        ? "matches the selected economic value of founder time"
        : "does not cover the selected economic value of founder time";
  const capacity =
    result.capacity.state === "deficit" || result.capacity.state === "undefined"
      ? "The entered operating requirement exceeds the available monthly capacity."
      : result.capacity.state === "exact"
        ? "All entered monthly capacity is required. Unexpected obligations may require additional resources or adjustments."
        : result.capacity.state === "remaining"
          ? "The entered operating requirement is below the available monthly capacity."
          : "No founder operating requirement or available capacity has been entered.";
  return `The product ${cash} and ${time}. ${capacity} Financial contribution, operating capacity and entrepreneurial purpose require separate consideration.`;
}

export interface AttentionInputs {
  available: number;
  protect: number;
  learn: number;
  acquire: number;
  improve: number;
  decide: number;
}

export function calculateAttention(input: AttentionInputs) {
  const allocated = input.protect + input.learn + input.acquire + input.improve + input.decide;
  const remaining = input.available - allocated;
  const utilisation = input.available > NEAR_ZERO ? (allocated / input.available) * 100 : null;
  return { allocated, remaining, utilisation, deficit: remaining < 0 ? -remaining : 0 };
}
