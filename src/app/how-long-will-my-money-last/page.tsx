import Link from "next/link";
import Hero from "@/components/Hero";
import LongevityCalculator from "@/components/LongevityCalculator";
import Faq from "@/components/Faq";
import CalculatorSchema from "@/components/CalculatorSchema";
import ContentTable from "@/components/ContentTable";
import LastUpdated from "@/components/LastUpdated";
import { fmtUSD } from "@/lib/coastfire";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";
import { parseLongevityShareParams, type SearchParams } from "@/lib/shareParams";

export const metadata = pageMetadata({
  title: "How Long Will My Money Last? Retirement Calculator",
  description:
    "See how many years your retirement savings will last at your withdrawal and expected return. Free calculator with a balance chart, no signup.",
  path: "/how-long-will-my-money-last",
  ogTitle: "How Long Will My Money Last? Retirement Calculator | Coast",
  ogDescription:
    "Free, no signup needed — see exactly how long your retirement savings will last.",
});

const faqItems = [
  {
    question: "How do I calculate how long my retirement savings will last?",
    answer:
      "Start with your current balance, then subtract your annual withdrawal while adding investment growth each year. If growth outpaces withdrawals, the balance can last indefinitely; if withdrawals outpace growth, it depletes at a calculable age. This calculator runs that projection month by month with your own numbers.",
  },
  {
    question: "What withdrawal rate is 'safe' so my money doesn't run out?",
    answer:
      "The traditional guideline is a 4% initial withdrawal rate (adjusted for inflation each year), based on historical market returns holding up over a 30-year retirement. This calculator uses a fixed nominal withdrawal for simplicity — try lowering your withdrawal amount or raising your expected return to see how the runway changes.",
  },
  {
    question: "Is this the same as a Coast FIRE calculator?",
    answer:
      "No — a Coast FIRE calculator answers \"what do I need invested today to reach my number by retirement, with no more contributions.\" This calculator answers the opposite-direction question: \"once I'm withdrawing from savings, how long does the balance actually last?\" Use our Coast FIRE calculator while you're still accumulating; use this one once you're drawing down.",
  },
  {
    question: "What if my money is projected to run out before I expect it to?",
    answer:
      "Try adjusting the inputs: a lower annual withdrawal, a higher expected return (if your portfolio allocation supports it), or a larger starting balance all extend the runway. Delaying retirement to build a larger balance first is another common lever.",
  },
];

