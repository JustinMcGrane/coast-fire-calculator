import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Faq from "@/components/Faq";
import SeoDataTable from "@/components/SeoDataTable";
import { fmtUSD, project } from "@/lib/coastfire";
import { canonicalUrl } from "@/lib/seoMath";

const EXAMPLE = {
  currentAge: 35,
  retireAge: 65,
  annualReturn: 7,
  desiredSpending: 50000,
  swr: 4,
  aheadSavings: 200000,
  behindSavings: 120000,
  behindMonthly: 1000,
} as const;

// Saver A: $200,000 invested, no further contributions.
const ahead = project({
  currentAge: EXAMPLE.currentAge,
  retireAge: EXAMPLE.retireAge,
  currentSavings: EXAMPLE.aheadSavings,
  monthlyContribution: 0,
  annualReturn: EXAMPLE.annualReturn,
  desiredSpending: EXAMPLE.desiredSpending,
  swr: EXAMPLE.swr,
});

// Saver B: $120,000 invested, still contributing $1,000/month.
const behind = project({
  currentAge: EXAMPLE.currentAge,
  retireAge: EXAMPLE.retireAge,
  currentSavings: EXAMPLE.behindSavings,
  monthlyContribution: EXAMPLE.behindMonthly,
  annualReturn: EXAMPLE.annualReturn,
  desiredSpending: EXAMPLE.desiredSpending,
  swr: EXAMPLE.swr,
});

const aheadAt65 = ahead.yearlyCoastOnly[ahead.yearlyCoastOnly.length - 1]?.value ?? 0;
const behindUntouchedAt65 = behind.yearlyCoastOnly[behind.yearlyCoastOnly.length - 1]?.value ?? 0;
const behindCoastAge = behind.coastAgeYears !== null ? behind.coastAgeYears.toFixed(1) : "—";

const returnRows = [5, 6, 7, 8].map((rate) => {
  const result = project({
    currentAge: EXAMPLE.currentAge,
    retireAge: EXAMPLE.retireAge,
    currentSavings: 0,
    monthlyContribution: 0,
    annualReturn: rate,
    desiredSpending: EXAMPLE.desiredSpending,
    swr: EXAMPLE.swr,
  });
  return [`${rate}%`, fmtUSD(result.retirementNumber), fmtUSD(result.coastNumberToday)];
});

