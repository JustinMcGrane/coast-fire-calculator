import Link from "next/link";
import { pageMetadata, LAST_UPDATED_DISPLAY } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Coast — Free FIRE & Retirement Calculators",
  description:
    "Who builds Coast, why the calculators exist, and how the estimates are calculated. Free Coast FIRE, FIRE, and retirement calculators.",
  path: "/about",
  ogTitle: "About Coast — Free FIRE & Retirement Calculators | Coast",
});

export default function AboutPage() {
  return (
    <div className="wrap policy-page">
      <div className="content-section" style={{ marginTop: 0 }}>
        <h1>About Coast</h1>
        <p>
          Coast is a set of free retirement and financial-independence calculators. You can use
          every calculator without an account, and results update as you change the inputs.
        </p>

        <h2>Who runs Coast</h2>
        <p>
          Coast is run by Justin McGrane. He created Coast to give users a better
          way to manage their finances and a clearer vision of the future.
        </p>

        <h2>Why Coast exists</h2>
        <p>
          Planning for financial independence usually comes down to a few questions: How much do I
          need? When can I slow down? Will my savings last? Coast answers those questions with
          simple calculators that show the math behind each result, so you can see how each input
          changes the outcome.
        </p>

        <h2>What you can calculate</h2>
        <ul>
          <li>
            <Link href="/">Free Coast FIRE calculator</Link>: the amount you need invested today to
            coast to retirement.
          </li>
          <li>
            <Link href="/coast-fire-calculator-retirement">Coast FIRE retirement calculator</Link>
            : the same calculation when retirement is 10-15 years away.
          </li>
          <li>
            <Link href="/fire-calculator">FIRE calculator</Link>: the age you reach full financial
            independence at your current savings rate.
          </li>
          <li>
            <Link href="/barista-fire-calculator">Barista FIRE calculator</Link>: part-time income
            plus a partial withdrawal, bridging to full retirement.
          </li>
          <li>
            <Link href="/how-long-will-my-money-last">How long will my money last?</Link>: how long
            retirement savings last at a given withdrawal.
          </li>
          <li>
            <Link href="/coast-fire-number-by-age">Coast FIRE number by age</Link>: coast numbers at
            ages 25 through 55 across common spending targets.
          </li>
          <li>
            <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>: zero-withdrawal
            coasting compared with a part-time bridge.
          </li>
        </ul>

        <h2>How the estimates work</h2>
        <p>
          The calculators assume a constant annual return and constant contributions or withdrawals.
          Real markets don&apos;t move in a straight line, so treat results as estimates, not
          predictions. See <a href="#methodology">Methodology &amp; Sources</a> below for details.
        </p>

        <h2>Not financial advice</h2>
        <p>
          Coast provides estimates for educational purposes only. It isn&apos;t financial, tax, or
          investment advice. Consider speaking with a qualified advisor about your own situation.
        </p>

        <h2>Contact</h2>
        <p>
          Questions or feedback? Visit the <Link href="/contact">contact page</Link>.
        </p>

        <h2 id="methodology">Methodology &amp; Sources</h2>
        <ul>
          <li>
            <strong>Retirement number:</strong> desired annual spending in retirement ÷ safe
            withdrawal rate. For example, $60,000 ÷ 4% = $1,500,000.
          </li>
          <li>
            <strong>Coast FIRE number:</strong> the retirement number discounted back to today at
            the expected annual return, over the years until the target retirement age.
          </li>
          <li>
            <strong>Projections:</strong> balances are projected month by month. The monthly growth
            rate is (1 + annual return)^(1/12) − 1, and contributions or withdrawals are applied
            each month.
          </li>
          <li>
            <strong>Returns are nominal:</strong> results aren&apos;t adjusted for inflation unless
            you enter a lower, inflation-adjusted (real) return. Real return = (1 + nominal return)
            ÷ (1 + inflation) − 1. The savings longevity calculator also has an inflation field that
            raises withdrawals each year.
          </li>
          <li>
            <strong>The 4% rule:</strong> the default 4% safe withdrawal rate comes from research on
            historical U.S. market returns:
            <ul>
              <li>
                <a href="https://www.financialplanningassociation.org/learning/publications/journal/OCT94-determining-withdrawal-rates-using-historical-data">
                  William P. Bengen, &quot;Determining Withdrawal Rates Using Historical Data,&quot;{" "}
                  <em>Journal of Financial Planning</em>, October 1994
                </a>
                . That Financial Planning Association page is the original journal record; FPA
                currently requires sign-in to read the full article. A free publisher reprint of
                the same October 1994 article is in{" "}
                <a href="https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf">
                  FPA&apos;s March 2004 Journal PDF
                </a>
                .
              </li>
              <li>
                <a href="https://www.aaii.com/journal/199802/feature.pdf">
                  Philip L. Cooley, Carl M. Hubbard, and Daniel T. Walz, &quot;Retirement Savings:
                  Choosing a Withdrawal Rate That Is Sustainable,&quot; <em>AAII Journal</em>,
                  February 1998
                </a>{" "}
                (often called the Trinity Study).
              </li>
            </ul>
          </li>
          <li>
            <strong>Limits:</strong> the calculators don&apos;t model taxes, fees, Social Security,
            pensions, or changing returns. Premium&apos;s Monte Carlo simulation shows a range of
            possible outcomes instead of a single path.
          </li>
        </ul>

        <h2 id="other-income">Social Security, pensions, and couples</h2>
        <p>
          The calculators do not take Social Security, a pension, or a partner&apos;s savings as
          inputs. Those sources can still matter in a Coast FIRE plan, because they may cover part
          of retirement spending after they start. The homepage explains, as general information
          and not financial advice, how someone might account for them outside the calculator by
          adjusting the spending figure. See{" "}
          <Link href="/#social-security-pensions-couples">
            Social Security, pensions, and couples
          </Link>
          .
        </p>
        <p>
          The same homepage section notes that the calculator does not model Canadian or UK
          retirement systems, including CPP, OAS, the UK State Pension, or related savings
          accounts. See <Link href="/#canada-uk">Canada and the United Kingdom</Link>.
        </p>
        <p>Last updated: {LAST_UPDATED_DISPLAY}</p>
      </div>
    </div>
  );
}
