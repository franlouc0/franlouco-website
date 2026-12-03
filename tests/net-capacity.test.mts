import assert from "node:assert/strict";
import { test } from "node:test";
import { close } from "./close.mts";
import { computeNetCapacity, type CapacityInputs } from "../lib/net-capacity.ts";

const reference: CapacityInputs = {
  baseline: 12,
  production: 5,
  verification: 2,
  coordination: 1,
  maintenance: 0,
  repetitions: 4,
  hourlyValue: 50,
};

test("E13 reference recovery is time value, not a cash saving", () => {
  const result = computeNetCapacity(reference);
  close(result.netPerRun, 4);
  close(result.monthlyHours, 16);
  close(result.relativePercent ?? NaN, 100 / 3);
  close(result.monthlyValue, 800);
});

test("E13 zero original effort does not invent a relative recovery", () => {
  const result = computeNetCapacity({ ...reference, baseline: 0 });
  assert.equal(result.relativePercent, null);
  close(result.netPerRun, -8);
  close(result.monthlyValue, -8 * 4 * 50);
});

test("E13 revised effort above the original effort is negative recovered capacity", () => {
  const result = computeNetCapacity({ ...reference, production: 20 });
  assert.ok(result.netPerRun < 0);
  assert.ok(result.monthlyHours < 0);
  assert.ok(result.monthlyValue < 0);
});

test("E13 zero occurrences and zero hourly value stay at zero time value", () => {
  const idle = computeNetCapacity({ ...reference, repetitions: 0 });
  close(idle.monthlyHours, 0);
  close(idle.monthlyValue, 0);
  const unpaid = computeNetCapacity({ ...reference, hourlyValue: 0 });
  close(unpaid.monthlyHours, 16);
  close(unpaid.monthlyValue, 0);
});
