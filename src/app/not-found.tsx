import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="hero-eyebrow">Page not found</div>
      <h1>
        This page is <em>off the map</em>.
      </h1>
      <p>
        The link may be outdated, or the page may have moved. Head back to the Coast FIRE calculator
        to keep planning.
      </p>
      <Link href="/" className="primary-link">
        Back to the calculator
      </Link>
    </div>
  );
}
