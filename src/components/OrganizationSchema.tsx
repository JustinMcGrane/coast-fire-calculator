import { SITE_NAME, SITE_URL } from "@/lib/site";

// Site-wide identity signals for AI assistants and answer engines — who/what
// this is, independent of any single page's content. No ratings/reviews here
// since we have none to report truthfully.
export default function OrganizationSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "Coast FIRE",
        url: SITE_URL,
        description:
          "Coast builds free, unlimited Coast FIRE, FIRE, Barista FIRE, and retirement-drawdown calculators.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE_NAME} — Coast FIRE Calculator`,
        publisher: { "@id": `${SITE_URL}/#organization` },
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
