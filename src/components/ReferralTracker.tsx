"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Logs only the first page view of a browser session (sessionStorage guard),
// so navigating between calculators doesn't produce one row per click —
// this tracks where visits originate, not in-site navigation.
export default function ReferralTracker() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      if (sessionStorage.getItem("coast_referral_logged")) return;
      sessionStorage.setItem("coast_referral_logged", "1");
    } catch {
      // sessionStorage unavailable (private browsing, etc.) — log anyway
    }

    fetch("/api/track-referral", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ referrer: document.referrer, landingPath: pathname }),
      keepalive: true,
    }).catch(() => {
      // best-effort only; never surface a tracking failure to the user
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
