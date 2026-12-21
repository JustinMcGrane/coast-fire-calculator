import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Faq from "@/components/Faq";
import SeoDataTable from "@/components/SeoDataTable";
import WebApplicationJsonLd from "@/components/WebApplicationJsonLd";
import { fmtUSD, project, projectBarista } from "@/lib/coastfire";
import { canonicalUrl } from "@/lib/seoMath";

const PAGE_PATH = "/coast-fire-vs-barista-fire";
const PAGE_TITLE = "Coast FIRE vs Barista FIRE — Side-by-Side Comparison";
const PAGE_DESCRIPTION =
  "Compare Coast FIRE vs Barista FIRE: savings target, part-time work, withdrawals, and a worked example using the same calculator math as this site.";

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

const COMPARE = {
  currentAge: 35,
  retireAge: 60,
  currentSavings: 300000,
  annualReturn: 7,
  desiredSpending: 60000,
  swr: 4,
  baristaGap: 15000,
} as const;

const coast = project({
  currentAge: COMPARE.currentAge,
  retireAge: COMPARE.retireAge,
  currentSavings: COMPARE.currentSavings,
  monthlyContribution: 0,
  annualReturn: COMPARE.annualReturn,
  desiredSpending: COMPARE.desiredSpending,
  swr: COMPARE.swr,
});

const barista = projectBarista({
  currentAge: COMPARE.currentAge,
  retireAge: COMPARE.retireAge,
  currentSavings: COMPARE.currentSavings,
  annualWithdrawal: COMPARE.baristaGap,
  annualReturn: COMPARE.annualReturn,
  desiredSpending: COMPARE.desiredSpending,
  swr: COMPARE.swr,
});

const baristaZero = projectBarista({
  currentAge: COMPARE.currentAge,
  retireAge: COMPARE.retireAge,
  currentSavings: COMPARE.currentSavings,
  annualWithdrawal: 0,
  annualReturn: COMPARE.annualReturn,
  desiredSpending: COMPARE.desiredSpending,
  swr: COMPARE.swr,
});

const baristaGaps = [0, 10000, 15000, 20000, 25000].map((gap) =>
  projectBarista({
    currentAge: COMPARE.currentAge,
    retireAge: COMPARE.retireAge,
    currentSavings: COMPARE.currentSavings,
    annualWithdrawal: gap,
    annualReturn: COMPARE.annualReturn,
    desiredSpending: COMPARE.desiredSpending,
    swr: COMPARE.swr,
  })
);

const coastAtRetirement = coast.yearlyCoastOnly[coast.yearlyCoastOnly.length - 1]?.value ?? 0;

const faqItems = [
  {
    question: "What is the difference between Coast FIRE and Barista FIRE?",
    answer: `Coast FIRE means your investments can grow to your retirement number with zero withdrawals; your job has to cover 100% of current spending. Barista FIRE means you downshift to part-time work and withdraw only the gap. In the worked example on this page, ${fmtUSD(COMPARE.currentSavings)} at age ${COMPARE.currentAge} is already above the ${fmtUSD(coast.coastNumberToday)} coast number, but a ${fmtUSD(COMPARE.baristaGap)}/year gap withdrawal leaves ${fmtUSD(barista.projectedBalanceAtRetirement)} at 60, short of the ${fmtUSD(coast.retirementNumber)} full-retirement target.`,
  },
  {
    question: "Which requires a larger portfolio today?",
    answer: `Pure Coast FIRE needs the coast number: ${fmtUSD(coast.coastNumberToday)} in this example. Barista FIRE can start from a similar balance, but every dollar withdrawn slows growth, so you may still miss the full retirement number even if you could have coasted with zero withdrawals.`,
  },
  {
    question: "Does Barista FIRE replace health insurance planning?",
    answer:
      "Often that is why people pick a barista-style job: some part-time roles include benefits. Neither calculator on this site models premiums. If leaving a full-time job means buying insurance yourself, add that cost to spending before you choose a path.",
  },
  {
    question: "Can I switch from Barista FIRE to Coast FIRE later?",
    answer:
      "Yes. If part-time income later covers all spending, you can stop the gap withdrawal and let the portfolio compound untouched — that is Coast FIRE from that point forward. Recalculate with the Coast FIRE calculator using your new age and balance.",
  },
  {
    question: "Where can I run these numbers myself?",
    answer:
      "Use the Coast FIRE calculator for the zero-withdrawal coast number and coast age. Use the Barista FIRE calculator to test a specific annual gap withdrawal through your full-retirement age.",
  },
];

