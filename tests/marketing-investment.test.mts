import assert from "node:assert/strict";
import { test } from "node:test";
import { close } from "./close.mts";
import { DEFAULT_CONTRIBUTION, marketingContribution, type ContributionInputs } from "../lib/marketing-investment.ts";

function withInput(patch: Partial<ContributionInputs>): ContributionInputs {
  return { ...DEFAULT_CONTRIBUTION, ...patch };
}

test("E14 reference marginal investment matches the audited figures", () => {
  const result = marketingContribution(DEFAULT_CONTRIBUTION);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  close(result.contributionEach, 140);
  close(result.remaining, 2000);
  close(result.marginalAcquisition ?? NaN, 100);
  close(result.continuousBreakEven ?? NaN, 35.714286);
  assert.equal(result.wholeCustomers, 36);
});

test("E14 zero customers and zero investment stay interpretable", () => {
  const none = marketingContribution(withInput({ customers: 0 }));
  assert.equal(none.ok, true);
  if (none.ok) {
    close(none.remaining, -5000);
    assert.equal(none.marginalAcquisition, null);
    close(none.continuousBreakEven ?? NaN, 35.714286);
  }

  const free = marketingContribution(withInput({ marketing: 0, fixed: 0 }));
  assert.equal(free.ok, true);
  if (free.ok) {
    close(free.remaining, 7000);
    close(free.continuousBreakEven ?? NaN, 0);
  }
});

test("E14 zero and negative contribution do not invent a customer break-even", () => {
  const flat = marketingContribution(withInput({ revenue: 160 }));
  assert.equal(flat.ok, true);
  if (flat.ok) {
    close(flat.contributionEach, 0);
    assert.equal(flat.continuousBreakEven, null);
    assert.match(flat.breakEvenReason ?? "", /cannot recover/);
  }

  const loss = marketingContribution(withInput({ directCost: 400 }));
  assert.equal(loss.ok, true);
  if (loss.ok) {
    close(loss.contributionEach, -100);
    assert.equal(loss.continuousBreakEven, null);
    assert.match(loss.breakEvenReason ?? "", /negative/);
    close(loss.remaining, -10000);
  }
});

test("E14 invalid inputs are rejected", () => {
  assert.equal(marketingContribution(withInput({ customers: -1 })).ok, false);
  assert.equal(marketingContribution(withInput({ marketing: Number.NaN })).ok, false);
  assert.equal(marketingContribution(withInput({ period: 0 })).ok, false);
  assert.equal(marketingContribution(withInput({ revenue: Number.POSITIVE_INFINITY })).ok, false);
});
