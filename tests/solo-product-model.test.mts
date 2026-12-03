import assert from "node:assert/strict";
import { test } from "node:test";
import { close, finiteRecord } from "./close.mts";
import {
  calculateBreakEven,
  calculateCapacity,
  calculateSoloProductSustainability,
  DEFAULT_SOLO_PRODUCT_INPUTS,
  validateSoloProductSustainabilityInputs,
  type SoloProductInputs,
} from "../lib/solo-product-model.ts";
import { soloProductArticle } from "../lib/article-solo-product.ts";

const defaults = DEFAULT_SOLO_PRODUCT_INPUTS;

function withInput(patch: Partial<SoloProductInputs>): SoloProductInputs {
  return { ...defaults, ...patch };
}

test("E08 default sustainability matches the audited reference", () => {
  const result = calculateSoloProductSustainability(defaults);
  close(result.variableOperatingPayments, 32);
  close(result.totalCashOperatingPayments, 82);
  close(result.cashOperatingContribution, 318);
  close(result.illustrativeFounderTimeValue, 480);
  close(result.timeAdjustedEconomicContribution, -162);
  close(result.capacity.remainingHours, 8);
  close(result.capacity.utilisationPercent ?? NaN, 60);
  close((result.capacity.remainingHours / defaults.availableMonthlyFounderHours) * 100, 40);
  assert.equal(result.cashBreakEven.type, "finite");
  close(result.cashBreakEven.receipts ?? NaN, 54.347826);
  assert.equal(result.timeAdjustedBreakEven.type, "finite");
  close(result.timeAdjustedBreakEven.receipts ?? NaN, 576.086957);
  finiteRecord(result);
});

test("E08 editorial states used capacity at 60 percent and remaining capacity at 40 percent", () => {
  assert.match(soloProductArticle.content, /Twelve operating hours represent 60 percent of the entered capacity, leaving eight hours, or 40 percent, available/);
  assert.equal(soloProductArticle.content.includes("eight remain, which is 60 percent"), false);
});

test("E08 zero receipts keep the cash shortfall finite", () => {
  const result = calculateSoloProductSustainability(withInput({ monthlyCashReceipts: 0 }));
  close(result.variableOperatingPayments, 0);
  close(result.cashOperatingContribution, -50);
  close(result.timeAdjustedEconomicContribution, -530);
  finiteRecord(result);
});

test("E08 zero available hours does not invent a utilisation percentage", () => {
  const result = calculateSoloProductSustainability(withInput({ availableMonthlyFounderHours: 0 }));
  assert.equal(result.capacity.state, "undefined");
  assert.equal(result.capacity.utilisationPercent, null);
  close(result.capacity.deficitHours, 12);
  finiteRecord(result);
});

test("E08 overallocation reports a deficit", () => {
  const capacity = calculateCapacity(30, 20);
  assert.equal(capacity.state, "deficit");
  close(capacity.deficitHours, 10);
  close(capacity.utilisationPercent ?? NaN, 150);
});

test("E08 zero founder time value leaves the cash contribution unchanged", () => {
  const result = calculateSoloProductSustainability(withInput({ founderHourlyEconomicValue: 0 }));
  close(result.illustrativeFounderTimeValue, 0);
  close(result.timeAdjustedEconomicContribution, result.cashOperatingContribution);
  close(result.cashOperatingContribution, 318);
});

test("E08 a 100 percent variable rate with a fixed payment has no cash break-even", () => {
  const result = calculateBreakEven(1, 50);
  assert.equal(result.type, "not-attainable");
  assert.equal(result.receipts, null);
});

test("E08 a 100 percent variable rate with no commitment stays at zero", () => {
  const result = calculateBreakEven(1, 0);
  assert.equal(result.type, "constant-zero");
  assert.equal(result.receipts, null);
});

test("E08 validation rejects empty, non-numeric and out-of-range inputs", () => {
  const raw = {
    monthlyCashReceipts: "400",
    variablePaymentRatePercent: "8",
    fixedMonthlyOperatingPayments: "50",
    monthlyFounderOperatingHours: "12",
    founderHourlyEconomicValue: "40",
    availableMonthlyFounderHours: "20",
  };
  assert.equal(validateSoloProductSustainabilityInputs(raw).input?.monthlyCashReceipts, 400);
  assert.equal(validateSoloProductSustainabilityInputs({ ...raw, monthlyCashReceipts: "" }).input, null);
  assert.equal(validateSoloProductSustainabilityInputs({ ...raw, monthlyCashReceipts: "Infinity" }).input, null);
  assert.equal(validateSoloProductSustainabilityInputs({ ...raw, founderHourlyEconomicValue: "NaN" }).input, null);
  assert.equal(validateSoloProductSustainabilityInputs({ ...raw, variablePaymentRatePercent: "150" }).input, null);
  assert.equal(validateSoloProductSustainabilityInputs({ ...raw, availableMonthlyFounderHours: "-1" }).input, null);
});
