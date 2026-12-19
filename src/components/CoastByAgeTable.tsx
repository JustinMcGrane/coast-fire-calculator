"use client";

import { useMemo, useState } from "react";
import { fmtUSD } from "@/lib/coastfire";
import {
  BY_AGE_AGES,
  BY_AGE_DEFAULTS,
  BY_AGE_RETURNS,
  BY_AGE_SPENDING,
  coastNumberAtAge,
  retirementNumber,
} from "@/lib/seoMath";
import SeoDataTable from "@/components/SeoDataTable";

export default function CoastByAgeTable() {
  const [retireAge, setRetireAge] = useState<number>(BY_AGE_DEFAULTS.retireAge);
  const [annualReturn, setAnnualReturn] = useState<number>(BY_AGE_DEFAULTS.annualReturn);
  const swr = BY_AGE_DEFAULTS.swr;

  const spendingRows = useMemo(
    () =>
      BY_AGE_AGES.filter((age) => age < retireAge).map((age) => [
        String(age),
        ...BY_AGE_SPENDING.map((spend) =>
          fmtUSD(
            coastNumberAtAge({
              currentAge: age,
              retireAge,
              desiredSpending: spend,
              annualReturn,
              swr,
            })
          )
        ),
      ]),
    [retireAge, annualReturn, swr]
  );

  const returnRows = useMemo(
    () =>
      BY_AGE_AGES.filter((age) => age < retireAge).map((age) => [
        String(age),
        ...BY_AGE_RETURNS.map((ret) =>
          fmtUSD(
            coastNumberAtAge({
              currentAge: age,
              retireAge,
              desiredSpending: BY_AGE_DEFAULTS.desiredSpending,
              annualReturn: ret,
              swr,
            })
          )
        ),
      ]),
    [retireAge, swr]
  );

  return (
    <div className="seo-guide">
      <h2>Coast FIRE numbers by age</h2>
      <p className="seo-lead">
        Each figure is the amount you would need invested at that age, with no further
        contributions, to grow into the retirement number by the selected retirement age. Defaults
        match the homepage calculator: retire at {BY_AGE_DEFAULTS.retireAge}, {BY_AGE_DEFAULTS.annualReturn}%
        expected annual return, and a {swr}% safe withdrawal rate. Change the controls to recompute
        the same <code>project()</code> math the calculator uses.
      </p>

      <div className="seo-controls">
        <label>
          Retire at age
          <select
            value={retireAge}
            onChange={(e) => setRetireAge(Number(e.target.value))}
          >
            {[60, 65, 67].map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </label>
        <label>
          Expected annual return
          <select
            value={annualReturn}
            onChange={(e) => setAnnualReturn(Number(e.target.value))}
          >
            {BY_AGE_RETURNS.map((ret) => (
              <option key={ret} value={ret}>
                {ret}%
              </option>
            ))}
          </select>
        </label>
      </div>

      <SeoDataTable
        caption={`Coast FIRE number by age and annual retirement spending. Assumes retirement at ${retireAge}, ${annualReturn}% annual return, ${swr}% withdrawal rate.`}
        headers={["Age", ...BY_AGE_SPENDING.map((spend) => `${fmtUSD(spend)}/yr`)]}
        rows={spendingRows}
      />

      <h3>Same $60,000/year target at 5%, 6%, and 7% returns</h3>
      <p className="seo-lead">
        A lower assumed return raises the coast number because compounding does less of the work.
        Retirement number at a {swr}% withdrawal rate:{" "}
        {fmtUSD(retirementNumber(BY_AGE_DEFAULTS.desiredSpending, swr))}.
      </p>
      <SeoDataTable
        caption={`Coast FIRE number by age for $60,000/year spending, retirement at ${retireAge}, 4% withdrawal rate.`}
        headers={["Age", "5% return", "6% return", "7% return"]}
        rows={returnRows}
      />
    </div>
  );
}
