import type { ReactNode } from "react";
import Link from "next/link";
import { fmtUSD } from "@/lib/coastfire";
import {
  LONGEVITY_PAGE_DEFAULTS,
  LONGEVITY_RETURNS,
  LONGEVITY_WITHDRAWAL_RATES,
  fmtMonthlyUSD,
  formatYearsPhrase,
  longevityFor,
  longevityYears,
} from "@/lib/seoMath";
import SeoDataTable from "@/components/SeoDataTable";

export interface LongevitySibling {
  href: string;
  label: string;
}

export default function LongevityAmountGuide({
  amount,
  amountLabel,
  monthlySpends,
  uniqueHeading,
  uniqueBody,
  siblings,
}: {
  amount: number;
  amountLabel: string;
  monthlySpends: number[];
  uniqueHeading: string;
  uniqueBody: ReactNode;
  siblings: LongevitySibling[];
}) {
  const { currentAge, annualReturn, withdrawalRate } = LONGEVITY_PAGE_DEFAULTS;
  const defaultWithdrawal = amount * withdrawalRate;
  const defaultResult = longevityFor({
    currentAge,
    currentSavings: amount,
    annualWithdrawal: defaultWithdrawal,
    annualReturn,
  });
  const inflationResult = longevityFor({
    currentAge,
    currentSavings: amount,
    annualWithdrawal: defaultWithdrawal,
    annualReturn,
    inflationRate: 3,
  });

  const rateRows = LONGEVITY_WITHDRAWAL_RATES.map((rate) => {
    const withdrawal = amount * rate;
    return [
      `${(rate * 100).toFixed(0)}%`,
      fmtUSD(withdrawal),
      fmtMonthlyUSD(withdrawal / 12),
      ...LONGEVITY_RETURNS.map((ret) => longevityYears(amount, withdrawal, ret, currentAge)),
    ];
  });

  const monthlyRows = monthlySpends.map((monthly) => [
    fmtMonthlyUSD(monthly),
    fmtUSD(monthly * 12),
    ...LONGEVITY_RETURNS.map((ret) => longevityYears(amount, monthly * 12, ret, currentAge)),
  ]);

  return (
    <div className="seo-guide">
      <div className="seo-callout">
        <p>
          <strong>Direct answer for the prefilled scenario:</strong> Starting at age {currentAge}{" "}
          with {fmtUSD(amount)}, a {(withdrawalRate * 100).toFixed(0)}% first-year withdrawal is{" "}
          {fmtUSD(defaultWithdrawal)} per year ({fmtMonthlyUSD(defaultWithdrawal / 12)} per month).
          At a {annualReturn}% expected return, with that withdrawal held fixed, the portfolio lasts{" "}
          <strong>{formatYearsPhrase(defaultResult)}</strong>. If the withdrawal rises 3% a year with
          inflation instead, it lasts <strong>{formatYearsPhrase(inflationResult)}</strong>. Change the calculator inputs above to
          test a different withdrawal, return, inflation rate, or starting age.
        </p>
      </div>

      <h2>How long {amountLabel} lasts by withdrawal rate and return</h2>
      <p>
        Years below come from the same month-by-month model as the calculator: each month the
        balance grows at the annual return converted to a monthly rate, then one-twelfth of the
        annual withdrawal comes out. Withdrawals stay fixed in nominal dollars. &quot;60+&quot; means
        the balance did not hit zero within the calculator&apos;s 60-year window. Starting age is{" "}
        {currentAge}; changing the start age shifts the depletion age, not the number of years.
      </p>
      <SeoDataTable
        caption={`Years ${fmtUSD(amount)} lasts by withdrawal rate and expected return, starting at age ${currentAge}. Fixed withdrawals.`}
        headers={["Withdrawal rate", "Annual", "Monthly", "3% return", "5% return", "7% return"]}
        rows={rateRows}
      />

      <h3>Same portfolio, monthly spending amounts</h3>
      <p>
        If you think in monthly spending rather than a withdrawal rate, this table uses the same
        model with annual withdrawal = monthly spending × 12.
      </p>
      <SeoDataTable
        caption={`Years ${fmtUSD(amount)} lasts at selected monthly spending levels, starting at age ${currentAge}.`}
        headers={["Monthly spending", "Annual withdrawal", "3% return", "5% return", "7% return"]}
        rows={monthlyRows}
      />

      <h2>Key takeaways</h2>
      <ul className="seo-takeaways">
        <li>
          At a 4% withdrawal and a 5% return, {fmtUSD(amount)} lasts 60+ years in this fixed-withdrawal
          model because growth slightly outpaces spending.
        </li>
        <li>
          Raising the withdrawal rate shortens the runway quickly. At 6% and a 5% return, the same
          starting balance lasts {longevityYears(amount, amount * 0.06, 5, currentAge)} years.
        </li>
        <li>
          A 3% return with a 4% withdrawal depletes {fmtUSD(amount)} in{" "}
          {longevityYears(amount, amount * 0.04, 3, currentAge)} years — return assumptions matter as
          much as the withdrawal rate.
        </li>
        <li>
          These tables do not raise withdrawals each year. If spending rises with inflation, the
          money lasts a shorter time than they show. Enter an inflation rate in the calculator above
          to include it.
        </li>
      </ul>

      <h2>{uniqueHeading}</h2>
      {uniqueBody}

      <h2>Methodology</h2>
      <p>
        Every figure on this page is produced by <code>projectLongevity()</code> in the site&apos;s
        calculator library. The monthly rate is <code>(1 + annualReturn/100)^(1/12) − 1</code>. The
        projection stops at 60 years or when the balance reaches zero, whichever comes first. Taxes,
        Social Security, pensions, and market volatility are not modeled unless a worked example
        on this page changes the withdrawal to illustrate them. These are estimates, not financial
        advice.
      </p>

      <h2>Related calculators</h2>
      <p>Compare this amount with the hub calculator and the neighboring portfolio sizes:</p>
      <div className="related-links">
        {siblings.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <Link href="/">Coast FIRE calculator</Link>
        <Link href="/fire-calculator">FIRE calculator</Link>
      </div>
    </div>
  );
}
