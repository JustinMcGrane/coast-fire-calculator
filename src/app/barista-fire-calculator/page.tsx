import Link from "next/link";
import Hero from "@/components/Hero";
import BaristaCalculator from "@/components/BaristaCalculator";
import Faq from "@/components/Faq";
import CalculatorSchema from "@/components/CalculatorSchema";
import ContentTable from "@/components/ContentTable";
import LastUpdated from "@/components/LastUpdated";
import { fmtUSD } from "@/lib/coastfire";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Barista FIRE Calculator — Bridge to Full Retirement",
  description:
    "Free Barista FIRE calculator, no signup. See if part-time income plus a small withdrawal from savings still gets you to your full retirement number.",
  path: "/barista-fire-calculator",
  ogTitle: "Barista FIRE Calculator — Bridge to Full Retirement | Coast",
  ogDescription:
    "Free, no signup needed — see if part-time income plus savings still gets you to full retirement.",
});

const faqItems = [
  {
    question: "What is Barista FIRE?",
    answer:
      "Barista FIRE is a middle ground between full-time work and full retirement: you've saved enough that a lower-stress, part-time job (the name comes from working somewhere like Starbucks for benefits) can cover most of your living expenses, while a small withdrawal from your investments covers the rest — and your portfolio still grows to your full retirement number by your target age.",
  },
  {
    question: "How is Barista FIRE different from Coast FIRE?",
    answer:
      "Coast FIRE assumes zero withdrawals — your current income (from any job) covers 100% of expenses while your investments grow untouched. Barista FIRE allows a partial withdrawal each year, on top of part-time income, to cover a spending gap — a more flexible bridge if you want to downshift your career before your investments alone can fully support you.",
  },
  {
    question: "How much part-time income do I need for Barista FIRE?",
    answer:
      "That depends on your desired spending and how much you're willing to withdraw from savings each year. Lower your annual withdrawal input here (meaning more of your spending is covered by part-time income) and you'll see your projected balance at retirement improve.",
  },
  {
    question: "What if my savings run out before I reach full retirement age?",
    answer:
      "That means the withdrawal rate is too aggressive for your timeline — try a smaller annual withdrawal (more part-time income), a higher expected return, or a later target retirement age.",
  },
];

