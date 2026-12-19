import Link from "next/link";
import { LAST_UPDATED_DISPLAY } from "@/lib/seo";

export default function LastUpdated() {
  return (
    <p className="last-updated">
      Last updated: {LAST_UPDATED_DISPLAY} ·{" "}
      <Link href="/about#methodology">Methodology &amp; Sources</Link>
    </p>
  );
}
