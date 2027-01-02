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
  title: "FIRE Calculator – Estimate Your Early Retirement Age",
  description:
    "Estimate your financial independence number and the age you could retire. See how monthly savings, investment returns and spending affect your timeline.",
  path: "/fire-calculator",
  ogTitle: "FIRE Calculator – Estimate Your Early Retirement Age | Coast",
  ogDescription:
    "See when your investments could cover your spending if you keep saving each month.",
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

export default async function FireCalculatorPage({ searchParams }: { searchParams?: Promise<SearchParams> }) {
  const sharedParams = await searchParams;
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
        description="Estimate your financial independence number and retirement age with ongoing monthly contributions."
      />
      <Hero
        eyebrow="Financial independence"
        title="FIRE calculator"
        emphasis="for early retirement"
        suffix=""
        subhead="Keep contributing each month and estimate when your investments could cover your spending without a paycheck. Compare your target amount with your projected balance."
      />
      <FireCalculator initialInputs={parseFiShareParams(sharedParams)} isSignedIn={!!user} />

      <div className="content-section">
        <h2>How this FIRE calculator works</h2>
        <p>
          Divide annual spending by your withdrawal rate to estimate the amount needed
          to cover expenses without employment income. We project your investments and
          monthly contributions until your balance reaches that target.
        </p>
        <h3>Can I stop saving before I stop working?</h3>
        <p>
          Use the <Link href="/">Coast FIRE calculator</Link> to see when you could stop
          contributing while your paycheck still covers your bills. Use this FIRE calculator
          to estimate when your investments could cover those bills instead.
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
        <h3>Compare retirement timelines</h3>
        <p>
          Try the{" "}
          <Link href="/coast-fire-calculator-retirement">near-retirement Coast FIRE calculator</Link> if you plan to retire in 10 to 15 years. Already retired and drawing down savings instead? See{" "}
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
