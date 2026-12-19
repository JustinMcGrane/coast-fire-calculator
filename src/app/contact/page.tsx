import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Coast",
  description:
    "Contact Coast with questions, feedback, or problems with the calculators, your account, or Premium billing.",
  path: "/contact",
  ogTitle: "Contact Coast | Coast",
});

export default function ContactPage() {
  return (
    <div className="wrap policy-page">
      <div className="content-section" style={{ marginTop: 0 }}>
        <h1>Contact Coast</h1>
        <p>Questions, feedback, or a problem with a calculator? We&apos;d like to hear from you.</p>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:techhead7818@gmail.com">techhead7818@gmail.com</a>
        </p>
        <p>
          If your question is about your account or a Premium subscription, include the email
          address you use to sign in. Please don&apos;t send passwords or payment card details by
          email.
        </p>
        <p>
          We aim to reply within{" "}
          <span className="placeholder-note">[RESPONSE TIME, e.g. 2 business days]</span>.
        </p>
        <p>
          For details on how we handle your information, see our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
