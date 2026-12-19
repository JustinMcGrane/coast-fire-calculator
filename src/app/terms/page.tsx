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
            You can cancel anytime through the billing portal linked from your dashboard. After you
            cancel, Premium stays active until the end of the period you&apos;ve already paid for.
          </li>
          <li>
            <span className="placeholder-note">
              [REFUND POLICY: e.g. &quot;Payments are non-refundable except where required by
              law.&quot; CONFIRM YOUR POLICY.]
            </span>
          </li>
          <li>
            <span className="placeholder-note">
              [TAXES: state whether prices include applicable taxes.]
            </span>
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
          The Site, including its design, text, and software, belongs to Get Coast Fire or its
          licensors. You may use the Site for personal, non-commercial purposes.{" "}
          <span className="placeholder-note">[ADJUST IF NEEDED.]</span>
        </p>

        <h2>Disclaimer</h2>
        <p>
          The Site is provided &quot;as is&quot; and &quot;as available,&quot; without warranties of
          any kind, to the extent permitted by law. We don&apos;t guarantee that results will be
          accurate or that the Site will be uninterrupted or error-free.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, Get Coast Fire won&apos;t be liable for any indirect,
          incidental, or consequential damages arising from your use of the Site or reliance on
          calculator results.{" "}
          <span className="placeholder-note">[HAVE THIS SECTION REVIEWED.]</span>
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
