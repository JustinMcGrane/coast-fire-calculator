"use client";

import { useState } from "react";
import { serializeShareParams } from "@/lib/shareParams";

export default function ShareLinkButton({ values }: { values: object }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const query = serializeShareParams(values);
    const url = `${window.location.origin}${window.location.pathname}?${query}`;

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    window.history.replaceState(window.history.state, "", `${window.location.pathname}?${query}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="share-row">
      <button type="button" className="ghost" onClick={handleCopy}>
        {copied ? "Copied" : "Copy share link"}
      </button>
      <span className="share-row-hint" aria-live="polite">
        {copied ? "Scenario link copied to the clipboard." : "Share this exact scenario."}
      </span>
    </div>
  );
}
