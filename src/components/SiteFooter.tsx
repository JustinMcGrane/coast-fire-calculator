import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Coast. Estimates only, not financial advice.</span>
      <nav className="site-footer-nav" aria-label="Footer">
        <Link href="/coast-fire-number">Coast FIRE number</Link>
        <Link href="/coast-fire-calculator-retirement">Coast FIRE near retirement</Link>
        <Link href="/fire-calculator">FIRE calculator</Link>
        <Link href="/how-long-will-my-money-last">How long will my money last</Link>
        <Link href="/how-long-will-300k-last">How long will $300k last</Link>
        <Link href="/how-long-will-500k-last">How long will $500k last</Link>
        <Link href="/how-long-will-1-million-last">How long will $1 million last</Link>
        <Link href="/barista-fire-calculator">Barista FIRE calculator</Link>
        <Link href="/coast-fire-number-by-age">Coast FIRE number by age</Link>
        <Link href="/coast-fire-vs-barista-fire">Coast FIRE vs Barista FIRE</Link>
        <Link href="/embed">Embed Calculator</Link>
        <Link href="/pricing">Premium</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms of Service</Link>
      </nav>
    </footer>
  );
}
