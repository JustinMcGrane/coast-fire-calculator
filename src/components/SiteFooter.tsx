import Link from "next/link";

const calculatorLinks = [
  { href: "/coast-fire-number", label: "Coast FIRE number" },
  { href: "/coast-fire-calculator-retirement", label: "Coast FIRE near retirement" },
  { href: "/fire-calculator", label: "FIRE calculator" },
  { href: "/how-long-will-my-money-last", label: "How long will my money last" },
  { href: "/barista-fire-calculator", label: "Barista FIRE calculator" },
];

const guideLinks = [
  { href: "/how-long-will-300k-last", label: "How long will $300k last" },
  { href: "/how-long-will-500k-last", label: "How long will $500k last" },
  { href: "/how-long-will-1-million-last", label: "How long will $1 million last" },
  { href: "/coast-fire-number-by-age", label: "Coast FIRE number by age" },
  { href: "/coast-fire-vs-barista-fire", label: "Coast FIRE vs Barista FIRE" },
  { href: "/embed", label: "Embed calculator" },
];

const companyLinks = [
  { href: "/pricing", label: "Premium" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <Link href="/" className="site-logo">
          coast<em>fire</em>
        </Link>
        <p>© {new Date().getFullYear()} Coast. Estimates only, not financial advice.</p>
      </div>
      <nav className="site-footer-nav" aria-label="Footer">
        <div className="site-footer-col">
          <h2>Calculators</h2>
          {calculatorLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="site-footer-col">
          <h2>Guides</h2>
          {guideLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="site-footer-col">
          <h2>Company &amp; Legal</h2>
          {companyLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </footer>
  );
}
