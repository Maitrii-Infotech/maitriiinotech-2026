"use client";

import { useEffect, useState } from "react";

/**
 * Intro loader for the portfolio page. Covers the page until ready = at least
 * 2s elapsed AND the window `load` event fired (images / marquee logos in), with
 * a 6s hard cap so it never sticks if an asset stalls.
 */
export default function PortfolioLoader() {
  const [minPassed, setMinPassed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [forced, setForced] = useState(false);
  const ready = forced || (minPassed && loaded);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setForced(true);
      return;
    }

    const min = window.setTimeout(() => setMinPassed(true), 2000);
    const cap = window.setTimeout(() => setForced(true), 6000);

    if (document.readyState === "complete") {
      setLoaded(true);
    } else {
      const onLoad = () => setLoaded(true);
      window.addEventListener("load", onLoad);
      return () => {
        window.clearTimeout(min);
        window.clearTimeout(cap);
        window.removeEventListener("load", onLoad);
      };
    }

    return () => {
      window.clearTimeout(min);
      window.clearTimeout(cap);
    };
  }, []);

  return (
    <div
      className={`ai-hero-loader${ready ? " is-hidden" : ""}`}
      role="status"
      aria-live="polite"
      aria-hidden={ready}
    >
      <span className="ai-hero-loader__ring" />
      <span className="ai-hero-loader__label mn">Loading</span>
    </div>
  );
}
