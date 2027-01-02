import Link from "next/link";
import Hero from "@/components/Hero";
import CoastCalculator from "@/components/CoastCalculator";
import Faq from "@/components/Faq";
import CalculatorSchema from "@/components/CalculatorSchema";
import ContentTable from "@/components/ContentTable";
import LastUpdated from "@/components/LastUpdated";
import { createClient } from "@/lib/supabase/server";
import { CoastInputs } from "@/lib/coastfire";
import { pageMetadata } from "@/lib/seo";
import { parseCoastShareParams, type SearchParams } from "@/lib/shareParams";

export const metadata = pageMetadata({
  title: "Coast FIRE Retirement Calculator (10-15 Years)",
  description:
    "Are your savings enough to coast if you retire in 10 to 15 years? Free Coast FIRE retirement calculator with a growth chart, no signup.",
  path: "/coast-fire-calculator-retirement",
  ogTitle: "Coast FIRE Retirement Calculator (10-15 Years) | Coast",
  ogDescription:
    "Are your savings enough to coast if you retire in 10 to 15 years? Free Coast FIRE retirement calculator with a growth chart, no signup.",
});

const nearRetirementDefaults: CoastInputs = {
  currentAge: 52,
  retireAge: 65,
  currentSavings: 620000,
  monthlyContribution: 2500,
  annualReturn: 6,
  desiredSpending: 75000,
  swr: 4,
};

const faqItems = [
  {
    question: "Does Coast FIRE still make sense close to retirement?",
    answer:
      "Yes — in fact the closer you are to retirement, the smaller the gap between your coast number and your current savings tends to be, since there's less time for compounding to do the work. Many people within 10-15 years of retirement find they're already coasting, or close to it.",
  },
  {
    question: "Should I use a lower expected return this close to retirement?",
    answer:
      "Many people shift toward a more conservative portfolio (more bonds, fewer stocks) as retirement nears, which typically lowers expected returns. This calculator defaults to 6% for the near-retirement scenario versus 7% for the general case — adjust it to match your actual asset allocation.",
  },
  {
    question: "What if I'm not coasting yet and retirement is close?",
    answer:
      "The calculator will show you the age at which continued contributions cross your required coast number, so you can see whether that lands before or after your target retirement age. If it lands after, you'd need to raise contributions, lower your spending target, or push retirement out.",
  },
  {
    question: "How does safe withdrawal rate affect someone retiring soon?",
    answer:
      "The safe withdrawal rate (commonly 4%, sometimes lowered to 3-3.5% for longer or more conservative retirements) directly sets your retirement number: desired spending divided by the rate. A lower withdrawal rate means a larger retirement number and a larger coast number today.",
  },
];

