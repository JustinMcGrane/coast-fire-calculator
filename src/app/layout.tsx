import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import OrganizationSchema from "@/components/OrganizationSchema";
import ReferralTracker from "@/components/ReferralTracker";
import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Coast FIRE Calculator: Free Coast Number & Coast Age | Coast",
    template: "%s | Coast",
  },
  description:
    "Free Coast FIRE calculator. Find the exact amount you need invested today to coast to retirement — no more contributions required. See your coast point on an interactive chart.",
  openGraph: {
    type: "website",
    siteName: "Coast",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1c2b",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = (await headers()).get("x-pathname") ?? "";
  const isEmbedWidget = pathname.startsWith("/embed/");

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      <body>
        <OrganizationSchema />
        <ReferralTracker />
        {!isEmbedWidget && <SiteHeader />}
        {children}
        {!isEmbedWidget && <SiteFooter />}
      </body>
    </html>
  );
}
