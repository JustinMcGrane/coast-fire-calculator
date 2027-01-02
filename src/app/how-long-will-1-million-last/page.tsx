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

const AMOUNT = 1000000;
const PAGE_PATH = "/how-long-will-1-million-last";
const PAGE_TITLE = "How Long Will $1 Million Last in Retirement?";
const PAGE_DESCRIPTION =
  "$1 million at a 4% withdrawal is $40,000 a year. See how long it lasts by spending and return, including healthcare costs before Medicare.";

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
const retireAt60Base = longevityFor({
  currentAge: 60,
  currentSavings: AMOUNT,
  annualWithdrawal: 40000,
  annualReturn: 5,
});
const retireAt60Healthcare = longevityFor({
  currentAge: 60,
  currentSavings: AMOUNT,
  annualWithdrawal: 52000,
  annualReturn: 5,
});
const sixPercent = longevityFor({
  currentAge: 65,
  currentSavings: AMOUNT,
  annualWithdrawal: 60000,
  annualReturn: 5,
});

const faqItems = [
  {
    question: "How long will $1 million last in retirement?",
    answer: `At age 65, withdrawing ${fmtUSD(prefilled.annualWithdrawal)}/year (4% of ${fmtUSD(AMOUNT)}) with a 5% expected return and fixed withdrawals, $1,000,000 lasts ${formatYearsPhrase(defaultResult)}. The tables show shorter runways at higher withdrawal rates or lower returns.`,
  },
  {
    question: "How much monthly income is 4% of $1 million?",
    answer: `${fmtUSD(AMOUNT * 0.04)} per year is ${fmtMonthlyUSD((AMOUNT * 0.04) / 12)} per month from the portfolio, before Social Security.`,
  },
  {
    question: "Does retiring at 60 change how long $1 million lasts?",
    answer: `The number of years is driven by withdrawal and return, not by the starting age. Starting age changes the age the money would run out. Retiring at 60 also often means paying for health insurance before Medicare, which raises the withdrawal.`,
  },
  {
    question: "How does healthcare before Medicare affect $1 million?",
    answer: `Illustration: ${fmtUSD(40000)}/year spending plus ${fmtUSD(12000)}/year for pre-Medicare coverage is a ${fmtUSD(52000)} withdrawal. Starting at 60 with a 5% return, $1,000,000 lasts ${formatYearsPhrase(retireAt60Healthcare)} at ${fmtUSD(52000)}/year, versus ${formatYearsPhrase(retireAt60Base)} at ${fmtUSD(40000)}/year. Replace the ${fmtUSD(12000)} figure with your own premium quote.`,
  },
  {
    question: "What if I withdraw 6% from $1 million?",
    answer: `A 6% withdrawal is ${fmtUSD(60000)}/year (${fmtUSD(5000)}/month). At a 5% return starting at 65, that lasts ${formatYearsPhrase(sixPercent)} with fixed withdrawals.`,
  },
];

export default async function HowLongWill1MillionLastPage({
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
        name="How Long Will $1 Million Last"
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
      />
      <Hero
        eyebrow="How Long Will $1 Million Last"
        title="How long will"
        emphasis="$1 million last?"
        suffix=""
        subhead="Prefilled with $1,000,000 and a 4% ($40,000 a year) withdrawal. Test spending and returns, and see what paying for health coverage before Medicare does to the runway."
      />
      <LongevityCalculator
        initialInputs={parseLongevityShareParams(sharedParams, prefilled)}
        isSignedIn={!!user}
      />
      <LongevityAmountGuide
        amount={AMOUNT}
        amountLabel="$1 million"
        monthlySpends={[(AMOUNT * 0.04) / 12, 4000, 5000, 6000, 7000]}
        uniqueHeading="$1 million and healthcare before Medicare"
        uniqueBody={
          <>
            <p>
              A $1 million portfolio can support a 4% withdrawal of {fmtUSD(40000)}/year, but
              retiring before 65 often adds health-insurance premiums that the 4% rule does not
              automatically include. Model that by raising the annual withdrawal for the years
              before Medicare, or by using a higher flat withdrawal as a conservative check.
            </p>
            <p>
              Illustration: retire at 60, {fmtUSD(40000)}/year living costs, plus{" "}
              {fmtUSD(12000)}/year for coverage before Medicare, for a {fmtUSD(52000)} withdrawal.
              At a 5% return, {fmtUSD(AMOUNT)} lasts{" "}
              <strong>{formatYearsPhrase(retireAt60Healthcare)}</strong> at {fmtUSD(52000)}/year,
              compared with <strong>{formatYearsPhrase(retireAt60Base)}</strong> at{" "}
              {fmtUSD(40000)}/year. After Medicare starts, you can lower the withdrawal in the
              calculator to match the new budget. Premiums vary widely; treat {fmtUSD(12000)} as a
              placeholder, not a quote.
            </p>
            <p>
              For comparison with a much smaller portfolio that mostly supplements Social Security,
              see <Link href="/how-long-will-300k-last">how long $300k lasts in retirement</Link>.
            </p>
          </>
        }
        siblings={[
          { href: "/how-long-will-my-money-last", label: "How long will my money last calculator" },
          { href: "/how-long-will-300k-last", label: "How long will $300k last" },
          { href: "/how-long-will-500k-last", label: "How long will $500k last" },
        ]}
      />
      <Faq items={faqItems} />
    </>
  );
}
