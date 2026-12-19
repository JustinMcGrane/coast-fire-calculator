import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Faq from "@/components/Faq";
import EmbedCodeBuilder from "@/components/EmbedCodeBuilder";
import { PUBLIC_SITE_URL } from "@/lib/embed";

export const metadata: Metadata = {
  title: "Embed the Coast FIRE Calculator",
  description:
    "Add the free Coast FIRE calculator to your blog, newsletter, or Substack with a copy-paste iframe and a small attribution link.",
  alternates: { canonical: "/embed" },
  openGraph: {
    title: "Embed the Coast FIRE Calculator",
    description:
      "Free embeddable Coast FIRE calculator for personal finance blogs and newsletters.",
    url: "/embed",
  },
  twitter: {
    card: "summary_large_image",
    title: "Embed the Coast FIRE Calculator",
    description:
      "Free embeddable Coast FIRE calculator for personal finance blogs and newsletters.",
  },
};

const faqItems = [
  {
    question: "Is the embeddable Coast FIRE calculator free?",
    answer:
      "Yes. The widget is the same free calculator as the homepage — no account, no usage cap, and no paid plan required to embed it.",
  },
  {
    question: "Do I need to keep the attribution link?",
    answer:
      "Yes. Please leave the visible credit line under the iframe: “Powered by Coast — Free Coast FIRE Calculator,” linking to https://www.getcoastfire.com/. The widget itself also shows that credit so readers can open the full calculator.",
  },
  {
    question: "Will the embed work on Substack, WordPress, or Ghost?",
    answer:
      "Yes, on any platform that allows custom HTML or an iframe embed. Paste the copied snippet into an HTML block. If a platform strips iframes, link to the full calculator instead.",
  },
  {
    question: "Can I change the calculator defaults inside the embed?",
    answer:
      "Readers can edit every input inside the widget. If you want the iframe to open on a specific scenario, add the same query parameters used by the shareable calculator links.",
  },
];

export default function EmbedPage() {
  return (
    <>
      <Hero
        eyebrow="Embeddable calculator"
        title="Put the Coast FIRE calculator"
        emphasis="on your site"
        subhead="A lightweight iframe of the free Coast FIRE calculator, with a small credit link. Built for personal finance blogs, newsletters, and Substacks."
      />

      <div className="wrap">
        <EmbedCodeBuilder />
      </div>

      <div className="content-section">
        <h2>How to add the widget</h2>
        <p>
          Copy the HTML above and paste it into your post or page. The iframe loads{" "}
          <Link href="/embed/coast-fire-calculator">the chromeless calculator</Link>, so your
          header, footer, and article layout stay yours. Keep the attribution line under the frame
          so readers can open the full tool at{" "}
          <a href={`${PUBLIC_SITE_URL}/`} target="_blank" rel="noopener">
            getcoastfire.com
          </a>
          .
        </p>
        <h3>WordPress, Ghost, and Substack</h3>
        <p>
          Use a Custom HTML block on WordPress or Ghost. On Substack, add an HTML embed if your
          plan supports it; otherwise link readers to the{" "}
          <Link href="/">Coast FIRE calculator</Link>. After publishing, increase the height if the
          chart feels cramped on mobile — the widget stacks to a single column on narrow screens,
          and 1600px is a safer phone height.
        </p>
        <h3>A fair credit link</h3>
        <p>
          The embed is free to use. In return, please keep the visible attribution. That credit is
          how other readers find the calculator, and it is the only requirement for using the
          widget.
        </p>
      </div>

      <Faq items={faqItems} />
    </>
  );
}
