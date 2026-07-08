"use client";

import dynamic from "next/dynamic";

/** Default robot scene — replace via NEXT_PUBLIC_SPLINE_NEXBOT_SCENE after Spline export */
const SPLINE_SCENE =
  process.env.NEXT_PUBLIC_SPLINE_NEXBOT_SCENE?.trim() ||
  "https://prod.spline.design/0oDupUjeZGI8zBxt/scene.splinecode";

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
  return (
    <section
      className="spline-hero2 relative h-[100svh] min-h-[640px] w-full overflow-hidden"
      aria-label="Interactive 3D robot"
    >
      <div className="absolute inset-0 z-0 bg-gradient-navy" />
      <div className="absolute inset-0 z-10">
        <Spline scene={SPLINE_SCENE} className="h-full w-full" />
      </div>
    </section>
  );
}