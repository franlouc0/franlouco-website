import assert from "node:assert/strict";
import { test } from "node:test";
import { close, finiteRecord } from "./close.mts";
import {
  calculatePartnershipContribution,
  contributionAt,
  DEFAULT_PARTNERSHIP_INPUTS,
  validatePartnershipContributionInputs,
  type PartnershipInputs,
} from "../lib/partnership-contribution.ts";

function withInput(patch: Partial<PartnershipInputs>): PartnershipInputs {
  return { ...DEFAULT_PARTNERSHIP_INPUTS, ...patch };
}

test("E12 reference partnership contribution matches the audited figures", () => {
  const result = calculatePartnershipContribution(DEFAULT_PARTNERSHIP_INPUTS);
  close(result.incrementalRevenue, 48000);
  close(result.partnerPayments, 7200);
  close(result.contributionPerCustomer, 670);
  close(result.remainingContribution, 14800);
  close(result.continuousThreshold ?? NaN, 17.910448);
  assert.equal(result.wholeCustomerThreshold, 18);
  close(contributionAt(17, DEFAULT_PARTNERSHIP_INPUTS), -610);
  close(contributionAt(18, DEFAULT_PARTNERSHIP_INPUTS), 60);
  finiteRecord(result);
});

test("E12 zero customers leaves the fixed investment unrecovered", () => {
  const result = calculatePartnershipContribution(withInput({ incrementalCustomers: 0 }));
  close(result.remainingContribution, -12000);
  close(result.incrementalRevenue, 0);
  finiteRecord(result);
});

test("E12 a 100 percent partner share cannot be recovered by more customers", () => {
  const result = calculatePartnershipContribution(withInput({ partnerRevenueSharePercent: 100 }));
  close(result.contributionPerCustomer, -350);
  assert.equal(result.volumeThresholdType, "unattainable");
  assert.equal(result.continuousThreshold, null);
  close(result.remainingContribution, 40 * -350 - 12000);
  finiteRecord(result);
});

test("E12 negative unit contribution is unattainable when fixed expenditure remains", () => {
  const result = calculatePartnershipContribution(withInput({ directCostPerCustomer: 2000 }));
  assert.ok(result.contributionPerCustomer < 0);
  assert.equal(result.volumeThresholdType, "unattainable");
  assert.equal(result.wholeCustomerThreshold, null);
});

test("E12 invalid assumptions are rejected without substitution", () => {
  const invalid = validatePartnershipContributionInputs({
    ...DEFAULT_PARTNERSHIP_INPUTS,
    partnerRevenueSharePercent: 140,
  });
  assert.equal(invalid.ok, false);
  const missing = validatePartnershipContributionInputs({
    ...DEFAULT_PARTNERSHIP_INPUTS,
    incrementalCustomers: Number.NaN,
  });
  assert.equal(missing.ok, false);
  const negative = validatePartnershipContributionInputs({
    ...DEFAULT_PARTNERSHIP_INPUTS,
    revenuePerCustomer: -10,
  });
  assert.equal(negative.ok, false);
});
