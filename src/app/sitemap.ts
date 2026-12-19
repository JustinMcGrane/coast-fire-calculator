import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/coast-fire-number",
    "/coast-fire-calculator-retirement",
    "/fire-calculator",
    "/how-long-will-my-money-last",
    "/barista-fire-calculator",
    "/pricing",
    "/coast-fire-number-by-age",
    "/coast-fire-vs-barista-fire",
    "/how-long-will-300k-last",
    "/how-long-will-500k-last",
    "/how-long-will-1-million-last",
    "/embed",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
