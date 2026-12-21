import { CANONICAL_ORIGIN } from "./seoMath";

// In production, never fall back to localhost: sitemap entries and Stripe
// success/cancel/portal return URLs are built from this.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production" ? CANONICAL_ORIGIN : "http://localhost:3000");
export const SITE_NAME = "Coast";
