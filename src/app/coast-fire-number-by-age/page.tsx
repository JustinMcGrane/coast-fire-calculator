import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CoastCalculator from "@/components/CoastCalculator";
import CoastByAgeTable from "@/components/CoastByAgeTable";
import Faq from "@/components/Faq";
import WebApplicationJsonLd from "@/components/WebApplicationJsonLd";
import { fmtUSD, project } from "@/lib/coastfire";
import { createClient } from "@/lib/supabase/server";
import {
  BY_AGE_DEFAULTS,
  canonicalUrl,
  coastNumberAtAge,
  retirementNumber,
} from "@/lib/seoMath";
import { parseCoastShareParams, type SearchParams } from "@/lib/shareParams";

const PAGE_PATH = "/coast-fire-number-by-age";
const PAGE_TITLE = "Coast FIRE Number by Age — Chart and Calculator";
const PAGE_DESCRIPTION =
  "Look up your Coast FIRE number by age for $40k, $60k, $80k, and $100k retirement spending. Tables use the same math as the Coast FIRE calculator.";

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

const exampleAge30 = coastNumberAtAge({
  currentAge: 30,
  retireAge: BY_AGE_DEFAULTS.retireAge,
  desiredSpending: BY_AGE_DEFAULTS.desiredSpending,
  annualReturn: BY_AGE_DEFAULTS.annualReturn,
  swr: BY_AGE_DEFAULTS.swr,
});
const exampleAge45 = coastNumberAtAge({
  currentAge: 45,
  retireAge: BY_AGE_DEFAULTS.retireAge,
  desiredSpending: BY_AGE_DEFAULTS.desiredSpending,
  annualReturn: BY_AGE_DEFAULTS.annualReturn,
  swr: BY_AGE_DEFAULTS.swr,
});
const exampleAge30Retire65 = coastNumberAtAge({
  currentAge: 30,
  retireAge: 65,
  desiredSpending: BY_AGE_DEFAULTS.desiredSpending,
  annualReturn: BY_AGE_DEFAULTS.annualReturn,
  swr: BY_AGE_DEFAULTS.swr,
});
const fiNumber = retirementNumber(BY_AGE_DEFAULTS.desiredSpending, BY_AGE_DEFAULTS.swr);
const defaultProjection = project({
  currentAge: 30,
  retireAge: 60,
  currentSavings: 65000,
  monthlyContribution: 1200,
  annualReturn: 7,
  desiredSpending: 60000,
  swr: 4,
});

const faqItems = [
  {
    question: "What is a Coast FIRE number by age?",
    answer: `It is the amount you would need invested at a given age so that growth alone, with no further contributions, reaches your retirement number by your target retirement age. At age 30, retiring at ${BY_AGE_DEFAULTS.retireAge} on ${fmtUSD(BY_AGE_DEFAULTS.desiredSpending)}/year, a ${BY_AGE_DEFAULTS.swr}% withdrawal rate, and a ${BY_AGE_DEFAULTS.annualReturn}% return, that coast number is ${fmtUSD(exampleAge30)}.`,
  },
  {
    question: "Why does the Coast FIRE number rise as you get older?",
    answer: `There are fewer years left for compounding. The retirement number stays ${fmtUSD(fiNumber)} for ${fmtUSD(BY_AGE_DEFAULTS.desiredSpending)}/year spending at a ${BY_AGE_DEFAULTS.swr}% withdrawal rate, but it is discounted over fewer years. At 30 the coast number is ${fmtUSD(exampleAge30)}; at 45 it is ${fmtUSD(exampleAge45)} under the same assumptions.`,
  },
  {
    question: "How is each number in the table calculated?",
    answer: `Retirement number = desired annual spending ÷ withdrawal rate. Coast number = retirement number ÷ (1 + annual return) ^ years until retirement. That is the same coastNumberToday formula used by the Coast FIRE calculator. Example: ${fmtUSD(BY_AGE_DEFAULTS.desiredSpending)} ÷ 0.04 = ${fmtUSD(fiNumber)}, then ${fmtUSD(fiNumber)} ÷ 1.07^30 = ${fmtUSD(exampleAge30)} at age 30 retiring at 60.`,
  },
  {
    question: "What if I plan to retire at 65 instead of 60?",
    answer: `A later retirement age leaves more years of compounding, so the coast number falls. At age 30 with ${fmtUSD(BY_AGE_DEFAULTS.desiredSpending)}/year spending and a ${BY_AGE_DEFAULTS.annualReturn}% return, retiring at 65 lowers the coast number to ${fmtUSD(exampleAge30Retire65)}. Use the retirement-age control above the table, or the calculator, to match your own date.`,
  },
  {
    question: "Do these figures include inflation, Social Security, or taxes?",
    answer:
      "No. Like the calculator, the tables use nominal dollars, a constant return, and portfolio withdrawals only. Social Security or a pension would reduce the spending your portfolio must cover. For a real-return view, try a lower expected return such as 5% instead of 7%.",
  },
];

