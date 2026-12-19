import Link from "next/link";
import Hero from "@/components/Hero";
import FireCalculator from "@/components/FireCalculator";
import Faq from "@/components/Faq";
import CalculatorSchema from "@/components/CalculatorSchema";
import LastUpdated from "@/components/LastUpdated";
import { DEFAULT_FI_INPUTS, fmtUSD, projectFI } from "@/lib/coastfire";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";
import { parseFiShareParams, type SearchParams } from "@/lib/shareParams";

export const metadata = pageMetadata({
  title: "FIRE Calculator — Your FI Number & FI Age, Free",
  description:
    "Free FIRE calculator — no signup needed. Instantly find the age you reach financial independence and the exact number you need invested to get there.",
  path: "/fire-calculator",
  ogTitle: "FIRE Calculator — Your FI Number & FI Age, Free | Coast",
  ogDescription:
    "Free, no signup needed — find the age you reach financial independence at your current savings rate.",
});

const faqItems = [
  {
    question: "What is a FIRE calculator?",
    answer:
      "A FIRE (Financial Independence, Retire Early) calculator projects your invested savings forward using your current contributions and expected return, to find the age at which your portfolio reaches your FI number — the point where you no longer need employment income to cover your living expenses.",
  },
  {
    question: "How is a FIRE number calculated?",
    answer:
      "Your FI number is your desired annual spending divided by your safe withdrawal rate. For example, $60,000/year at a 4% withdrawal rate gives a $1,500,000 FI number. This calculator then projects your current savings plus ongoing contributions forward to find the age you cross that number.",
  },
  {
    question: "What's the difference between this and a Coast FIRE calculator?",
    answer:
      "A regular FIRE calculator answers \"at my current contribution rate, when do I hit my full number?\" A Coast FIRE calculator answers a different question: \"what would I need invested today, with zero further contributions, to coast to that number by a target age?\" Use this page for the first question; use our Coast FIRE calculator for the second.",
  },
  {
    question: "What withdrawal rate should I use?",
    answer:
      "4% is the traditional \"safe withdrawal rate\" from the Trinity Study, commonly used as a starting point. Some people use 3-3.5% for a longer or more conservative retirement horizon, or up to 4.5-5% for shorter time horizons or more flexible spending.",
  },
  {
    question: "Does this account for Social Security or other income?",
    answer:
      "No — this calculator projects your invested savings only, for simplicity and to give a conservative, self-sufficient number. Any Social Security, pension, or part-time income you expect in retirement would lower the invested amount you actually need.",
  },
];

export default async function FireCalculatorPage({ searchParams }: { searchParams?: SearchParams }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const example = projectFI(DEFAULT_FI_INPUTS);
  const exampleFiAge = example.fiAgeYears?.toFixed(1) ?? "—";
  const exampleYears = example.yearsToFI?.toFixed(1) ?? "—";

  return (
    <>
      <CalculatorSchema
        idPath="/fire-calculator"
        name="FIRE Calculator"
        urlPath="/fire-calculator"
        description="Free FIRE calculator. Find your financial independence number and the age you reach it at your current savings rate."
      />
      <Hero
        eyebrow="FIRE Calculator"
        title="Find your"
        emphasis="financial independence"
        suffix=" number."
        subhead="See the age you reach financial independence at your current savings rate, and the exact number you need invested to get there. Free, unlimited, no account required."
      />
      <FireCalculator initialInputs={parseFiShareParams(searchParams)} isSignedIn={!!user} />

      <div className="content-section">
        <h2>How this FIRE calculator works</h2>
        <p>
          A FIRE calculator finds the exact age you reach financial independence — the point where
          your invested savings can fully cover your living expenses on their own, with no
          employment income required. We calculate your <strong>FI number</strong> first (desired
          annual spending divided by your safe withdrawal rate), then project your current savings
          and monthly contributions forward at your expected annual return to find the exact age
          your balance crosses it.
        </p>
        <h3>Worked example</h3>
        <p>
          At age {DEFAULT_FI_INPUTS.currentAge}, with {fmtUSD(DEFAULT_FI_INPUTS.currentSavings)}{" "}
          saved, {fmtUSD(DEFAULT_FI_INPUTS.monthlyContribution)}/month contributed, a{" "}
          {DEFAULT_FI_INPUTS.annualReturn}% expected return,{" "}
          {fmtUSD(DEFAULT_FI_INPUTS.desiredSpending)}/year desired spending, and a{" "}
          {DEFAULT_FI_INPUTS.swr}% withdrawal rate: your FI number is{" "}
          <strong>{fmtUSD(example.retirementNumber)}</strong>. Projecting forward, that portfolio
          crosses {fmtUSD(example.retirementNumber)} at roughly age {exampleFiAge} — about{" "}
          {exampleYears} years of compounding — the calculator above runs this instantly with your
          own numbers.
        </p>
        <h3>Looking for Coast FIRE instead?</h3>
        <p>
          If you want to know what you&apos;d need invested <em>today</em> to stop contributing
          entirely and still reach retirement on schedule, that&apos;s a related but different
          calculation — see our{" "}
          <Link href="/">Coast FIRE calculator</Link>, or the{" "}
          <Link href="/coast-fire-calculator-retirement">near-retirement edition</Link> if you&apos;re
          within a decade or two of retiring. Already retired and drawing down savings instead? See{" "}
          <Link href="/how-long-will-my-money-last">how long your money will last</Link>. Planning to
          downshift to part-time work along the way? See our{" "}
          <Link href="/barista-fire-calculator">Barista FIRE calculator</Link>.
        </p>
      </div>

      <LastUpdated />
      <Faq items={faqItems} />
    </>
  );
}
