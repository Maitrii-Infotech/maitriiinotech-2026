"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

const SPLINE_SCENE =
  process.env.NEXT_PUBLIC_SPLINE_NEXBOT_SCENE?.trim() ||
  "https://prod.spline.design/1A0JCcqjtPoWxcgu/scene.splinecode";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="spline-hero__loader" aria-hidden>
      <span className="spline-hero__loader-ring" />
    </div>
  ),
});

/** Full-viewport Spline robot hero — no text overlay. */
export default function SplineHero2() {
  /* ── Register Spline asset Service Worker for browser caching ── */
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/spline-sw.js", { scope: "/" })
        .catch(() => {
          /* SW registration failed — Spline still works, just no cache */
        });
    }
  }, []);

  return (
    <section
      className="spline-hero2 relative h-[100svh] min-h-[640px] w-full overflow-hidden"
      aria-label="Interactive 3D robot"
    >
      <div className="absolute inset-0 z-0 bg-gradient-navy" />
      <div className="spline-embed absolute inset-0 z-10">
        <Spline scene={SPLINE_SCENE} className="h-full w-full" />
      </div>
    </section>
  );
}
