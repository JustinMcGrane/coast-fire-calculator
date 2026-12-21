import Link from "next/link";
import Hero from "@/components/Hero";
import CoastCalculator from "@/components/CoastCalculator";
import Faq from "@/components/Faq";
import CalculatorSchema from "@/components/CalculatorSchema";
import Byline from "@/components/Byline";
import LastUpdated from "@/components/LastUpdated";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";
import { parseCoastShareParams, type SearchParams } from "@/lib/shareParams";

export const metadata = pageMetadata({
  title: "Coast FIRE Calculator",
  description:
    "Free Coast FIRE (Coast FI) calculator, no signup. Find your Coast FIRE number, the age you can stop saving, and see your path to retirement on a chart.",
  path: "/",
  ogTitle: "Coast FIRE Calculator",
  ogDescription:
    "Free Coast FIRE (Coast FI) calculator, no signup. Find your Coast FIRE number, the age you can stop saving, and see your path to retirement on a chart.",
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
    question: "Do I need an account to use this calculator?",
    answer:
      "No. The Coast FIRE calculator is free and unlimited with no account required. A free account lets you save a scenario; Premium adds unlimited saved scenarios, tracking, and Monte Carlo bands.",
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
  {
    question: "Does this Coast FIRE calculator include Social Security?",
    answer:
      "No. This calculator does not take Social Security as an input and does not estimate benefits. It models invested savings only. Social Security can still matter in a Coast FIRE plan because a future benefit may cover part of retirement spending after it starts. One general approach, done outside the calculator, is to get an estimate from the Social Security Administration and lower the annual spending you enter by the amount you reasonably expect benefits to cover. That shortcut can overstate how far savings will go if you plan to retire before benefits begin, because the portfolio may need to cover full spending during the gap. Claiming age also changes the monthly amount. This is general information, not financial advice.",
  },
  {
    question: "Does this calculator include a pension?",
    answer:
      "No. A pension is not an input. If you expect pension payments, they may reduce the spending your portfolio needs to cover once those payments begin. You can account for that outside the calculator by estimating the pension from your plan documents, then lowering desired annual spending for the years the pension is paid. Check the start date, whether payments rise with inflation, and whether a survivor benefit applies. The calculator still assumes a constant return and does not model taxes. This is general information, not financial advice.",
  },
  {
    question: "Can couples use this Coast FIRE calculator?",
    answer:
      "Yes, as a planning estimate, but the calculator has one set of inputs and does not model two people separately. A couple can enter combined invested savings, combined monthly contributions, and combined retirement spending, using one current age and one target retirement age. That treats the household as a single plan. You can also run the calculator twice, once for each partner. It still does not include Social Security, pensions, taxes, or different retirement dates. This is general information, not financial advice.",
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
        title="Find your"
        emphasis="coast"
        subhead="The moment your savings can grow to retirement on their own — no more contributions required. Everything after that is just the current carrying you in."
      />
      <CoastCalculator
        initialInputs={parseCoastShareParams(searchParams)}
        isSignedIn={!!user}
        showSaveExplainer
      />

      <div className="wrap">
        <div className="content-section">
        <h2>What is Coast FIRE?</h2>
        <p>
          Coast FIRE is the point at which your current retirement savings, left completely
          untouched, will grow through compound investment returns alone into the full amount you
          need by your target retirement age — with zero further contributions required. Once you
          reach it, you can stop saving for retirement entirely and simply cover your everyday living
          expenses, since your existing investments are already on track to finish the job. This
          calculator finds that exact dollar amount for you instantly. For a longer explanation
          with a worked example and how it compares with Barista and Lean FIRE, see{" "}
          <Link href="/what-is-coast-fire">what Coast FIRE means</Link>.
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
          coast plan just gets you there with less required from your future self. To see how the
          required amount changes with your age, see the{" "}
          <Link href="/coast-fire-number-by-age">Coast FIRE chart by age</Link>.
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
        <p>
          Publishing a personal finance post? You can{" "}
          <Link href="/embed">embed this calculator</Link> on your own site.
        </p>

        <h2 id="social-security-pensions-couples">Social Security, pensions, and couples</h2>
        <p>
          This Coast FIRE calculator does not include Social Security, a pension, or a partner&apos;s
          savings as inputs. It estimates how invested savings can grow toward a retirement number.
          The <Link href="/about#methodology">About page</Link> states that limit: the calculators
          don&apos;t model taxes, fees, Social Security, pensions, or changing returns.
        </p>
        <p>
          The notes below are general information, not financial, tax, or benefits advice. Eligibility
          rules and payment amounts change. Use official estimates for your own record, and treat any
          adjustment you make in the spending field as a planning shortcut rather than a benefit
          quote.
        </p>

        <h3>How Social Security can fit a Coast FIRE plan</h3>
        <p>
          In the United States, Social Security retirement benefits are based on your work earnings.
          The Social Security Administration says you can typically start retirement benefits at 62,
          and that the monthly amount is higher the longer you wait, up to age 70. Full retirement
          age is between 66 and 67, depending on birth year. You can review those rules and get an
          estimate from{" "}
          <a href="https://www.ssa.gov/retirement/plan-for-retirement">SSA&apos;s retirement planning pages</a>{" "}
          and{" "}
          <a href="https://www.ssa.gov/benefits/retirement/">SSA retirement benefits</a>.
        </p>
        <p>
          Because this calculator leaves Social Security out, the coast number it shows is the
          savings needed if the portfolio had to cover the full spending amount you entered. If you
          expect a benefit later, one common outside-the-calculator approach is to lower desired
          annual spending by the yearly amount you reasonably expect Social Security to cover after
          payments start. Recalculate with that lower spending figure if you want to see how the
          coast number changes.
        </p>
        <p>
          That shortcut has limits. Coast FIRE often means leaving work well before 62. If you
          retire at 50 and benefits start at 67, the portfolio may need to cover full spending for
          those gap years. Social Security estimates are also often shown in today&apos;s dollars,
          while this calculator uses the return you enter and does not automatically adjust for
          inflation. Benefits can be taxable, and Medicare premiums can reduce the net amount you
          receive. None of those details are modeled here.
        </p>

        <h3>How a pension can fit a Coast FIRE plan</h3>
        <p>
          A pension is also outside the calculator. If a plan will pay you a monthly amount starting
          at a stated age, that income can reduce the spending your investments need to support
          after payments begin. As with Social Security, you can estimate the pension from your plan
          documents and lower the spending input for a rough comparison. Check when payments start,
          whether they increase with inflation, and what a survivor or joint-and-survivor option
          would pay. A pension that starts at 65 does not cover spending if you coast or retire
          earlier.
        </p>
        <p>
          Some jobs that did not pay into Social Security used to reduce Social Security benefits
          through rules such as the Windfall Elimination Provision. SSA now states that it no longer
          reduces benefits because of pensions from jobs that didn&apos;t pay into Social Security.
          Confirm current rules with SSA and your plan administrator rather than assuming an older
          explanation still applies.
        </p>

        <h3>Couples and a partner&apos;s savings</h3>
        <p>
          The calculator uses one current age, one retirement age, one savings balance, one
          contribution, and one spending target. It does not add a second person&apos;s accounts,
          Social Security record, or pension. A couple can still use it in two general ways:
        </p>
        <ul>
          <li>
            <strong>Household plan:</strong> enter combined invested savings, combined monthly
            contributions, and combined retirement spending. Pick one current age and one target
            retirement age that represent the household. This is a simplification if partners are
            different ages or plan to retire in different years.
          </li>
          <li>
            <strong>Separate plans:</strong> run the calculator once for each partner, using that
            person&apos;s savings, contributions, and share of spending. Then compare the two coast
            numbers. This still does not model shared expenses automatically.
          </li>
        </ul>
        <p>
          SSA notes that you might qualify for family or survivor benefits based on a family
          member&apos;s work. Those benefits are not inputs here. If one partner has a pension,
          include that only in the outside estimate of spending the portfolio must cover, and only
          after checking survivor options.
        </p>

        <h3 id="canada-uk">Canada and the United Kingdom</h3>
        <p>
          People also search for Coast FIRE in Canada and the UK. The same compounding math can be
          used as a savings estimate if every figure is in one currency, but this site does not
          model country-specific retirement systems. Inputs and results use a dollar sign, and the
          default 4% withdrawal rate comes from research on historical U.S. market returns.
        </p>
        <p>
          In Canada, the Government of Canada describes retirement income as usually coming from
          Old Age Security, the Canada Pension Plan or Québec Pension Plan, earnings, workplace
          pensions, and personal savings such as RRSPs and TFSAs. OAS eligibility is based mainly
          on years lived in Canada after age 18. CPP or QPP is based mainly on contributions while
          working. Public pensions are taxable, generally rise with inflation, and are not intended
          to cover all retirement spending. See{" "}
          <a href="https://www.canada.ca/en/services/retirement/learn/main-sources-retirement-income.html">
            Canada.ca: main sources of retirement income
          </a>
          ,{" "}
          <a href="https://www.canada.ca/en/services/benefits/publicpensions/cpp.html">
            the CPP retirement pension
          </a>
          , and{" "}
          <a href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security.html">
            Old Age Security
          </a>
          . This calculator does not include CPP, QPP, OAS, RRSP, or TFSA rules.
        </p>
        <p>
          In the UK, GOV.UK describes retirement income as potentially including the State Pension,
          workplace pensions, and personal or stakeholder pensions. The State Pension depends on
          your National Insurance record and starts at State Pension age, which is separate from
          the age you can take a workplace or personal pension. Many people also save in ISAs. See{" "}
          <a href="https://www.gov.uk/plan-retirement-income/your-pension-options">
            GOV.UK pension options
          </a>
          ,{" "}
          <a href="https://www.gov.uk/new-state-pension">the new State Pension</a>,{" "}
          <a href="https://www.gov.uk/workplace-pensions">workplace pensions</a>, and{" "}
          <a href="https://www.gov.uk/individual-savings-accounts">ISAs</a>. This calculator does
          not include State Pension, National Insurance, workplace pension, or ISA rules.
        </p>
      </div>

      <Byline />
      <LastUpdated />
      <Faq items={faqItems} />
      </div>
    </>
  );
}
