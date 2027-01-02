import type { Metadata } from "next";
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

const AMOUNT = 300000;
const PAGE_PATH = "/how-long-will-300k-last";
const PAGE_TITLE = "How Long Will $300k Last in Retirement?";
const PAGE_DESCRIPTION =
  "How long will $300k last in retirement? See the years by monthly spending and withdrawal rate, with a prefilled calculator and balance chart.";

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
const spendAll = longevityFor({
  currentAge: 65,
  currentSavings: AMOUNT,
  annualWithdrawal: 40000,
  annualReturn: 5,
});
const spendWithSs = longevityFor({
  currentAge: 65,
  currentSavings: AMOUNT,
  annualWithdrawal: 16000,
  annualReturn: 5,
});
const sixPercent = longevityFor({
  currentAge: 65,
  currentSavings: AMOUNT,
  annualWithdrawal: 18000,
  annualReturn: 5,
});

const faqItems = [
  {
    question: "How long will $300k last in retirement?",
    answer: `At age 65, withdrawing ${fmtUSD(prefilled.annualWithdrawal)}/year (4% of ${fmtUSD(AMOUNT)}) with a 5% expected return and fixed withdrawals, $300,000 lasts ${formatYearsPhrase(defaultResult)}. Raise spending or lower the return and the runway shortens — the tables on this page show those cases.`,
  },
  {
    question: "How much monthly income is 4% of $300,000?",
    answer: `${fmtUSD(AMOUNT * 0.04)} per year is ${fmtMonthlyUSD((AMOUNT * 0.04) / 12)} per month. That is a portfolio withdrawal, not a guaranteed paycheck, and it does not include Social Security.`,
  },
  {
    question: "Can I retire on $300k plus Social Security?",
    answer: `It depends on spending and the benefit. Illustration only: if you need ${fmtUSD(40000)}/year and Social Security covers ${fmtUSD(24000)}, the portfolio withdrawal falls to ${fmtUSD(16000)}. At 5% from age 65, $300,000 then lasts ${formatYearsPhrase(spendWithSs)}, versus ${formatYearsPhrase(spendAll)} if the portfolio had to fund the full ${fmtUSD(40000)}. Use your own SSA estimate; this is not a benefit quote.`,
  },
  {
    question: "What if I withdraw 6% from $300k?",
    answer: `A 6% withdrawal is ${fmtUSD(18000)}/year (${fmtUSD(1500)}/month). At a 5% return starting at 65, that lasts ${formatYearsPhrase(sixPercent)} in this fixed-withdrawal model.`,
  },
  {
    question: "Does this account for inflation?",
    answer:
      "The tables on this page don't: they keep withdrawals constant in nominal dollars. If spending rises with inflation, $300,000 lasts a shorter time than they show. To include it, enter a yearly increase, such as 3%, in the calculator's inflation field.",
  },
];

export default async function HowLongWill300kLastPage({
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
        name="How Long Will $300k Last"
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
      />
      <Hero
        eyebrow="How Long Will $300k Last"
        title="How long will"
        emphasis="$300k last?"
        suffix=""
        subhead="A $300,000 retirement portfolio, prefilled at a 4% withdrawal. Adjust spending, return, or age to see when the balance would run out."
      />
      <LongevityCalculator
        initialInputs={parseLongevityShareParams(sharedParams, prefilled)}
        isSignedIn={!!user}
      />
      <LongevityAmountGuide
        amount={AMOUNT}
        amountLabel="$300,000"
        monthlySpends={[1000, 1500, 2000, 2500, 3000]}
        uniqueHeading="$300k when Social Security covers most spending"
        uniqueBody={
          <>
            <p>
              $300,000 is often a supplement to Social Security rather than a full replacement for
              a paycheck. The calculator itself only sees the portfolio withdrawal, so model other
              income by lowering the annual withdrawal.
            </p>
            <p>
              Illustration, not a benefit estimate: spending {fmtUSD(40000)}/year from age 65, with
              a {fmtUSD(24000)} Social Security benefit, leaves a {fmtUSD(16000)} portfolio
              withdrawal. At a 5% return, {fmtUSD(AMOUNT)} then lasts{" "}
              <strong>{formatYearsPhrase(spendWithSs)}</strong>. If the same {fmtUSD(40000)} came
              entirely from the portfolio, it would last{" "}
              <strong>{formatYearsPhrase(spendAll)}</strong>. Replace the {fmtUSD(24000)} figure
              with your own estimate from the Social Security Administration.
            </p>
          </>
        }
        siblings={[
          { href: "/how-long-will-my-money-last", label: "How long will my money last calculator" },
          { href: "/how-long-will-500k-last", label: "How long will $500k last" },
          { href: "/how-long-will-1-million-last", label: "How long will $1 million last" },
        ]}
      />
      <Faq items={faqItems} />
    </>
  );
}