const PAGE_PATH = "/what-is-coast-fire";
const PAGE_TITLE = "What Is Coast FIRE? Meaning, Example & Calculator";
const PAGE_DESCRIPTION = `Coast FIRE explained: what it means, the formula, a worked example (${fmtUSD(ahead.coastNumberToday)} at 35 for $50k/yr at 65), and how it differs from Barista and Lean FIRE.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: canonicalUrl(PAGE_PATH) },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: canonicalUrl(PAGE_PATH),
  },
};

const faqItems = [
  {
    question: "What does Coast FIRE mean?",
    answer:
      "Coast FIRE (Financial Independence, Retire Early) means you have already invested enough that, with no further retirement contributions, compound growth alone is expected to reach your full retirement number by your target retirement age. You still work to pay current living expenses, but you no longer need to save for retirement.",
  },
  {
    question: "Is Coast FI the same as Coast FIRE?",
    answer:
      "Yes. Coast FI (coast financial independence) and Coast FIRE describe the same milestone. Some people drop the \"RE\" because coasting usually means you keep working, just without needing to save for retirement.",
  },
  {
    question: "How do I know if I am Coast FIRE?",
    answer:
      "Divide the yearly spending you want in retirement by your withdrawal rate to get your retirement number. Divide that by (1 + expected annual return) raised to the number of years until retirement. If your current invested savings are at or above the result, you are Coast FIRE under those assumptions.",
  },
  {
    question: "How is Coast FIRE different from Barista FIRE?",
    answer:
      "With Coast FIRE your job covers 100% of current spending and the portfolio is left untouched. With Barista FIRE you work part time and withdraw a small amount from the portfolio each year to cover the gap, which slows its growth.",
  },
  {
    question: "Can I stop working once I reach Coast FIRE?",
    answer:
      "No. Coast FIRE only means you can stop saving for retirement. You still need income to cover all of your current living expenses until your target retirement age. Being able to stop working entirely is full FIRE.",
  },
];

export default function WhatIsCoastFirePage() {
  return (
    <>
      <Hero
        eyebrow="What Is Coast FIRE"
        title="What is"
        emphasis="Coast FIRE?"
        suffix=""
        subhead="Coast FIRE is the point where the money you have already invested can grow to your full retirement number on its own. You keep working to cover today's bills, but you no longer have to save for retirement."
      />

      <div className="seo-guide">
        <div className="seo-callout">
          <p>
            <strong>Short answer:</strong> you are Coast FIRE when your invested savings, with no
            further contributions, are expected to grow into the nest egg you need by your target
            retirement age. FIRE stands for Financial Independence, Retire Early. &quot;Coast&quot;
            means letting compound growth carry the portfolio the rest of the way while your
            paycheck covers current spending.
          </p>
        </div>

        <h2>Coast FIRE in plain English</h2>
        <p>
          Most retirement plans assume you contribute every year until you retire. Coast FIRE asks
          a different question: how much would you need invested <em>today</em> so that you could
          stop contributing and still arrive at your retirement number on time? That amount is your
          Coast FIRE number. Once your balance is at or above it, retirement saving becomes
          optional. You could keep saving to retire earlier or with more cushion, or you could use
          that money for something else, such as a lower-paying job you prefer, fewer hours, or
          paying down debt.
        </p>
        <p>
          Coast FIRE is not the same as being able to stop working. You still need earned income to
          cover all of your current living expenses until you retire. The only thing that changes
          is that your retirement accounts no longer need new money to stay on track.
        </p>

        <h2>The Coast FIRE formula</h2>
        <p>Coast FIRE takes two steps:</p>
        <p>
          <strong>Retirement number</strong> = desired annual retirement spending ÷ withdrawal rate
          <br />
          <strong>Coast FIRE number</strong> = retirement number ÷ (1 + expected annual return)
          <sup>years until retirement</sup>
        </p>
        <p>
          The first step finds the future target, often using the 4% rule. The second step
          discounts that target back to today, because money invested now has years to compound.
          For a step-by-step version with more examples, see{" "}
          <Link href="/coast-fire-number">how to calculate your Coast FIRE number</Link>.
        </p>

        <h2>Worked example</h2>
        <p>
          Two savers are both {EXAMPLE.currentAge}, both want to retire at {EXAMPLE.retireAge}, and
          both plan to spend {fmtUSD(EXAMPLE.desiredSpending)} a year in retirement. They assume a{" "}
          {EXAMPLE.annualReturn}% annual return and a {EXAMPLE.swr}% withdrawal rate.
        </p>
        <p>
          Retirement number: {fmtUSD(EXAMPLE.desiredSpending)} ÷ 0.04 ={" "}
          <strong>{fmtUSD(ahead.retirementNumber)}</strong>
          <br />
          Coast FIRE number at {EXAMPLE.currentAge}: {fmtUSD(ahead.retirementNumber)} ÷ 1.07
          <sup>{ahead.yearsToRetire}</sup> = <strong>{fmtUSD(ahead.coastNumberToday)}</strong>
        </p>
        <SeoDataTable
          caption={`Two savers at age ${EXAMPLE.currentAge} with a ${fmtUSD(ahead.coastNumberToday)} Coast FIRE number (retire at ${EXAMPLE.retireAge}, ${EXAMPLE.annualReturn}% return).`}
          headers={["Result", "Saver A", "Saver B"]}
          rows={[
            ["Invested today", fmtUSD(EXAMPLE.aheadSavings), fmtUSD(EXAMPLE.behindSavings)],
            [
              `Balance at ${EXAMPLE.retireAge} with no more contributions`,
              fmtUSD(aheadAt65),
              fmtUSD(behindUntouchedAt65),
            ],
            [
              `Reaches ${fmtUSD(ahead.retirementNumber)} without saving more?`,
              ahead.alreadyCoasting ? "Yes" : "No",
              behind.alreadyCoasting ? "Yes" : "No",
            ],
            [
              "When they reach Coast FIRE",
              ahead.alreadyCoasting ? "Already there" : "Not yet",
              behind.alreadyCoasting
                ? "Already there"
                : `Around age ${behindCoastAge} if contributing ${fmtUSD(EXAMPLE.behindMonthly)}/month`,
            ],
          ]}
        />
        <p>
          Saver A has {fmtUSD(EXAMPLE.aheadSavings)}, which is more than the{" "}
          {fmtUSD(ahead.coastNumberToday)} Coast FIRE number. Left alone, it is projected to grow to
          about {fmtUSD(aheadAt65)} by {EXAMPLE.retireAge}, so Saver A could stop retirement
          contributions now. Saver B has {fmtUSD(EXAMPLE.behindSavings)}. Untouched, that grows to
          about {fmtUSD(behindUntouchedAt65)}, short of the target. If Saver B keeps contributing{" "}
          {fmtUSD(EXAMPLE.behindMonthly)} a month, the balance crosses the rising coast line around
          age {behindCoastAge}, and from then on Saver B could coast too.
        </p>

        <h3>Why the return assumption matters</h3>
        <p>
          The Coast FIRE number is very sensitive to the expected return, because the return is
          compounded over decades. Same example, different returns:
        </p>
        <SeoDataTable
          caption={`Coast FIRE number at age ${EXAMPLE.currentAge} for ${fmtUSD(EXAMPLE.desiredSpending)}/year from age ${EXAMPLE.retireAge}, ${EXAMPLE.swr}% withdrawal rate.`}
          headers={["Expected annual return", "Retirement number", "Coast FIRE number today"]}
          rows={returnRows}
        />

        <h2>Coast FIRE compared with other types of FIRE</h2>
        <p>
          The FIRE community uses several labels. Definitions vary from person to person, but the
          usual meanings are:
        </p>
        <SeoDataTable
          caption="Common FIRE variations and what each one asks of your portfolio."
          headers={["Type", "What it means", "Do you still work?"]}
          rows={[
            [
              "Coast FIRE",
              "Invested savings can grow to the full retirement number with no new contributions.",
              "Yes, enough to cover current spending, but you stop saving for retirement.",
            ],
            [
              "Barista FIRE",
              "Part-time income covers most spending and a small yearly withdrawal covers the rest.",
              "Yes, usually part time.",
            ],
            [
              "Full FIRE",
              "The portfolio is large enough to cover all spending now, typically at a 4% withdrawal rate.",
              "No, work is optional.",
            ],
            [
              "Lean FIRE",
              "Full FIRE on a deliberately small budget, so the target portfolio is smaller.",
              "No, but spending stays tight.",
            ],
            [
              "Fat FIRE",
              "Full FIRE on a larger-than-typical budget, so the target portfolio is bigger.",
              "No.",
            ],
          ]}
        />
        <p>
          Coast FIRE is often a milestone on the way to full FIRE rather than an end point. For a
          detailed side-by-side with numbers, see{" "}
          <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>. To find the
          age you reach full financial independence at your current savings rate, use the{" "}
          <Link href="/fire-calculator">FIRE calculator</Link>.
        </p>

        <h2>How to reach Coast FIRE sooner</h2>
        <ul className="seo-takeaways">
          <li>
            <strong>Invest early.</strong> Money invested in your 20s and early 30s has the most
            years to compound, so each dollar counts for more toward the coast number.
          </li>
          <li>
            <strong>Capture any employer match.</strong> A match adds to your balance without
            extra spending from your paycheck.
          </li>
          <li>
            <strong>Lower your planned retirement spending.</strong> A smaller retirement budget
            shrinks the retirement number, and the coast number shrinks with it.
          </li>
          <li>
            <strong>Retire a little later.</strong> Each extra year before retirement adds a year of
            growth and lowers the amount you need today.
          </li>
        </ul>

        <h2>Assumptions and caveats</h2>
        <ul className="seo-takeaways">
          <li>
            <strong>Returns are not constant.</strong> The formula assumes a steady average return.
            Real markets rise and fall, and a weak decade can leave you below target even if the
            long-run average holds.
          </li>
          <li>
            <strong>Inflation.</strong> The example uses nominal dollars. If you enter retirement
            spending in today&apos;s dollars, pair it with a lower, inflation-adjusted return (for
            example, about 4% to 5% instead of 7%), which raises the coast number.
          </li>
          <li>
            <strong>Taxes, fees, Social Security, and pensions</strong> are not part of the basic
            formula. Fees lower your effective return. Social Security or a pension can lower the
            spending your portfolio must cover.
          </li>
          <li>
            <strong>Coasting removes your margin.</strong> Continuing to contribute, even a little,
            builds a buffer against weaker returns. Recalculate at least once a year.
          </li>
          <li>
            <strong>This is general information, not financial advice.</strong>
          </li>
        </ul>

        <h2>Check your own Coast FIRE number</h2>
        <p>
          Enter your age, savings, contributions, expected return, and retirement spending in the{" "}
          <Link href="/">Coast FIRE calculator</Link> to see your coast number, the age you reach
          it, and a chart of coasting versus continuing to save. To see how the number changes with
          age, look up the <Link href="/coast-fire-number-by-age">Coast FIRE number by age</Link>.
        </p>
        <div className="related-links">
          <Link href="/">Coast FIRE calculator</Link>
          <Link href="/coast-fire-number">How to calculate your Coast FIRE number</Link>
          <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>
          <Link href="/barista-fire-calculator">Barista FIRE calculator</Link>
        </div>
      </div>

      <Faq items={faqItems} />
    </>
  );
}
