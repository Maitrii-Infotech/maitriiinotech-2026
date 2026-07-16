import type { ReactNode } from "react";

/**
 * Shared navy hero template — badge pill + heading + subtext over a
 * gradient-navy canvas with a simple static SVG backdrop. Used by pages
 * that don't need a bespoke scroll-driven treatment (Careers, Contact,
 * About, Services). No animation — plain server-rendered markup.
 */
export default function SimpleHero({
  badge,
  heading,
  subtext,
  videoSrc,
  children,
}: {
  badge: string;
  heading: ReactNode;
  subtext: ReactNode;
  videoSrc?: string;
  children?: ReactNode;
}) {
  return (
    <section className="ai-hero relative z-0 overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Optional video backdrop */}
      {videoSrc ? (
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : null}

      {/* Gradient background */}
      <div className={`absolute inset-0 z-0 bg-gradient-navy ${videoSrc ? "opacity-70" : ""}`} />

      {/* Simple static SVG backdrop (skipped over a video backdrop — the
          circles read as clutter on top of real footage) */}
      {videoSrc ? null : (
        <svg
          className="absolute inset-0 z-0 h-full w-full"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <circle cx="1040" cy="90" r="240" style={{ fill: "var(--maitrii-red)" }} opacity="0.12" />
          <circle
            cx="1040"
            cy="90"
            r="240"
            style={{ fill: "none", stroke: "var(--maitrii-red)" }}
            strokeWidth="1.5"
            opacity="0.3"
          />
          <circle cx="90" cy="540" r="170" style={{ fill: "#ffffff" }} opacity="0.05" />
          <circle
            cx="90"
            cy="540"
            r="170"
            style={{ fill: "none", stroke: "#ffffff" }}
            strokeWidth="1"
            opacity="0.15"
          />
        </svg>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
          <span className="w-2 h-2 bg-maitrii-red rounded-full" />
          <span className="mn text-white/90">{badge}</span>
        </span>

        <h1 className="font-rader text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-bg mb-6">
          {heading}
        </h1>

        <p className="font-narrow text-base sm:text-lg md:text-xl text-bg/80 max-w-3xl mx-auto">
          {subtext}
        </p>

        {children}
      </div>
    </section>
  );
}
