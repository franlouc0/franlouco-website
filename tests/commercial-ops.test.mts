import assert from "node:assert/strict";
import { test } from "node:test";
import { close, finiteRecord } from "./close.mts";
import { computeAbsorption, computeSegment, type AbsorptionInputs } from "../lib/commercial-ops.ts";

const reference: AbsorptionInputs = {
  opportunities: 100,
  conversionPercent: 25,
  hoursPerCustomer: 6,
  availableHours: 100,
  backlog: 5,
};

test("E05 reference absorption matches the audited workload", () => {
  const result = computeAbsorption(reference);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  close(result.expectedNew, 25);
  close(result.requiredHours, 180);
  assert.equal(result.completeCapacity, 16);
  close(result.shortfall, 80);
  close(result.ratioPercent ?? NaN, 180);
  close(result.remaining, 0);
  close(result.outstandingEquivalents, 80 / 6);
  assert.equal(result.notFullyOnboarded, 14);
  finiteRecord(result);
});

test("E05 demand below, equal to, and above capacity", () => {
  const below = computeAbsorption({ opportunities: 10, conversionPercent: 10, hoursPerCustomer: 6, availableHours: 100, backlog: 0 });
  assert.equal(below.ok, true);
  if (below.ok) {
    close(below.requiredHours, 6);
    close(below.shortfall, 0);
    close(below.remaining, 94);
  }

  const equal = computeAbsorption({ opportunities: 10, conversionPercent: 100, hoursPerCustomer: 5, availableHours: 50, backlog: 0 });
  assert.equal(equal.ok, true);
  if (equal.ok) {
    close(equal.requiredHours, 50);
    close(equal.shortfall, 0);
    close(equal.remaining, 0);
    close(equal.ratioPercent ?? NaN, 100);
  }

  const above = computeAbsorption(reference);
  assert.equal(above.ok, true);
  if (above.ok) assert.ok(above.shortfall > 0);
});

test("E05 zero demand and zero available capacity stay finite", () => {
  const none = computeAbsorption({ ...reference, opportunities: 0, backlog: 0 });
  assert.equal(none.ok, true);
  if (none.ok) {
    close(none.expectedNew, 0);
    close(none.requiredHours, 0);
    close(none.remaining, 100);
    assert.equal(none.notFullyOnboarded, 0);
    finiteRecord(none);
  }

  const empty = computeAbsorption({ ...reference, availableHours: 0 });
  assert.equal(empty.ok, true);
  if (empty.ok) {
    assert.equal(empty.completeCapacity, 0);
    assert.equal(empty.ratioPercent, null);
    close(empty.shortfall, 180);
    finiteRecord(empty);
  }
});

test("E05 zero, negative and non-finite effort is rejected", () => {
  for (const hoursPerCustomer of [0, -4, Number.NaN, Number.POSITIVE_INFINITY]) {
    const result = computeAbsorption({ ...reference, hoursPerCustomer });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.match(result.message, /greater than zero/);
      assert.equal(result.message.includes("Infinity"), false);
    }
  }
});

test("E05 invalid conversion, demand and capacity are rejected", () => {
  assert.equal(computeAbsorption({ ...reference, conversionPercent: 101 }).ok, false);
  assert.equal(computeAbsorption({ ...reference, conversionPercent: -1 }).ok, false);
  assert.equal(computeAbsorption({ ...reference, opportunities: -1 }).ok, false);
  assert.equal(computeAbsorption({ ...reference, opportunities: 1.5 }).ok, false);
  assert.equal(computeAbsorption({ ...reference, backlog: Number.NaN }).ok, false);
  assert.equal(computeAbsorption({ ...reference, availableHours: -5 }).ok, false);
});

test("E05 segment economics match the audited references", () => {
  const segmentA = computeSegment({ revenue: 500, directCosts: 300, acquisitionCost: 1200, onboardingCost: 0 });
  assert.equal(segmentA.ok, true);
  if (segmentA.ok) {
    close(segmentA.contribution, 200);
    close(segmentA.marginPercent ?? NaN, 40);
    close(segmentA.paybackMonths ?? NaN, 6);
  }

  const segmentB = computeSegment({ revenue: 200, directCosts: 50, acquisitionCost: 300, onboardingCost: 0 });
  assert.equal(segmentB.ok, true);
  if (segmentB.ok) {
    close(segmentB.contribution, 150);
    close(segmentB.marginPercent ?? NaN, 75);
    close(segmentB.paybackMonths ?? NaN, 2);
  }
});

test("E05 unattainable payback is not a negative or infinite number", () => {
  const zero = computeSegment({ revenue: 100, directCosts: 100, acquisitionCost: 400, onboardingCost: 0 });
  assert.equal(zero.ok, true);
  if (zero.ok) {
    close(zero.contribution, 0);
    assert.equal(zero.paybackMonths, null);
    assert.equal(zero.marginPercent, 0);
  }

  const negative = computeSegment({ revenue: 100, directCosts: 180, acquisitionCost: 400, onboardingCost: 0 });
  assert.equal(negative.ok, true);
  if (negative.ok) {
    close(negative.contribution, -80);
    assert.equal(negative.paybackMonths, null);
    close(negative.marginPercent ?? NaN, -80);
  }

  const noRevenue = computeSegment({ revenue: 0, directCosts: 20, acquisitionCost: 100, onboardingCost: 0 });
  assert.equal(noRevenue.ok, true);
  if (noRevenue.ok) {
    assert.equal(noRevenue.marginPercent, null);
    assert.equal(noRevenue.paybackMonths, null);
  }

  assert.equal(computeSegment({ revenue: -1, directCosts: 0, acquisitionCost: 0, onboardingCost: 0 }).ok, false);
  assert.equal(computeSegment({ revenue: Number.NaN, directCosts: 0, acquisitionCost: 0, onboardingCost: 0 }).ok, false);
});
