import Link from "next/link";
import Hero from "@/components/Hero";
import CoastCalculator from "@/components/CoastCalculator";
import Faq from "@/components/Faq";
import CalculatorSchema from "@/components/CalculatorSchema";
import LastUpdated from "@/components/LastUpdated";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";
import { parseCoastShareParams, type SearchParams } from "@/lib/shareParams";

export const metadata = pageMetadata({
  title: "Coast FIRE Calculator: Free Coast Number & Coast Age",
  description:
    "Free coast fire calculator — no signup needed. Instantly see your coast number, coast age, and a chart comparing full contributions vs. coasting.",
  path: "/",
  ogTitle: "Coast FIRE Calculator: Free Coast Number & Coast Age | Coast",
  ogDescription:
    "Free, no signup needed — find the exact amount you need invested today to coast to retirement.",
});

const faqItems = [
  {
    question: "What is Coast FIRE?",
    answer:
      "Coast FIRE is the point where your current invested savings, left completely untouched, will grow through compound returns alone into the amount you need for retirement. Once you hit it, you no longer have to save for retirement — you can \"coast,\" covering just your current living expenses, and still retire on schedule.",
  },
  {
    question: "How is the coast fire number calculated?",
    answer:
      "First we calculate your retirement number: desired annual spending divided by your safe withdrawal rate. Then we discount that number back to today using your expected annual return, compounded over the years between now and your target retirement age. That discounted value is your coast FIRE number — what you'd need invested right now, with no further contributions, to reach your retirement number on schedule.",
  },
  {
    question: "Is a coast fire calculator the same as a coastfire or coast FI calculator?",
    answer:
      "Yes — \"coast fire calculator,\" \"coastfire calculator,\" and \"coast FI calculator\" (FI = Financial Independence, without the \"retire early\") all describe the same tool and the same math. This calculator covers all of them: enter your numbers once and get your coast number, your projected coast age, and a chart comparing full contributions against coasting.",
  },
  {
    question: "What if I haven't reached Coast FIRE yet?",
    answer:
      "The calculator shows the age at which your continued contributions will cross your required coast number, assuming your expected return holds. After that point, you could stop contributing entirely and still reach your retirement number by compounding alone.",
  },
  {
    question: "Does this account for inflation?",
    answer:
      "This version uses nominal (non-inflation-adjusted) dollars for simplicity, similar to most FIRE calculators. If you want a real (inflation-adjusted) result, use a lower expected annual return — for example, a 7% nominal return roughly corresponds to a 4-5% real return after typical long-run inflation.",
  },
  {
    question: "Is this financial advice?",
    answer:
      "No. This tool provides estimates based on constant assumed returns and constant contributions; real markets are volatile and don't move in a straight line. Premium's Monte Carlo simulation shows a range of possible outcomes for that reason. Consult a financial advisor for personalized advice.",
  },
];

export default async function HomePage({ searchParams }: { searchParams?: SearchParams }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <CalculatorSchema
        idPath="/"
        name="Coast FIRE Calculator"
        urlPath="/"
        description="Free Coast FIRE calculator. Find the amount you need invested today to coast to retirement, plus your coast age."
      />
      <Hero
        eyebrow="Coast FIRE Calculator"
        heading="Coast FIRE Calculator: Find Your Coast FIRE Number"
        subhead="The moment your savings can grow to retirement on their own — no more contributions required. Everything after that is just the current carrying you in. Also known as a coastfire calculator, a fire coast calculator, or a coast FI calculator — same math, same tool."
      />
      <CoastCalculator initialInputs={parseCoastShareParams(searchParams)} isSignedIn={!!user} />
      <p className="embed-cta">
        <Link href="/embed">Embed this calculator</Link>
      </p>

      <div className="content-section">
        <h2>What is Coast FIRE?</h2>
        <p>
          Coast FIRE is the point at which your current retirement savings, left completely
          untouched, will grow through compound investment returns alone into the full amount you
          need by your target retirement age — with zero further contributions required. Once you
          reach it, you can stop saving for retirement entirely and simply cover your everyday living
          expenses, since your existing investments are already on track to finish the job. This
          calculator finds that exact dollar amount for you instantly.
        </p>
        <h3>How your coast number is calculated</h3>
        <p>
          We start with your <strong>retirement number</strong>: desired annual spending in
          retirement divided by your safe withdrawal rate. We then discount that number back to today
          using your expected annual return, compounded over the years remaining until your target
          retirement age. The result is your <strong>coast FIRE number</strong> — what you&apos;d need
          invested right now, untouched, to get there on growth alone. For the formula, a worked
          example, and coast numbers by age, see{" "}
          <Link href="/coast-fire-number">how to calculate your Coast FIRE number</Link>.
        </p>
        <h3>Coast plan vs. full contributions</h3>
        <p>
          The chart above plots two paths: continuing your current monthly contributions all the way
          to retirement, and a &quot;coast plan&quot; where you contribute only until your coast point,
          then let compounding do the rest. Both should land at or above your retirement target — the
          coast plan just gets you there with less required from your future self.
        </p>
        <h3>Not coasting — want your full FIRE number instead?</h3>
        <p>
          If you want to know the age you reach full financial independence at your{" "}
          <em>current</em> contribution rate — rather than what you&apos;d need today to stop
          contributing — see our <Link href="/fire-calculator">FIRE calculator</Link>.
        </p>
        <h3>Coast FIRE number by age, or Coast vs Barista?</h3>
        <p>
          To look up coast numbers at 25 through 55 across common spending targets, see{" "}
          <Link href="/coast-fire-number-by-age">Coast FIRE number by age</Link>. If you are
          deciding between leaving investments untouched and a part-time bridge with a small
          withdrawal, see <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>.
        </p>
      </div>

      <LastUpdated />
      <Faq items={faqItems} />
    </>
  );
}
