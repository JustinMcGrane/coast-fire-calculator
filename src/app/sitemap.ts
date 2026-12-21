import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { LAST_UPDATED_ISO } from "@/lib/seo";

const CALCULATOR_PAGES = [
  { path: "", priority: 1 },
  { path: "/coast-fire-number", priority: 0.7 },
  { path: "/coast-fire-calculator-retirement", priority: 0.7 },
  { path: "/fire-calculator", priority: 0.7 },
  { path: "/how-long-will-my-money-last", priority: 0.7 },
  { path: "/barista-fire-calculator", priority: 0.7 },
  { path: "/pricing", priority: 0.7 },
  { path: "/coast-fire-number-by-age", priority: 0.7 },
  { path: "/coast-fire-vs-barista-fire", priority: 0.7 },
  { path: "/what-is-coast-fire", priority: 0.7 },
  { path: "/how-long-will-300k-last", priority: 0.7 },
  { path: "/how-long-will-500k-last", priority: 0.7 },
  { path: "/how-long-will-1-million-last", priority: 0.7 },
  { path: "/embed", priority: 0.7 },
] as const;

const POLICY_PAGES = ["/about", "/contact", "/privacy", "/terms"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...CALCULATOR_PAGES.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: LAST_UPDATED_ISO,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...POLICY_PAGES.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: LAST_UPDATED_ISO,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
