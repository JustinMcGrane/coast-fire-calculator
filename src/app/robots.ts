import type { MetadataRoute } from "next";
import { CANONICAL_ORIGIN } from "@/lib/seoMath";

const disallow = ["/api/", "/dashboard", "/auth/", "/login"];

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      // Explicit allow rules for AI search and citation crawlers. Public
      // calculator pages stay open; private, auth, and API routes stay closed.
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow,
      })),
    ],
    sitemap: `${CANONICAL_ORIGIN}/sitemap.xml`,
  };
}
