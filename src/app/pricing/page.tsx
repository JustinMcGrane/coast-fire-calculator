import { createClient } from "@/lib/supabase/server";
import { getIsPremium } from "@/lib/subscription";
import UpgradeButtons from "@/components/UpgradeButtons";
import Faq from "@/components/Faq";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coast FIRE Premium Pricing: Free vs. Premium",
  description:
    "Coast FIRE Premium pricing: $8/mo or $69/yr for unlimited saved scenarios, net worth tracking, Monte Carlo bands, and PDF export. Calculators stay free.",
  path: "/pricing",
  ogTitle: "Coast FIRE Premium Pricing: Free vs. Premium | Coast",
});

const faqItems = [
  {
    question: "Is the Coast FIRE calculator itself free?",
    answer:
      "Yes — every calculator on this site is free and unlimited to use, with no account required. Premium only adds saving, tracking, and simulation features for signed-in users.",
  },
  {
    question: "What's the difference between Free and Premium?",
    answer:
      "A free account can save 1 scenario. Premium ($8/mo or $69/yr) adds unlimited saved scenarios compared side by side, net worth check-ins tracking actual balance against your projection, Monte Carlo probability bands, and PDF report export.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Premium is a monthly or annual subscription with no long-term contract, managed through Stripe's billing portal from your dashboard — cancel anytime and you'll keep access through the end of the period you already paid for.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "There's no separate trial period, but the free tier itself has no time limit — the calculator is free forever, and you can save 1 scenario on a free account indefinitely before deciding whether Premium is worth it.",
  },
];

const tableCell: React.CSSProperties = {
  padding: "12px 16px",
  borderBottom: "1px solid var(--line)",
  textAlign: "left",
};

export default async function PricingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isPremium = user ? await getIsPremium(user.id) : false;

  return (
    <div className="wrap" style={{ paddingTop: 48 }}>
      <div className="content-section" style={{ margin: "0 auto 40px", textAlign: "center" }}>
        <h1>Coast FIRE Premium</h1>
        <p>
          The calculator itself is free forever, no account required. Premium adds the tools for
          tracking your plan over time and seeing a realistic range of outcomes instead of one
          straight line.
        </p>
      </div>

      <div className="grid" style={{ maxWidth: 760, margin: "0 auto" }}>
        <div className="panel">
          <div className="section-title">Free</div>
          <p className="section-sub">$0 forever</p>
          <ul style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 2, paddingLeft: 18 }}>
            <li>Full Coast FIRE calculator, unlimited use</li>
            <li>No account required</li>
            <li>Save 1 scenario with a free account</li>
          </ul>
        </div>
        <div className="results-panel">
          <div className="section-title">Premium</div>
          <p className="section-sub">$8/mo or $69/yr</p>
          <ul style={{ color: "var(--text)", fontSize: 14, lineHeight: 2, paddingLeft: 18 }}>
            <li>Unlimited saved scenarios, compared side by side</li>
            <li>Net worth check-ins: actual vs. projected over time</li>
            <li>Monte Carlo probability bands (10th/50th/90th percentile)</li>
            <li>Quarterly email reminders to log your net worth</li>
          </ul>
          {isPremium ? (
            <p className="status-copy" style={{ marginBottom: 0 }}>
              You&apos;re on Premium. Manage your billing from the{" "}
              <Link href="/dashboard">dashboard</Link>.
            </p>
          ) : user ? (
            <UpgradeButtons />
          ) : (
            <p className="section-sub" style={{ marginBottom: 0 }}>
              <Link href="/login">Sign in</Link> first, then upgrade.
            </p>
          )}
        </div>
      </div>

      <div className="content-section" style={{ maxWidth: 760, margin: "48px auto 0" }}>
        <h2>Free vs. Premium, feature by feature</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr>
              <th style={tableCell}>Feature</th>
              <th style={tableCell}>Free</th>
              <th style={tableCell}>Premium ($8/mo or $69/yr)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tableCell}>Use the calculators</td>
              <td style={tableCell}>Unlimited, no account required</td>
              <td style={tableCell}>Unlimited, no account required</td>
            </tr>
            <tr>
              <td style={tableCell}>Saved scenarios</td>
              <td style={tableCell}>1</td>
              <td style={tableCell}>Unlimited, compared side by side</td>
            </tr>
            <tr>
              <td style={tableCell}>Net worth tracking</td>
              <td style={tableCell}>—</td>
              <td style={tableCell}>Actual balance vs. projection over time</td>
            </tr>
            <tr>
              <td style={tableCell}>Monte Carlo simulation</td>
              <td style={tableCell}>—</td>
              <td style={tableCell}>10th/50th/90th percentile probability bands</td>
            </tr>
            <tr>
              <td style={tableCell}>PDF report export</td>
              <td style={tableCell}>—</td>
              <td style={tableCell}>Included</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={faqItems} />
    </div>
  );
}
