import { CANONICAL_ORIGIN } from "@/lib/seoMath";

const ORGANIZATION_ID = `${CANONICAL_ORIGIN}/#organization`;
const PERSON_ID = `${CANONICAL_ORIGIN}/#justin-mcgrane`;
const WEBSITE_ID = `${CANONICAL_ORIGIN}/#website`;

// Site-wide identity signals for AI assistants and answer engines — who/what
// this is, independent of any single page's content. No ratings/reviews here
// since we have none to report truthfully. Page-level WebApplication and
// FAQPage JSON-LD stay on their own pages and are not duplicated here.
export default function OrganizationSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "Get Coast Fire",
        alternateName: ["Coast", "Coast FIRE"],
        url: CANONICAL_ORIGIN,
        email: "techhead7818@gmail.com",
        founder: { "@id": PERSON_ID },
        description:
          "Coast builds free, unlimited Coast FIRE, FIRE, Barista FIRE, and retirement-drawdown calculators.",
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Justin McGrane",
        jobTitle: "Founder",
        worksFor: { "@id": ORGANIZATION_ID },
        email: "techhead7818@gmail.com",
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: CANONICAL_ORIGIN,
        name: "Coast — Free Coast FIRE & Retirement Calculators",
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
