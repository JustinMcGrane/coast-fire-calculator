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
            <strong>Calculator inputs.</strong> The calculators run in your browser. We do not save
            the numbers you type unless you choose to save a scenario to an account. On the Coast
            FIRE, FIRE, and savings-longevity calculators, after you edit an input those numbers are
            written into the page URL so you can copy a shareable link. Anyone you send that link to
            can see the inputs in the URL. The embeddable Coast FIRE widget keeps inputs inside the
            widget and does not rewrite the host page URL. The Barista FIRE calculator keeps inputs
            in the browser unless you save a scenario.
          </li>
          <li>
            <strong>Account information.</strong> If you create an account, we receive your email
            address. If you sign in with Google, we receive the basic account information Google
            shares for sign-in, such as your name and email address.
          </li>
          <li>
            <strong>Saved scenarios and net worth check-ins.</strong> If you save scenarios or log
            net worth check-ins, we store that information with your account in Supabase, including
            the calculator inputs and the headline result for each saved scenario.
          </li>
          <li>
            <strong>Payment information.</strong> Premium payments are processed by Stripe. We
            don&apos;t receive or store your full card number. We store subscription status, the
            Stripe customer and subscription identifiers, the price identifier, and the current
            billing period end so we can manage Premium access.
          </li>
          <li>
            <strong>Usage information.</strong> We do not use third-party analytics, advertising
            pixels, or similar tracking tools. On the first page view of a browser session, we log
            the referring site&apos;s domain if one is present, the landing page path, and the
            browser user agent. That log is stored in Supabase so we can see which sites and AI
            assistants send visitors here. It does not include your IP address, and it is not tied
            to an account. Our host, Vercel, may keep standard server logs needed to operate and
            secure the Site.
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
          <li>To understand which sites and AI assistants refer visitors to the Site</li>
          <li>To respond to questions you send us</li>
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
            <strong>Supabase</strong>, for account sign-in, magic-link emails, and storing account
            data, saved scenarios, net worth check-ins, subscription status, and referral logs
          </li>
          <li>
            <strong>Google</strong>, if you choose to sign in with Google
          </li>
          <li>
            <strong>Vercel</strong>, which hosts the Site
          </li>
          <li>
            <strong>Resend</strong>, which sends quarterly net worth reminder emails to Premium
            users
          </li>
        </ul>
        <p>We may also share information if required by law or to protect our rights and users.</p>

        <h2>Cookies</h2>
        <p>
          If you sign in, Supabase sets authentication cookies so the Site can keep you signed in
          and refresh your session. Those cookies are required for account features such as saving
          scenarios and managing Premium. We also use your browser&apos;s session storage to
          remember that a referral visit was already logged during the current session; that is not
          a cookie. We do not use advertising or third-party analytics cookies. You can block or
          delete cookies in your browser settings. If you block authentication cookies, sign-in and
          account features will not work. The calculators themselves still run without an account.
        </p>

        <h2>Data retention</h2>
        <p>
          We keep account information, saved scenarios, net worth check-ins, and subscription
          records while your account is active. If you delete your account or send a verified
          deletion request, we delete that account data within 30 days, except where we must keep
          information to comply with law or to retain payment records. Referral logs are not tied to
          an account and are kept only as operational records of visit sources.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask to access, correct, or delete your account information by contacting us at{" "}
          <a href="mailto:techhead7818@gmail.com">techhead7818@gmail.com</a>. You can manage or cancel a
          Premium subscription through the billing portal linked from your dashboard.
        </p>

        <h2>Children</h2>
        <p>
          The Site isn&apos;t directed to children under 13, and we don&apos;t knowingly collect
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
        </p>
      </div>
    </div>
  );
}
