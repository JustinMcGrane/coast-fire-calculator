import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import LongevityCalculator from "@/components/LongevityCalculator";
import LongevityAmountGuide from "@/components/LongevityAmountGuide";
import Faq from "@/components/Faq";
import WebApplicationJsonLd from "@/components/WebApplicationJsonLd";
import { fmtUSD, LongevityInputs } from "@/lib/coastfire";
import { createClient } from "@/lib/supabase/server";
import {
  LONGEVITY_PAGE_DEFAULTS,
  canonicalUrl,
  fmtMonthlyUSD,
  formatYearsPhrase,
  longevityFor,
} from "@/lib/seoMath";
import { parseLongevityShareParams, type SearchParams } from "@/lib/shareParams";

const AMOUNT = 500000;
const PAGE_PATH = "/how-long-will-500k-last";
const PAGE_TITLE = "How Long Will $500k Last in Retirement?";
const PAGE_DESCRIPTION =
  "Can $500k last through retirement? See years by withdrawal rate and monthly spending, and how part-time income stretches it, with a prefilled calculator.";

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

const prefilled: LongevityInputs = {
  currentAge: LONGEVITY_PAGE_DEFAULTS.currentAge,
  currentSavings: AMOUNT,
  annualWithdrawal: AMOUNT * LONGEVITY_PAGE_DEFAULTS.withdrawalRate,
  annualReturn: LONGEVITY_PAGE_DEFAULTS.annualReturn,
  inflationRate: 0,
};

const defaultResult = longevityFor(prefilled);
const fullSpend = longevityFor({
  currentAge: 65,
  currentSavings: AMOUNT,
  annualWithdrawal: 40000,
  annualReturn: 5,
});
const bridgeSpend = longevityFor({
  currentAge: 65,
  currentSavings: AMOUNT,
  annualWithdrawal: 25000,
  annualReturn: 5,
});
const sixPercent = longevityFor({
  currentAge: 65,
  currentSavings: AMOUNT,
  annualWithdrawal: 30000,
  annualReturn: 5,
});

const faqItems = [
  {
    question: "How long will $500k last in retirement?",
    answer: `At age 65, withdrawing ${fmtUSD(prefilled.annualWithdrawal)}/year (4% of ${fmtUSD(AMOUNT)}) with a 5% expected return and fixed withdrawals, $500,000 lasts ${formatYearsPhrase(defaultResult)}. Higher monthly spending or a lower return shortens that runway — see the tables on this page.`,
  },
  {
    question: "How much monthly income is 4% of $500,000?",
    answer: `${fmtUSD(AMOUNT * 0.04)} per year is ${fmtMonthlyUSD((AMOUNT * 0.04) / 12)} per month from the portfolio, before Social Security or part-time work.`,
  },
  {
    question: "Can part-time work make $500k last longer?",
    answer: `Yes, if wages cover part of spending so the portfolio withdrawal falls. Illustration: ${fmtUSD(40000)}/year spending with ${fmtUSD(15000)} from part-time work leaves a ${fmtUSD(25000)} withdrawal. At 5% from age 65, $500,000 then lasts ${formatYearsPhrase(bridgeSpend)}, versus ${formatYearsPhrase(fullSpend)} if the portfolio funded the full ${fmtUSD(40000)}.`,
  },
  {
    question: "What if I withdraw 6% from $500k?",
    answer: `A 6% withdrawal is ${fmtUSD(30000)}/year (${fmtUSD(2500)}/month). At a 5% return starting at 65, that lasts ${formatYearsPhrase(sixPercent)} with fixed withdrawals.`,
  },
  {
    question: "Is $500k enough to retire at 65?",
    answer: `On portfolio withdrawals alone, 4% of $500,000 is ${fmtUSD(20000)}/year. Many households combine that with Social Security or part-time income. Use the calculator with your actual spending, then add other income by lowering the withdrawal field.`,
  },
];

export default async function HowLongWill500kLastPage({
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
        name="How Long Will $500k Last"
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
      />
      <Hero
        eyebrow="How Long Will $500k Last"
        title="How long will"
        emphasis="$500k last?"
        suffix=""
        subhead="Prefilled with $500,000 and a 4% ($20,000 a year) withdrawal. Test monthly spending and returns, and see how part-time income can stretch the runway."
      />
      <LongevityCalculator
        initialInputs={parseLongevityShareParams(sharedParams, prefilled)}
        isSignedIn={!!user}
      />
      <LongevityAmountGuide
        amount={AMOUNT}
        amountLabel="$500,000"
        monthlySpends={[(AMOUNT * 0.04) / 12, 2000, 2500, 3000, 3500]}
        uniqueHeading="$500k with a part-time income bridge"
        uniqueBody={
          <>
            <p>
              $500,000 sits between a Social Security supplement and a fuller retirement portfolio.
              A common bridge is part-time work that covers part of the budget so the portfolio
              withdrawal stays closer to 4–5%.
            </p>
            <p>
              Illustration: {fmtUSD(40000)}/year spending, {fmtUSD(15000)} from part-time work,{" "}
              {fmtUSD(25000)} withdrawn from savings. Starting at 65 with a 5% return,{" "}
              {fmtUSD(AMOUNT)} lasts <strong>{formatYearsPhrase(bridgeSpend)}</strong> on that{" "}
              {fmtUSD(25000)} withdrawal. Funding the full {fmtUSD(40000)} from the portfolio lasts{" "}
              <strong>{formatYearsPhrase(fullSpend)}</strong>. For a smaller portfolio used mainly
              as a supplement to Social Security, see{" "}
              <Link href="/how-long-will-300k-last">how long $300k lasts in retirement</Link>. If
              you are still years from
              retirement and weighing Coast FIRE against a barista-style downshift, see{" "}
              <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>.
            </p>
          </>
        }
        siblings={[
          { href: "/how-long-will-my-money-last", label: "How long will my money last calculator" },
          { href: "/how-long-will-300k-last", label: "How long will $300k last" },
          { href: "/how-long-will-1-million-last", label: "How long will $1 million last" },
        ]}
      />
      <Faq items={faqItems} />
    </>
  );
}
