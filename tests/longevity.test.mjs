// Run with node --test tests/longevity.test.mjs on Node 24.
import test from "node:test";
import assert from "node:assert/strict";
import { projectLongevity } from "../src/lib/coastfire.ts";

const run = (currentSavings, annualWithdrawal, annualReturn = 0) =>
  projectLongevity({currentAge: 60, currentSavings, annualWithdrawal, annualReturn});

test("fixed withdrawals deplete on the final monthly payment", () => {
  assert.equal(run(500000, 25000).yearsLasting, 20);
  assert.equal(run(500000, 20000).ageMoneyRunsOut, 85);
  assert.equal(run(500000.01, 25000).yearsLasting, 241 / 12);
  assert.equal(run(500000, 0).yearsLasting, null);
  assert.equal(run(0, 25000).yearsLasting, 0);
  assert.ok(run(500000, 25000, 2).yearsLasting > 20);
});

const runInflated = (annualWithdrawal, inflationRate, annualReturn = 5) =>
  projectLongevity({currentAge: 60, currentSavings: 1_000_000, annualWithdrawal, annualReturn, inflationRate});

test("withdrawals rise once a year with inflation", () => {
  assert.equal(runInflated(45000, 3).yearsLasting.toFixed(1), "29.7");
  assert.equal(runInflated(40000, 3, 3).yearsLasting.toFixed(1), "25.4");
  assert.equal(runInflated(80000, 3, 6).yearsLasting.toFixed(1), "15.8");
  assert.ok(runInflated(45000, 3, 0).yearsLasting < 1_000_000 / 45000);
});

test("a missing inflation rate means fixed withdrawals", () => {
  assert.deepEqual(run(1_000_000, 60000, 5), runInflated(60000, 0));
});

test("lastsIndefinitely requires growth to keep pace, not just surviving 60 years", () => {
  const shrinking = runInflated(51000, 0);
  assert.equal(shrinking.yearsLasting, null);
  assert.equal(shrinking.lastsIndefinitely, false);
  assert.equal(runInflated(45000, 0).lastsIndefinitely, true);
  assert.equal(runInflated(18000, 3).lastsIndefinitely, true);
  const slowDecline = runInflated(25000, 3);
  assert.equal(slowDecline.yearsLasting, null);
  assert.equal(slowDecline.lastsIndefinitely, false);
  assert.equal(runInflated(0, 3, 0).lastsIndefinitely, true);
});
