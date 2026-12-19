import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const LAST_UPDATED_DISPLAY = "December 19, 2026";
export const LAST_UPDATED_ISO = "2026-12-19";

export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const shareTitle = ogTitle ?? (title.includes("| Coast") ? title : `${title} | Coast`);
  const shareDescription = ogDescription ?? description;

  const documentTitle =
    path === "/"
      ? { absolute: shareTitle }
      : title;

  return {
    title: documentTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
    },
  };
}

export function webApplicationSchema({
  idPath,
  name,
  urlPath,
  description,
}: {
  idPath: string;
  name: string;
  urlPath: string;
  description: string;
}) {
  const url = `${SITE_URL}${urlPath === "/" ? "/" : urlPath}`;
  const idBase = idPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${idPath}`;

  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${idBase}#calculator`,
    name,
    url,
    description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };
}
