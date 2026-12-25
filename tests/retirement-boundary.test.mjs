import test from 'node:test'
import assert from 'node:assert/strict'
import { project, projectBarista, DEFAULT_INPUTS, DEFAULT_BARISTA_INPUTS } from '../src/lib/coastfire.ts'

test('all Coast series stop after 366 months at age 60.5', () => {
  const result = project({ ...DEFAULT_INPUTS, retireAge: 60.5, currentSavings: 1_000_000, monthlyContribution: 0 })
  for (const series of [result.yearlyWithContributions, result.yearlyCoastOnly, result.coastPlan]) {
    assert.equal(series.at(-1).age, 60.5)
    assert.ok(Math.abs(series.at(-1).value - 1_000_000 * 1.07 ** 30.5) < 0.005)
  }
})

test('monthly contributions stop at retirement, including partial years', () => {
  for (const months of [0, 1, 12, 360, 366]) {
    const result = project({ ...DEFAULT_INPUTS, retireAge: 30 + months / 12, currentSavings: 100_000,
      annualReturn: 0, monthlyContribution: 1000 })
    assert.equal(result.yearlyWithContributions.at(-1).value, 100_000 + months * 1000)
    assert.equal(result.yearlyWithContributions.length, 1 + Math.ceil(months / 12))
  }
})

test('Barista depletion before, at and after the final withdrawal', () => {
  const run = currentSavings => projectBarista({ ...DEFAULT_BARISTA_INPUTS, currentSavings, currentAge: 30,
    retireAge: 40, annualWithdrawal: 12_000, annualReturn: 0 })
  assert.equal(run(119_000).depletesBeforeRetirement, true)
  assert.equal(run(120_000).depletesBeforeRetirement, false)
  assert.equal(run(120_000).depletionAge, 40)
  assert.equal(run(120_000).projectedBalanceAtRetirement, 0)
  assert.equal(run(120_001).depletionAge, null)
})
