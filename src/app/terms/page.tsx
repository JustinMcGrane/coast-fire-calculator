import { pageMetadata, LAST_UPDATED_DISPLAY } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service for Coast FIRE calculators, accounts, and Premium subscriptions operated by Get Coast Fire.",
  path: "/terms",
  ogTitle: "Terms of Service | Coast",
});

export default function TermsPage() {
  return (
    <div className="wrap policy-page">
      <div className="content-section" style={{ marginTop: 0 }}>
        <h1>Terms of Service</h1>
        <p>Last updated: {LAST_UPDATED_DISPLAY}</p>
        <p>
          These Terms of Service (&quot;Terms&quot;) govern your use of getcoastfire.com (the
          &quot;Site&quot;), operated by Get Coast Fire (Justin McGrane) (&quot;Coast&quot;,
          &quot;we&quot;, &quot;us&quot;). By using the Site, you agree to these Terms.
        </p>

        <h2>Use of the calculators</h2>
        <p>
          The calculators are free to use. Results are estimates based on the inputs and assumptions
          you choose, including a constant annual return. They are for educational and informational
          purposes only and aren&apos;t financial, investment, tax, or legal advice. You are
          responsible for how you use the results.
        </p>

        <h2>Accounts</h2>
        <p>
          You may create an account to save scenarios. You&apos;re responsible for keeping access to
          your account secure and for activity under your account. You must provide accurate
          information.
        </p>

        <h2>Premium subscriptions and payments</h2>
        <ul>
          <li>
            Premium is an optional paid subscription, currently $8/month or $69/year. Prices may
            change, and we&apos;ll show the current price before you subscribe.
          </li>
          <li>
            Payments are processed by Stripe. By subscribing, you also agree to Stripe&apos;s
            applicable terms.
          </li>
          <li>
            Subscriptions renew automatically at the end of each billing period unless you cancel.
          </li>
          <li>
            You can cancel a Premium subscription anytime before the next billing cycle to prevent
            renewal. Cancel through the billing portal linked from your dashboard. After you cancel,
            Premium stays active until the end of the period you&apos;ve already paid for.
          </li>
          <li>
            Payments are non-refundable except where required by applicable law.
          </li>
          <li>
            Prices exclude applicable taxes. Applicable sales, VAT, or similar taxes may be added at
            checkout where required.
          </li>
        </ul>

        <h2>Acceptable use</h2>
        <p>
          You agree not to misuse the Site, including by attempting to access accounts or systems
          without authorization, interfering with the Site&apos;s operation, or using the Site in
          violation of law.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The Site, including its design, text, calculators, charts, and software, belongs to Get
          Coast Fire or its licensors. You may use the calculators for personal, non-commercial
          purposes. You may embed the Coast FIRE calculator widget on another site as described on
          our embed page, provided you keep the required attribution link. You may not copy, modify,
          resell, or reverse engineer the Site except as allowed by applicable law.
        </p>

        <h2>Disclaimer</h2>
        <p>
          The Site is provided &quot;as is&quot; and &quot;as available,&quot; without warranties of
          any kind, to the extent permitted by law. We don&apos;t guarantee that results will be
          accurate or that the Site will be uninterrupted or error-free.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, Get Coast Fire and Justin McGrane will not be
          liable for any indirect, incidental, special, consequential, or punitive damages, or for
          any loss of profits, data, or goodwill, arising from your use of the Site or reliance on
          calculator results. Our total liability for any claim relating to the Site or Premium is
          limited to the amount you paid us for Premium in the 12 months before the claim, or zero
          dollars if you have not paid for Premium. Some jurisdictions do not allow certain
          limitations of liability, so some of these limits may not apply to you.
        </p>

        <h2>Termination</h2>
        <p>
          We may suspend or end access to the Site or an account if these Terms are violated.
        </p>

        <h2>Governing law</h2>
        <p>
          These Terms are governed by the laws of the United States, without regard to
          conflict-of-law rules.
        </p>

        <h2>Changes to these Terms</h2>
        <p>
          We may update these Terms from time to time. We&apos;ll change the &quot;Last
          updated&quot; date above when we do.
        </p>

        <h2>Contact</h2>
        <p>
          Get Coast Fire
          <br />
          Justin McGrane
          <br />
          <a href="mailto:techhead7818@gmail.com">techhead7818@gmail.com</a>
        </p>
      </div>
    </div>
  );
}
