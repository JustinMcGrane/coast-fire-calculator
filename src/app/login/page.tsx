import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign in or create your free account",
  description:
    "Sign in or create your free Coast account. Enter your email or use Google — we'll email you a magic link, and a new account is created automatically if you don't have one.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <div className="wrap" style={{ maxWidth: 440, paddingTop: 64 }}>
      <h1 className="section-title" style={{ fontSize: 28 }}>
        Sign in or create your free account
      </h1>
      <p className="section-sub">
        Enter your email or continue with Google. We&apos;ll email you a magic link, and a new
        account is created automatically if you don&apos;t already have one. Save scenarios and
        track your coast plan over time.
      </p>
      <div className="panel login-panel" style={{ marginTop: 24 }}>
        <LoginForm />
      </div>
    </div>
  );
}
