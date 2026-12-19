"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_EMBED_HEIGHT,
  MAX_EMBED_HEIGHT,
  MIN_EMBED_HEIGHT,
  buildEmbedSnippet,
  buildEmbedSrc,
  type EmbedTheme,
} from "@/lib/embed";

export default function EmbedCodeBuilder() {
  const [theme, setTheme] = useState<EmbedTheme>("dark");
  const [height, setHeight] = useState(DEFAULT_EMBED_HEIGHT);
  const [copied, setCopied] = useState(false);

  const snippet = useMemo(() => buildEmbedSnippet(theme, height), [theme, height]);
  const previewSrc = useMemo(() => {
    const url = new URL(buildEmbedSrc(theme));
    return `${url.pathname}${url.search}`;
  }, [theme]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      const input = document.createElement("textarea");
      input.value = snippet;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="embed-builder">
      <div className="embed-options panel">
        <div className="section-title">Embed options</div>
        <p className="section-sub">Preview the widget, then copy the iframe code for your site.</p>

        <div className="field">
          <label htmlFor="embed-theme">Theme</label>
          <div className="embed-toggle-row">
            <button
              type="button"
              className={theme === "dark" ? "primary" : "ghost"}
              onClick={() => setTheme("dark")}
            >
              Dark
            </button>
            <button
              type="button"
              className={theme === "light" ? "primary" : "ghost"}
              onClick={() => setTheme("light")}
            >
              Light
            </button>
          </div>
        </div>

        <div className="field">
          <label htmlFor="embed-height">Height (px)</label>
          <input
            id="embed-height"
            type="number"
            min={MIN_EMBED_HEIGHT}
            max={MAX_EMBED_HEIGHT}
            step={20}
            value={height}
            onChange={(e) => {
              const next = Number(e.target.value);
              if (!Number.isFinite(next)) return;
              setHeight(Math.min(MAX_EMBED_HEIGHT, Math.max(MIN_EMBED_HEIGHT, next)));
            }}
          />
        </div>

        <button type="button" className="primary" onClick={handleCopy}>
          {copied ? "Copied" : "Copy embed code"}
        </button>
        <p className="section-sub" style={{ marginTop: 12, marginBottom: 0 }} aria-live="polite">
          {copied
            ? "Iframe HTML and attribution link copied."
            : "Includes the iframe and a credit link back to Coast. On phones the calculator stacks, so a taller height such as 1600 works better."}
        </p>
      </div>

      <div className="embed-preview-block">
        <div className="section-title">Live preview</div>
        <p className="section-sub">This is the same widget readers will see on your page.</p>
        <iframe
          className="embed-preview-frame"
          src={previewSrc}
          title="Coast FIRE Calculator embed preview"
          width="100%"
          height={height}
          loading="lazy"
        />
        <label className="embed-code-label" htmlFor="embed-code">
          Ready-to-paste HTML
        </label>
        <textarea id="embed-code" className="embed-code" readOnly value={snippet} rows={5} />
      </div>
    </div>
  );
}
