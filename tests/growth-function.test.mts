import assert from "node:assert/strict";
import { test } from "node:test";
import { close } from "./close.mts";
import { compareCapabilityCost, DEFAULT_COST, type CostInputs } from "../lib/growth-function.ts";

function withInput(patch: Partial<CostInputs>): CostInputs {
  return { ...DEFAULT_COST, ...patch };
}

test("E16 reference capability cost uses the decimal employer rate", () => {
  const result = compareCapabilityCost(DEFAULT_COST);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  close(result.monthlyInternal, 5300);
  close(result.monthlyExternal, 3000);
  close(result.utilisation, 40);
  close(result.equivalence ?? NaN, 70.666667);
  assert.equal(DEFAULT_COST.employerRate, 0.25);
});

test("E16 zero available hours is rejected and zero required hours stays finite", () => {
  assert.equal(compareCapabilityCost(withInput({ usableHours: 0 })).ok, false);
  const idle = compareCapabilityCost(withInput({ requiredHours: 0 }));
  assert.equal(idle.ok, true);
  if (idle.ok) {
    close(idle.monthlyExternal, 0);
    close(idle.utilisation, 0);
    close(idle.unused, 100);
  }
});

test("E16 zero external hourly cost does not invent an equivalence", () => {
  const result = compareCapabilityCost(withInput({ hourlyRate: 0 }));
  assert.equal(result.ok, true);
  if (result.ok) {
    close(result.monthlyExternal, 0);
    assert.equal(result.equivalence, null);
  }
});

test("E16 a different employer rate changes the internal cost", () => {
  const result = compareCapabilityCost(withInput({ employerRate: 0 }));
  assert.equal(result.ok, true);
  if (result.ok) close(result.monthlyInternal, (48000 + 3600) / 12);
});

test("E16 invalid percentages and non-finite values are rejected", () => {
  assert.equal(compareCapabilityCost(withInput({ employerRate: -0.1 })).ok, false);
  assert.equal(compareCapabilityCost(withInput({ salary: Number.NaN })).ok, false);
  assert.equal(compareCapabilityCost(withInput({ hourlyRate: Number.POSITIVE_INFINITY })).ok, false);
});
