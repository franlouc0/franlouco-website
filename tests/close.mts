import assert from "node:assert/strict";

export function close(actual: number, expected: number, tolerance = 1e-4) {
  assert.equal(Number.isFinite(actual), true, `expected a finite number, received ${actual}`);
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${actual} is not within ${tolerance} of ${expected}`,
  );
}

export function finiteRecord(record: Record<string, unknown>) {
  for (const [key, value] of Object.entries(record)) {
    if (typeof value === "number") {
      assert.equal(Number.isFinite(value), true, `${key} is not finite`);
    }
  }
}
