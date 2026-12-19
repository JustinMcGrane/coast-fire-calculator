"use client";

import { useEffect, useRef } from "react";
import { serializeShareParams } from "@/lib/shareParams";

// Keep the address bar in sync after the first user edit so a copied URL
// restores the same scenario. Skip the initial mount so a clean calculator
// URL stays parameter-free until someone actually changes an input.
export function useShareableUrl(values: object, enabled = true) {
  const skipFirstWrite = useRef(true);

  useEffect(() => {
    if (!enabled) return;
    if (skipFirstWrite.current) {
      skipFirstWrite.current = false;
      // If the visitor arrived on a parameterized URL, rewrite it with the
      // sanitized values so invalid query strings do not linger in the bar.
      if (window.location.search) {
        const query = serializeShareParams(values);
        window.history.replaceState(window.history.state, "", `${window.location.pathname}?${query}`);
      }
      return;
    }

    const query = serializeShareParams(values);
    const next = `${window.location.pathname}?${query}`;
    window.history.replaceState(window.history.state, "", next);
  }, [enabled, values]);
}