export default async function CoastFireNumberByAgePage({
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
      <WebApplicationJsonLd
        name="Coast FIRE Number by Age"
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
      />
      <Hero
        eyebrow="Coast FIRE Number by Age"
        title="Coast FIRE number"
        emphasis="by age"
        subhead="Look up the invested amount you need at 25, 30, 35, 40, 45, 50, or 55 to coast to retirement — then plug your own numbers into the calculator."
      />
      <CoastCalculator initialInputs={parseCoastShareParams(sharedParams)} isSignedIn={!!user} />
      <CoastByAgeTable />

      <div className="content-section">
        <h2>How to read the by-age chart</h2>
        <p>
          Each cell is the Coast FIRE number at that age: the balance that, left untouched, grows
          into your full retirement number by the retirement age you selected. The default grid
          uses the homepage calculator assumptions — retire at {BY_AGE_DEFAULTS.retireAge},{" "}
          {BY_AGE_DEFAULTS.annualReturn}% expected annual return, {BY_AGE_DEFAULTS.swr}% safe
          withdrawal rate — and four spending targets from {fmtUSD(40000)} to {fmtUSD(100000)} a
          year.
        </p>
        <h3>Worked example: age 30, $60,000 a year, retire at 60</h3>
        <p>
          Retirement number: {fmtUSD(BY_AGE_DEFAULTS.desiredSpending)} ÷ 0.04 ={" "}
          <strong>{fmtUSD(fiNumber)}</strong>.
          <br />
          Years to retirement: 60 − 30 = 30.
          <br />
          Coast FIRE number: {fmtUSD(fiNumber)} ÷ 1.07^30 = <strong>{fmtUSD(exampleAge30)}</strong>.
        </p>
        <p>
          That {fmtUSD(exampleAge30)} figure is the same coast number the homepage calculator shows
          for its default age, spending, return, and withdrawal rate
          ({fmtUSD(defaultProjection.coastNumberToday)}). If you already have that amount invested
          at 30, further contributions are optional for hitting {fmtUSD(fiNumber)} at 60, assuming
          the {BY_AGE_DEFAULTS.annualReturn}% return holds.
        </p>
        <h3>Worked example: same target at age 45</h3>
        <p>
          At 45 you have 15 years until 60, so the coast number rises to{" "}
          <strong>{fmtUSD(exampleAge45)}</strong>. The retirement target did not change; the
          discount period did. That is why a by-age chart is more useful than a single coast
          number.
        </p>
        <h3>Methodology</h3>
        <p>
          The tables use the same compounding math the calculator uses: coast number = retirement
          number ÷ (1 + annual return) ^ years until retirement. Returns are nominal and constant.
          The model does not add inflation, taxes, Social Security, or contribution room. For the
          formula walkthrough, see{" "}
          <Link href="/coast-fire-number">how to calculate your Coast FIRE number</Link>. To test
          your own age, savings, and contributions, use the{" "}
          <Link href="/">Coast FIRE calculator</Link>. If you are comparing a part-time bridge
          instead of pure coasting, see{" "}
          <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>.
        </p>
      </div>

      <Faq items={faqItems} />
    </>
  );
}
