import type { Metadata } from "next";
import CoastCalculator from "@/components/CoastCalculator";
import { parseEmbedTheme } from "@/lib/embed";
import { parseCoastShareParams, type SearchParams } from "@/lib/shareParams";
import { PUBLIC_SITE_URL } from "@/lib/embed";

export const metadata: Metadata = {
  title: "Coast FIRE Calculator Widget",
  description: "Embeddable Coast FIRE calculator widget from Coast.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/embed/coast-fire-calculator" },
};

export default function EmbedCoastFireCalculatorPage({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const theme = parseEmbedTheme(searchParams?.theme);

  return (
    <div className={`embed-widget embed-theme-${theme}`}>
      <CoastCalculator initialInputs={parseCoastShareParams(searchParams)} embed />
      <footer className="embed-attribution">
        <a href={`${PUBLIC_SITE_URL}/`} target="_blank" rel="noopener">
          Powered by Coast — Free Coast FIRE Calculator
        </a>
      </footer>
    </div>
  );
}
