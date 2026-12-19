import { pageMetadata, LAST_UPDATED_DISPLAY } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Get Coast Fire collects, uses, and shares information when you use the Coast FIRE calculators, accounts, and Premium billing.",
  path: "/privacy",
  ogTitle: "Privacy Policy | Coast",
});

export default function PrivacyPage() {
  return (
    <div className="wrap policy-page">
      <div className="content-section" style={{ marginTop: 0 }}>
        <h1>Privacy Policy</h1>
        <p>Last updated: {LAST_UPDATED_DISPLAY}</p>
        <p>
          This Privacy Policy explains how Get Coast Fire, operated by Justin McGrane
          (&quot;Coast&quot;, &quot;we&quot;, &quot;us&quot;) collects, uses, and shares information
          when you use getcoastfire.com (the &quot;Site&quot;).
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Calculator inputs.</strong> The numbers you enter into the calculators.{" "}
            <span className="placeholder-note">
              [CONFIRM WHETHER INPUTS ARE STORED ON OUR SERVERS, KEPT ONLY IN YOUR BROWSER, OR SAVED
              ONLY WHEN YOU SAVE A SCENARIO.]
            </span>
          </li>
          <li>
            <strong>Account information.</strong> If you create an account, we receive your email
            address. If you sign in with Google, we receive the basic account information Google
            shares for sign-in, such as your name and email address.
          </li>
          <li>
            <strong>Saved scenarios and net worth check-ins.</strong> If you save scenarios or log
            net worth check-ins, we store that information with your account.
          </li>
          <li>
            <strong>Payment information.</strong> Premium payments are processed by Stripe. We
            don&apos;t receive or store your full card number. We may receive limited billing
            details from Stripe, such as your subscription status and the last four digits of your
            card. <span className="placeholder-note">[CONFIRM]</span>
          </li>
          <li>
            <strong>Usage information.</strong>{" "}
            <span className="placeholder-note">
              [DESCRIBE ANY ANALYTICS, COOKIES, OR LOG DATA, OR STATE THAT NONE ARE USED.]
            </span>
          </li>
        </ul>

        <h2>How we use information</h2>
        <ul>
          <li>To provide and operate the calculators and your account</li>
          <li>To save scenarios and track progress if you choose to use those features</li>
          <li>To process Premium subscriptions and manage billing</li>
          <li>
            To send account emails, such as sign-in links, and Premium reminders such as quarterly
            net worth reminders, if you receive them
          </li>
          <li>To respond to questions you send us</li>
          <li>
            <span className="placeholder-note">[ADD ANY OTHER USES]</span>
          </li>
        </ul>

        <h2>How we share information</h2>
        <p>
          We don&apos;t sell your personal information. We share information with service providers
          that help run the Site, including:
        </p>
        <ul>
          <li>
            <strong>Stripe</strong>, for payment processing and subscription billing
          </li>
          <li>
            <strong>Supabase</strong>, for account sign-in and storing account data{" "}
            <span className="placeholder-note">[CONFIRM]</span>
          </li>
          <li>
            <strong>Google</strong>, if you choose to sign in with Google
          </li>
          <li>
            <strong>Vercel</strong>, which hosts the Site{" "}
            <span className="placeholder-note">[CONFIRM]</span>
          </li>
          <li>
            <span className="placeholder-note">[ANY EMAIL, ANALYTICS, OR OTHER PROVIDERS]</span>
          </li>
        </ul>
        <p>We may also share information if required by law or to protect our rights and users.</p>

        <h2>Cookies</h2>
        <p className="placeholder-note">
          [DESCRIBE COOKIES USED, INCLUDING SIGN-IN SESSION COOKIES, AND HOW USERS CAN CONTROL
          THEM.]
        </p>

        <h2>Data retention</h2>
        <p>
          We keep account information for as long as your account is active, or as needed to provide
          the service and meet legal obligations.{" "}
          <span className="placeholder-note">[ADD RETENTION DETAILS.]</span>
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask to access, correct, or delete your account information by contacting us at{" "}
          <a href="mailto:techhead7818@gmail.com">techhead7818@gmail.com</a>. You can manage or cancel a
          Premium subscription through the billing portal linked from your dashboard.
        </p>

        <h2>Children</h2>
        <p>
          The Site isn&apos;t directed to children under{" "}
          <span className="placeholder-note">[13 / 16]</span>, and we don&apos;t knowingly collect
          personal information from them.
        </p>

        <h2>Security</h2>
        <p>
          We use reasonable measures to protect information, but no method of transmission or
          storage is completely secure.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. We&apos;ll change the &quot;Last
          updated&quot; date above when we do.
        </p>

        <h2>Contact</h2>
        <p>
          Get Coast Fire
          <br />
          Justin McGrane
          <br />
          <a href="mailto:techhead7818@gmail.com">techhead7818@gmail.com</a>
          <br />
          <span className="placeholder-note">[MAILING ADDRESS, IF YOU CHOOSE TO LIST ONE]</span>
        </p>
      </div>
    </div>
  );
}
