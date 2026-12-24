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