export default function CoastFireVsBaristaFirePage() {
  return (
    <>
      <WebApplicationJsonLd
        name="Coast FIRE vs Barista FIRE"
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
      />
      <Hero
        eyebrow="Coast FIRE vs Barista FIRE"
        title="Coast FIRE vs"
        emphasis="Barista FIRE"
        subhead="Same destination — a portfolio that can fund retirement — with two different bridges: zero withdrawals while you keep working, or part-time income plus a smaller draw from savings."
      />

      <div className="seo-guide">
        <h2>Side-by-side comparison</h2>
        <p>
          Coast FIRE and Barista FIRE both assume you leave the full-time savings sprint before
          traditional retirement. The split is whether the portfolio is left untouched or tapped
          for a spending gap.
        </p>
        <SeoDataTable
          caption="Coast FIRE vs Barista FIRE on the factors that usually decide the path."
          headers={["Factor", "Coast FIRE", "Barista FIRE"]}
          rows={[
            [
              "Savings target today",
              "Coast number: retirement number discounted to today",
              "Enough that growth minus a yearly gap withdrawal still reaches the full number",
            ],
            [
              "Part-time work",
              "Any job is fine if it covers 100% of current spending",
              "Usually required; income covers most spending",
            ],
            [
              "Withdrawals before full retirement",
              "Zero",
              "A planned annual gap withdrawal",
            ],
            [
              "Health insurance",
              "Depends on the job you keep; not modeled here",
              "Often a reason to pick a benefits-eligible part-time role",
            ],
            [
              "Flexibility",
              "High once spending is fully covered without withdrawals",
              "Medium: you still rely on both wages and the portfolio",
            ],
            [
              "Timeline",
              "Stop retirement contributions at the coast point; keep working as needed",
              "Downshift now; aim to hit the full number by a set retirement age",
            ],
          ]}
        />

        <h2>Worked numeric comparison</h2>
        <p>
          Assumptions, matching the site calculators: age {COMPARE.currentAge}, full retirement at{" "}
          {COMPARE.retireAge}, {fmtUSD(COMPARE.currentSavings)} invested, {COMPARE.annualReturn}%
          expected return, {fmtUSD(COMPARE.desiredSpending)}/year spending in full retirement,{" "}
          {COMPARE.swr}% withdrawal rate. Coast path: zero further contributions and zero
          withdrawals. Barista path: {fmtUSD(COMPARE.baristaGap)}/year withdrawn to cover the gap
          after part-time income. Full retirement number: {fmtUSD(COMPARE.desiredSpending)} ÷ 0.04 ={" "}
          <strong>{fmtUSD(coast.retirementNumber)}</strong>.
        </p>
        <SeoDataTable
          caption={`Worked example at age ${COMPARE.currentAge} with ${fmtUSD(COMPARE.currentSavings)} invested.`}
          headers={["Result", "Coast FIRE", "Barista FIRE"]}
          rows={[
            ["Coast / FI target", fmtUSD(coast.coastNumberToday) + " coast number today", fmtUSD(barista.retirementNumber) + " at age 60"],
            [
              "Already at the coast number?",
              coast.alreadyCoasting ? "Yes" : "No",
              "Not the Barista test — Barista checks the balance at retirement",
            ],
            [
              "Projected balance at 60",
              fmtUSD(coastAtRetirement),
              fmtUSD(barista.projectedBalanceAtRetirement),
            ],
            [
              "Hits the full retirement number?",
              coastAtRetirement >= coast.retirementNumber ? "Yes" : "No",
              barista.meetsTarget ? "Yes" : "No",
            ],
            [
              "Portfolio withdrawals until 60",
              fmtUSD(0) + "/year",
              fmtUSD(COMPARE.baristaGap) + "/year",
            ],
            [
              "Part-time income needed for $60k spending",
              fmtUSD(COMPARE.desiredSpending) + " (no portfolio help)",
              fmtUSD(COMPARE.desiredSpending - COMPARE.baristaGap),
            ],
          ]}
        />
        <p>
          With zero withdrawals, {fmtUSD(COMPARE.currentSavings)} at 35 compounds to{" "}
          <strong>{fmtUSD(coastAtRetirement)}</strong> by 60 — above {fmtUSD(coast.retirementNumber)}.
          The coast number today is <strong>{fmtUSD(coast.coastNumberToday)}</strong>, so this saver
          is already coasting. The same starting balance with a {fmtUSD(COMPARE.baristaGap)} gap
          withdrawal grows to only <strong>{fmtUSD(barista.projectedBalanceAtRetirement)}</strong> by
          60, which does not meet the full target. A Barista path can still be the right lifestyle
          choice; it just needs a smaller gap, a later retirement age, or more starting savings if
          the goal is full FI at 60.
        </p>
        <p>
          Check: Barista FIRE with a {fmtUSD(0)} withdrawal projects{" "}
          {fmtUSD(baristaZero.projectedBalanceAtRetirement)} at 60, matching the Coast FIRE
          coast-only balance. The two calculators agree when the gap is zero.
        </p>

        <h3>How the gap withdrawal changes the age-60 balance</h3>
        <SeoDataTable
          caption={`Barista FIRE projection from age ${COMPARE.currentAge} to ${COMPARE.retireAge} at ${COMPARE.annualReturn}% return.`}
          headers={[
            "Annual gap withdrawal",
            "Balance at 60",
            `Meets ${fmtUSD(coast.retirementNumber)} target?`,
            "Depletes before 60?",
          ]}
          rows={baristaGaps.map((result, i) => {
            const gap = [0, 10000, 15000, 20000, 25000][i];
            return [
              fmtUSD(gap),
              fmtUSD(result.projectedBalanceAtRetirement),
              result.meetsTarget ? "Yes" : "No",
              result.depletesBeforeRetirement
                ? `Yes, around age ${result.depletionAge!.toFixed(1)}`
                : "No",
            ];
          })}
        />

        <h2>Which fits your situation?</h2>
        <p>
          <strong>Coast FIRE fits</strong> if your current work can cover every living expense, you
          are at or near the coast number for your age, and you do not need the portfolio to pay
          bills yet. You can change careers or cut hours only as far as earned income still covers
          spending. To check whether your own balance is past the coast number, run the{" "}
          <Link href="/">Coast FIRE calculator</Link>.
        </p>
        <p>
          <strong>Barista FIRE fits</strong> if you want lower-stress work now, part-time pay covers
          most of your budget, and you accept a slower portfolio climb in exchange for a smaller
          withdrawal. Watch health-insurance costs and keep the gap small enough that the Barista
          calculator still reaches your full number.
        </p>
        <p>
          <strong>Neither is a substitute for full FIRE</strong> if you want work to be optional.
          For that timeline, use the <Link href="/fire-calculator">FIRE calculator</Link>. To look
          up the coast number for your age first, use{" "}
          <Link href="/coast-fire-number-by-age">Coast FIRE number by age</Link>.
        </p>
        <div className="related-links">
          <Link href="/">Coast FIRE calculator</Link>
          <Link href="/barista-fire-calculator">Barista FIRE calculator</Link>
          <Link href="/coast-fire-number">How to calculate your Coast FIRE number</Link>
        </div>
      </div>

      <Faq items={faqItems} />
    </>
  );
}
