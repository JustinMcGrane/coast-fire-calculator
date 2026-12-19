import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./SignOutButton";

export default async function SiteHeader() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
        coast<em>fire</em>
      </Link>
      <nav className="site-nav">
        <Link href="/coast-fire-number">Coast FIRE number</Link>
        <Link href="/coast-fire-calculator-retirement">Coast FIRE near retirement</Link>
        <Link href="/fire-calculator">FIRE calculator</Link>
        <Link href="/how-long-will-my-money-last">How long will my money last</Link>
        <Link href="/barista-fire-calculator">Barista FIRE calculator</Link>
        <Link href="/pricing">Premium</Link>
        {user ? (
          <>
            <Link href="/dashboard">Dashboard</Link>
            <SignOutButton />
          </>
        ) : (
          <Link href="/login">Sign in</Link>
        )}
      </nav>
    </header>
  );
}