export default async function CoastFireRetirementPage({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const sharedParams = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <CalculatorSchema
        idPath="/coast-fire-calculator-retirement"
        name="Coast FIRE Retirement Calculator"
        urlPath="/coast-fire-calculator-retirement"
        description="Free Coast FIRE retirement calculator for people within 10-15 years of retirement. See if your savings can already coast."
      />
      <Hero
        eyebrow="Coast FIRE planning"
        title="Can you coast with"
        emphasis="10 to 15 years left?"
        suffix=""
        subhead="Test whether your current savings could reach your retirement goal without new contributions. Try retiring two years later to see how a shorter or longer timeline changes the amount you need today."
      />
      <CoastCalculator
        initialInputs={parseCoastShareParams(sharedParams, nearRetirementDefaults)}
        isSignedIn={!!user}
      />

      <div className="content-section">
        <h2>Coast FIRE with a shorter runway</h2>
        <p>
          The Coast FIRE math doesn&apos;t change based on how close you are to
          retirement — but the result often looks different. With fewer years left for compounding,
          your coast number sits closer to your retirement number, and many people in their 50s and
          60s discover they&apos;ve already crossed it without realizing. For the formula behind the
          result, see how to calculate your{" "}
          <Link href="/coast-fire-number">Coast FIRE number</Link>.
        </p>
        <h3>What to adjust if retirement is near</h3>
        <p>
          Consider a more conservative <strong>expected annual return</strong> if you&apos;ve shifted
          your portfolio toward bonds, and double check your{" "}
          <strong>safe withdrawal rate</strong> — a shorter retirement horizon can sometimes support a
          slightly higher rate than the classic 4% rule, while a longer one may call for lower.
        </p>

        <h2>Coast FIRE numbers by age, close to retirement</h2>
        <p>
          The closer you are to retirement, the less time compounding has to work, so your coast
          number moves closer to your full retirement number. The table below uses this page&apos;s
          default target: retire at 65, spend $75,000 a year in retirement, and use a 4% withdrawal
          rate. That gives a retirement number of $1,875,000. Each column shows the amount you&apos;d
          need invested at that age, with no further contributions, to reach $1,875,000 by 65.
        </p>
        <ContentTable
          headers={[
            "Current age",
            "Years to 65",
            "Coast number at 5%",
            "Coast number at 6% (page default)",
            "Coast number at 7%",
          ]}
          rows={[
            ["45", "20", "$706,668", "$584,634", "$484,536"],
            ["50", "15", "$901,907", "$782,372", "$679,586"],
            ["52", "13", "$994,353", "$879,073", "$778,058"],
            ["55", "10", "$1,151,087", "$1,046,990", "$953,155"],
            ["58", "7", "$1,332,527", "$1,246,982", "$1,167,656"],
            ["60", "5", "$1,469,112", "$1,401,109", "$1,336,849"],
            ["62", "3", "$1,619,695", "$1,574,286", "$1,530,559"],
          ]}
        />
        <p>
          At 6%, a 52-year-old needs $879,073 invested today to coast to 65. A 60-year-old needs
          $1,401,109 for the same target, because there are only 5 years of growth left instead of
          13. For younger ages and other spending targets, see the{" "}
          <Link href="/coast-fire-number-by-age">Coast FIRE number by age</Link> chart.
        </p>

        <h2>Coast numbers by spending target</h2>
        <p>
          Your spending target sets your retirement number, and your retirement number sets your
          coast number. These figures assume you&apos;re 52, plan to retire at 65, expect a 6% annual
          return, and use a 4% withdrawal rate.
        </p>
        <ContentTable
          headers={[
            "Desired annual spending in retirement",
            "Retirement number (4% rule)",
            "Coast number at 52 (retire at 65, 6%)",
          ]}
          rows={[
            ["$50,000", "$1,250,000", "$586,049"],
            ["$60,000", "$1,500,000", "$703,259"],
            ["$75,000", "$1,875,000", "$879,073"],
            ["$90,000", "$2,250,000", "$1,054,888"],
            ["$100,000", "$2,500,000", "$1,172,098"],
          ]}
        />
        <p>
          Lowering planned retirement spending by $15,000 a year, from $75,000 to $60,000, lowers
          the coast number at 52 by $175,814.
        </p>

        <h2>Nominal vs. real returns, and inflation</h2>
        <p>
          This calculator works in nominal dollars, meaning dollars that aren&apos;t adjusted for
          inflation. A 6% nominal return doesn&apos;t mean 6% more buying power each year. Inflation
          takes part of it.
        </p>
        <p>
          To estimate a real (inflation-adjusted) return, use:
        </p>
        <p>
          <strong>Real return = (1 + nominal return) ÷ (1 + inflation) − 1</strong>
        </p>
        <ContentTable
          headers={["Nominal return", "Inflation", "Real return"]}
          rows={[
            ["6%", "2%", "3.9%"],
            ["6%", "3%", "2.9%"],
            ["7%", "2%", "4.9%"],
            ["7%", "3%", "3.9%"],
          ]}
        />
        <p>There are two consistent ways to handle inflation:</p>
        <ul>
          <li>
            <strong>Nominal:</strong> use a nominal return, and enter retirement spending in future
            dollars, meaning what you&apos;ll likely spend at retirement after years of price
            increases.
          </li>
          <li>
            <strong>Real:</strong> use a real return, and enter retirement spending in today&apos;s
            dollars.
          </li>
        </ul>
        <p>
          Don&apos;t mix the two. A nominal return paired with today&apos;s spending makes the coast
          number look smaller than it really is.
        </p>

        <h2>How the expected return and withdrawal rate change the result</h2>
        <p>
          Using this page&apos;s defaults (age 52, retire at 65, $620,000 saved, $2,500/month,
          $75,000 spending), changing one input at a time gives:
        </p>
        <ContentTable
          headers={[
            "Change (other inputs at page defaults)",
            "Retirement number",
            "Coast number at 52",
            "Coast age at $2,500/month",
          ]}
          rows={[
            ["Page defaults: 6% return, 4% withdrawal rate", "$1,875,000", "$879,073", "64.1"],
            ["Expected return 5%", "$1,875,000", "$994,353", "Not reached before 65"],
            ["Expected return 7%", "$1,875,000", "$778,058", "58.6"],
            ["Withdrawal rate 3.5%", "$2,142,857", "$1,004,655", "Not reached before 65"],
            ["Withdrawal rate 4.5%", "$1,666,667", "$781,398", "58.5"],
          ]}
        />
        <p>
          A lower expected return or a lower withdrawal rate raises your coast number. If
          you&apos;ve moved toward a more conservative portfolio, test a lower return before
          deciding you&apos;re already coasting.
        </p>

        <h2>Coast FIRE compared with other FIRE types</h2>
        <ContentTable
          headers={["Approach", "What it means", "Calculator"]}
          rows={[
            [
              "Coast FIRE",
              "Your current savings can grow to your retirement number by your target age with no further contributions. You keep working, but only need to cover current expenses.",
              "Coast FIRE calculator",
            ],
            [
              "Coast FIRE near retirement",
              "The same math with a shorter runway, usually 10-15 years, where the coast number sits closer to the retirement number.",
              "This page",
            ],
            [
              "Full FIRE",
              "Keep contributing until your portfolio reaches your full FI number, then stop working.",
              "FIRE calculator",
            ],
            [
              "Barista FIRE",
              "Step down to part-time work and withdraw a small amount from savings each year to cover the gap, while the portfolio keeps growing toward full retirement.",
              "Barista FIRE calculator",
            ],
            [
              "Drawdown",
              "You've retired and are living off savings. The question becomes how long the balance lasts.",
              "How long will my money last?",
            ],
          ]}
        />
        <p>
          Use the <Link href="/">Coast FIRE calculator</Link> for the general case, the{" "}
          <Link href="/fire-calculator">FIRE calculator</Link> if you want the age you reach full
          financial independence, the{" "}
          <Link href="/barista-fire-calculator">Barista FIRE calculator</Link> for a part-time
          bridge, or see{" "}
          <Link href="/how-long-will-my-money-last">how long your retirement savings will last</Link>{" "}
          once you&apos;re drawing down.
        </p>

        <h2>Common mistakes close to retirement</h2>
        <ul>
          <li>
            <strong>Using a return assumption from your earlier, stock-heavy years.</strong> If your
            mix has shifted toward bonds, a lower expected return is more realistic.
          </li>
          <li>
            <strong>Ignoring inflation.</strong> Spending entered in today&apos;s dollars, paired
            with a nominal return, understates what you&apos;ll need.
          </li>
          <li>
            <strong>Forgetting Social Security or a pension on purpose, or counting on it too much.</strong>{" "}
            This calculator leaves other income out. That makes the result conservative, but
            it&apos;s worth knowing how much of your spending those sources will cover.
          </li>
          <li>
            <strong>Planning on one straight-line return.</strong> Real markets rise and fall. A bad
            stretch right before or after retirement, sometimes called sequence-of-returns risk, can
            change the outcome even if the long-run average holds.
          </li>
          <li>
            <strong>Overlooking healthcare before Medicare.</strong> If you retire before
            you&apos;re eligible, budget for coverage in your spending target.
          </li>
        </ul>
      </div>

      <LastUpdated />
      <Faq items={faqItems} />
    </>
  );
}