export default async function BaristaFireCalculatorPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <CalculatorSchema
        idPath="/barista-fire-calculator"
        name="Barista FIRE Calculator"
        urlPath="/barista-fire-calculator"
        description="Free Barista FIRE calculator. See if part-time income plus a partial withdrawal still gets you to your full retirement number."
      />
      <Hero
        eyebrow="Barista FIRE Calculator"
        title="Bridge to"
        emphasis="full retirement."
        suffix=""
        subhead="See if part-time income plus a partial withdrawal from your savings still gets you to your full retirement number — free, unlimited, no account required."
      />
      <BaristaCalculator isSignedIn={!!user} />

      <div className="content-section">
        <h2>How this calculator works</h2>
        <p>
          Unlike a pure Coast FIRE calculation (zero withdrawals) or a full retirement drawdown
          (living entirely off savings), Barista FIRE assumes a middle path: part-time income covers
          most of your expenses, and you withdraw only the remaining gap from your portfolio each
          year. We project that balance forward — growing at your expected return, minus your annual
          gap withdrawal — to see whether it still reaches your full retirement number by your target
          age.
        </p>
        <h3>Worked example</h3>
        <p>
          At <strong>$300,000</strong> saved, withdrawing <strong>$15,000/year</strong> to cover the
          gap, with a <strong>7% expected return</strong>, over 25 years to retirement: growth
          consistently outpaces that withdrawal, so the balance keeps climbing toward the{" "}
          <strong>{fmtUSD(60000 / 0.04)}</strong> full-retirement target — the calculator above runs
          this instantly with your own numbers.
        </p>
        <h3>Looking for a different scenario?</h3>
        <p>
          If you want zero withdrawals while coasting, see our{" "}
          <Link href="/">Coast FIRE calculator</Link>. For a side-by-side of the two paths, see{" "}
          <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>. If you&apos;re past full retirement and
          drawing down entirely, see{" "}
          <Link href="/how-long-will-my-money-last">how long your money will last</Link>. For the
          general path to full financial independence, see the <Link href="/fire-calculator">FIRE calculator</Link>.
        </p>

        <h2>Barista FIRE income gap examples</h2>
        <p>
          The gap is the part of your spending that part-time income doesn&apos;t cover, and
          it&apos;s the amount withdrawn from savings each year. The table uses this page&apos;s
          defaults: age 35, full retirement at 60, $300,000 saved, 7% expected return, $60,000 a
          year spending in full retirement, and a 4% withdrawal rate, which gives a $1,500,000
          target. It assumes spending while working part-time is also $60,000 a year.
        </p>
        <ContentTable
          headers={[
            "Part-time income",
            "Gap withdrawn from savings each year",
            "Balance at 60",
            "Result vs. $1,500,000 target",
          ]}
          rows={[
            ["$60,000", "$0", "$1,628,230", "Meets target"],
            ["$58,000", "$2,000", "$1,497,723", "Short by $2,277"],
            ["$55,000", "$5,000", "$1,301,962", "Short by $198,038"],
            ["$50,000", "$10,000", "$975,695", "Short by $524,305"],
            ["$45,000", "$15,000", "$649,427", "Short by $850,573"],
            ["$40,000", "$20,000", "$323,160", "Short by $1,176,840"],
            ["$35,000", "$25,000", "$0", "Runs out at about age 59.9"],
            ["$30,000", "$30,000", "$0", "Runs out at about age 51.8"],
          ]}
        />
        <p>
          With $300,000 saved, the largest gap that still reaches $1,500,000 by 60 is about $1,965
          a year. That means part-time income would need to cover about $58,035 of the $60,000. The
          page&apos;s default $15,000 gap reaches $649,427 at 60, which is $850,573 short.
        </p>
        <p>
          If you withdrew nothing, the same $300,000 would grow to $1,628,230 by 60. That&apos;s the
          Coast FIRE case: at 35, the coast number for this target is $276,374, so $300,000 is
          already enough to coast if nothing is withdrawn. Barista FIRE is harder because the yearly
          withdrawals slow that growth.
        </p>

        <h2>Balance at 60 by starting savings</h2>
        <p>Same assumptions, with the default $15,000 yearly gap:</p>
        <ContentTable
          headers={[
            "Savings at 35",
            "Gap withdrawn each year",
            "Balance at 60",
            "Result vs. $1,500,000 target",
          ]}
          rows={[
            ["$100,000", "$15,000", "$0", "Runs out at about age 43.9"],
            ["$200,000", "$15,000", "$106,684", "Short by $1,393,316"],
            ["$300,000", "$15,000", "$649,427", "Short by $850,573"],
            ["$400,000", "$15,000", "$1,192,171", "Short by $307,829"],
            ["$500,000", "$15,000", "$1,734,914", "Meets target"],
            ["$600,000", "$15,000", "$2,277,657", "Meets target"],
          ]}
        />
        <p>
          With a $15,000 yearly gap, you&apos;d need about $456,717 saved at 35 to reach the
          $1,500,000 target by 60.
        </p>

        <h2>Nominal vs. real returns</h2>
        <p>
          This calculator works in nominal dollars. A 7% nominal return is not 7% of extra buying
          power, because inflation reduces it.
        </p>
        <p>
          <strong>Real return = (1 + nominal return) ÷ (1 + inflation) − 1</strong>
        </p>
        <ContentTable
          headers={["Nominal return", "Inflation", "Real return"]}
          rows={[
            ["7%", "2%", "4.9%"],
            ["7%", "3%", "3.9%"],
          ]}
        />
        <p>
          To keep the result consistent, either use a nominal return with future-dollar spending and
          gap amounts, or a real return with today&apos;s-dollar amounts. If your gap withdrawal is
          likely to grow with prices, a lower, real-return assumption is the more cautious test.
        </p>

        <h2>Barista FIRE compared with other FIRE types</h2>
        <ContentTable
          headers={["Approach", "Withdrawals before full retirement", "What it answers"]}
          rows={[
            [
              "Coast FIRE",
              "None. Your income covers all current expenses.",
              "How much do I need invested today to stop contributing and still retire on time?",
            ],
            [
              "Barista FIRE",
              "A partial withdrawal each year, with part-time income covering the rest.",
              "Can I downshift to part-time work and still reach my full retirement number?",
            ],
            [
              "Full FIRE",
              "None until you reach your FI number, then you can stop working.",
              "At my current savings rate, when do I reach full financial independence?",
            ],
            [
              "Drawdown",
              "You live entirely off savings.",
              "How long will my money last?",
            ],
          ]}
        />

        <h2>Common mistakes</h2>
        <ul>
          <li>
            <strong>Withdrawing too large a gap.</strong> As the table shows, even a few thousand
            dollars a year can decide whether the balance reaches the target.
          </li>
          <li>
            <strong>Counting on benefits that may change.</strong> Part-time jobs don&apos;t always
            include health insurance or other benefits, so check the real cost of coverage.
          </li>
          <li>
            <strong>Forgetting taxes on withdrawals.</strong> Money taken from tax-deferred accounts
            may be taxed, which can increase the gap you need to withdraw.
          </li>
          <li>
            <strong>Using a high return assumption.</strong> Lower returns reduce the balance at
            full retirement. Test a more conservative return before committing to part-time work.
          </li>
          <li>
            <strong>Ignoring inflation.</strong> A gap that feels small today can grow as prices
            rise.
          </li>
        </ul>
        <p>
          Looking for zero withdrawals while coasting? See the{" "}
          <Link href="/">Coast FIRE calculator</Link>. Already retired and drawing down? See{" "}
          <Link href="/how-long-will-my-money-last">how long your money will last</Link>.
        </p>
      </div>

      <LastUpdated />
      <Faq items={faqItems} />
    </>
  );
}