export default async function HowLongWillMyMoneyLastPage({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <CalculatorSchema
        idPath="/how-long-will-my-money-last"
        name="How Long Will My Money Last? Retirement Savings Calculator"
        urlPath="/how-long-will-my-money-last"
        description="Free retirement savings calculator. See how long your savings will last at your withdrawal amount and expected return."
      />
      <Hero
        eyebrow="Retirement withdrawals"
        title="How long will"
        emphasis="my money last?"
        suffix=""
        subhead="Enter your savings, annual withdrawals and expected return to estimate how many years your money could last. Compare smaller withdrawals to see how they change your timeline."
      />
      <LongevityCalculator
        initialInputs={parseLongevityShareParams(searchParams)}
        isSignedIn={!!user}
        showSaveExplainer
      />

      <div className="content-section">
        <h2>How many years will my savings cover?</h2>
        <p>
          For a quick estimate with no investment growth, divide your balance by annual
          withdrawals. For example, $500,000 divided by $25,000 a year lasts 20 years.
          If a pension covers $5,000 of that spending from day one, withdrawing $20,000
          a year stretches the same balance to 25 years. Both examples assume fixed
          withdrawals and exclude taxes, fees and inflation.
        </p>
        <p>
          We project your current balance forward month by month: each month it grows by your
          expected return, then your withdrawal comes out. If growth consistently outpaces
          withdrawals, the balance holds steady or keeps growing — otherwise, we estimate the age
          it hits zero.
        </p>
        <h3>Worked example</h3>
        <p>
          At <strong>{fmtUSD(1000000)}</strong> saved, withdrawing <strong>$45,000/year</strong>, with
          a <strong>5% expected annual return</strong> starting at age 60: growth (roughly $50,000/year
          at 5%) slightly outpaces the withdrawal, so the balance holds — a small change in either
          number can flip that balance the other way, which is exactly why it&apos;s worth checking
          your own numbers above rather than relying on a rule of thumb.
        </p>
        <h3>Still building toward retirement?</h3>
        <p>
          If you haven&apos;t retired yet and want to know what you need <em>invested today</em> to
          reach your number, see our <Link href="/">Coast FIRE calculator</Link> or the general{" "}
          <Link href="/fire-calculator">FIRE calculator</Link>.
        </p>
        <h3>How long will $300k, $500k, or $1 million last?</h3>
        <p>
          Jump to a prefilled scenario:{" "}
          <Link href="/how-long-will-300k-last">how long $300k will last</Link>,{" "}
          <Link href="/how-long-will-500k-last">how long $500k will last</Link>, or{" "}
          <Link href="/how-long-will-1-million-last">how long $1 million will last</Link>.
        </p>

        <h2>How long savings last by withdrawal rate and return</h2>
        <p>
          The table starts with $1,000,000 at age 60. Each cell shows two numbers:{" "}
          <strong>years the money lasts with a fixed withdrawal</strong> (what this calculator
          assumes) / <strong>years it lasts if the withdrawal rises 3% a year with inflation</strong>.
          &quot;60+&quot; means the balance doesn&apos;t run out within the calculator&apos;s 60-year
          window.
        </p>
        <ContentTable
          headers={[
            "Annual withdrawal (share of $1,000,000)",
            "3% return",
            "4% return",
            "5% return (page default)",
            "6% return",
          ]}
          rows={[
            ["$30,000 (3.0%)", "60+ / 33.9", "60+ / 41.1", "60+ / 54.9", "60+ / 60+"],
            ["$40,000 (4.0%)", "45.6 / 25.4", "60+ / 29.2", "60+ / 34.9", "60+ / 45.7"],
            ["$45,000 (4.5%)", "36.3 / 22.6", "52.7 / 25.5", "60+ / 29.7", "60+ / 36.5"],
            ["$50,000 (5.0%)", "30.3 / 20.3", "39.3 / 22.7", "60+ / 25.8", "60+ / 30.6"],
            ["$60,000 (6.0%)", "23.0 / 17.0", "27.2 / 18.5", "34.6 / 20.6", "60+ / 23.2"],
            ["$70,000 (7.0%)", "18.7 / 14.6", "21.1 / 15.7", "24.6 / 17.1", "30.9 / 18.8"],
            ["$80,000 (8.0%)", "15.7 / 12.8", "17.2 / 13.6", "19.4 / 14.6", "22.5 / 15.8"],
          ]}
        />
        <p>
          With the page defaults ($45,000 a year, 5% return), the fixed withdrawal lasts 60+ years.
          If that withdrawal rises 3% a year, the same savings run out after about 29.7 years,
          around age 89.7. The fixed-withdrawal result can look safer than an inflation-adjusted
          plan.
        </p>

        <h2>Inflation and real returns</h2>
        <p>
          This calculator uses a fixed nominal withdrawal. It doesn&apos;t raise your spending each
          year for inflation. Over a long retirement, that matters: at 3% inflation, a $45,000
          withdrawal becomes $58,715 in year 10, $78,908 in year 20, and $106,045 in year 30.
        </p>
        <p>Two ways to get a more realistic answer:</p>
        <ul>
          <li>
            <strong>Lower the return.</strong> Enter a real return instead of a nominal one. Real
            return = (1 + nominal return) ÷ (1 + inflation) − 1. For example, a 5% nominal return
            with 3% inflation is about a 1.9% real return. This approximates inflation-adjusted
            withdrawals.
          </li>
          <li>
            <strong>Test a higher withdrawal.</strong> Enter the spending you expect later in
            retirement, not just this year&apos;s spending.
          </li>
        </ul>
        <ContentTable
          headers={["Nominal return", "Inflation", "Real return"]}
          rows={[
            ["4%", "3%", "0.97%"],
            ["5%", "2%", "2.9%"],
            ["5%", "3%", "1.9%"],
            ["6%", "3%", "2.9%"],
          ]}
        />

        <h2>Withdrawal rates compared</h2>
        <ContentTable
          headers={["Initial withdrawal rate", "What it means on $1,000,000", "Notes"]}
          rows={[
            ["3%", "$30,000/year", "More conservative. Often considered for retirements longer than 30 years."],
            ["3.5%", "$35,000/year", "A middle ground some early retirees use."],
            ["4%", "$40,000/year", "The traditional starting point from the 4% rule, based on 30-year retirements."],
            ["5%", "$50,000/year", "Higher spending. Leaves less margin if markets fall early."],
            ["6%", "$60,000/year", "Aggressive for a long retirement."],
          ]}
        />
        <p>
          The 4% rule assumes withdrawals rise with inflation each year. This calculator keeps the
          withdrawal fixed, so compare the two columns in the table above before relying on a rule
          of thumb.
        </p>

        <h2>Common mistakes</h2>
        <ul>
          <li>
            <strong>Treating a fixed withdrawal as inflation-proof.</strong> Prices rise, and a
            withdrawal that works today may not cover the same lifestyle in 15 years.
          </li>
          <li>
            <strong>Using an average return as if it happens every year.</strong> A market drop
            early in retirement does more damage than the same drop later, because you&apos;re
            withdrawing while the balance is down.
          </li>
          <li>
            <strong>Leaving out taxes.</strong> Withdrawals from tax-deferred accounts are usually
            taxable, so the amount you can spend may be less than the amount you withdraw.
          </li>
          <li>
            <strong>Ignoring one-time costs.</strong> Healthcare, home repairs, and family support
            can create large withdrawals in a single year.
          </li>
          <li>
            <strong>Assuming Social Security starts at retirement.</strong> If it starts later,
            savings may have to carry more of the early years.
          </li>
        </ul>
        <p>
          Still building toward retirement? See the <Link href="/">Coast FIRE calculator</Link> or
          the <Link href="/fire-calculator">FIRE calculator</Link>.
        </p>
      </div>

      <LastUpdated />
      <Faq items={faqItems} />
    </>
  );
}
