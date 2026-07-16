"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// Stage "stickers" placed along the route (like city labels)
const STAGES = [
  { label: "GPS TRACKED", top: "34%", left: "10%", rot: -8 },
  { label: "ROUTE OPTIMIZED", top: "46%", left: "66%", rot: 6 },
  { label: "ON SCHEDULE", top: "74%", left: "16%", rot: -5 },
];

// Scattered sticker photos (the first two are brand-colored SVG logo marks
// on a white card, like the Fundflick logo card; the third is a real photo)
const PHOTOS = [
  { src: "/img/fleet-logistics-1.svg", top: "22%", left: "64%", rot: 7, w: "w-44", logo: true },
  { src: "/img/fleet-logistics-2.svg", top: "58%", left: "10%", rot: -6, w: "w-40", logo: true },
  { src: "/img/contact-1.webp", top: "80%", left: "64%", rot: 9, w: "w-44", logo: false },
];

export default function TruckJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      // Reveal headings + stickers as they enter
      gsap.utils.toArray<HTMLElement>(".tj-rise").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      if (reduce || !truckRef.current) return;

      // Truck drives along the dashed road, tied to scroll.
      // autoRotate (offset 0) keeps the side-view truck pointing along the road.
      gsap.to(truckRef.current, {
        motionPath: {
          path: "#tj-path",
          align: "#tj-path",
          alignOrigin: [0.5, 0.5],
          autoRotate: 0,
        },
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 400);
    window.addEventListener("load", refresh);

    return () => {
      clearTimeout(t);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[220vh] overflow-hidden bg-bg"
      style={{ fontFamily: "var(--font-outfit), sans-serif" }}
    >
      {/* dashed road (fills the whole section) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 2000"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          id="tj-path"
          d="M -80 220 C 360 80, 560 520, 860 470 S 1180 760, 700 1020 S 180 1320, 760 1500 S 1320 1680, 1560 1900"
          stroke="var(--maitrii-red-dark)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="2 26"
          opacity="0.85"
        />
      </svg>

      {/* the truck */}
      <div ref={truckRef} className="absolute top-0 left-0 z-20 w-24 sm:w-32">
        <img
          src="/plan/truck%20(1).svg"
          alt="Truck"
          className="w-full h-auto drop-shadow-xl select-none pointer-events-none"
          style={{ transform: "scaleX(-1)" }}
        />
      </div>

      {/* ===== Intro copy (top) ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 md:pt-32">
        <span className="tj-rise inline-block rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-maitrii-red-dark shadow-md -rotate-3">
          Fleet intelligence, live
        </span>
        <h2 className="tj-rise mt-7 text-5xl sm:text-7xl md:text-8xl font-black uppercase leading-[0.9] tracking-tight text-black">
          Track your fleet, <br />
          <span className="text-maitrii-red-dark">mile by mile</span>
        </h2>
        <p className="tj-rise mt-7 max-w-md text-base sm:text-lg font-semibold leading-relaxed text-black">
          Live GPS tracking, smart route optimization, and maintenance alerts —
          Maitrii keeps every vehicle in your fleet visible and on schedule.
        </p>
      </div>

      {/* ===== Stage stickers ===== */}
      {STAGES.map((s) => (
        <div
          key={s.label}
          className="tj-rise absolute z-10"
          style={{ top: s.top, left: s.left, transform: `rotate(${s.rot}deg)` }}
        >
          <span
            className="text-3xl sm:text-5xl font-black uppercase italic text-maitrii-red"
            style={{
              textShadow:
                "2px 2px 0 #fff, -2px -2px 0 #fff, 2px -2px 0 #fff, -2px 2px 0 #fff",
            }}
          >
            {s.label}
          </span>
        </div>
      ))}

      {/* ===== Scattered sticker photos ===== */}
      {PHOTOS.map((p, i) => (
        <div
          key={i}
          className={`tj-rise absolute z-10 ${p.w} hidden sm:block`}
          style={{ top: p.top, left: p.left, transform: `rotate(${p.rot}deg)` }}
        >
          <div className="rounded-2xl border-4 border-white bg-white shadow-2xl overflow-hidden">
            <img
              src={p.src}
              alt=""
              className={`w-full h-44 select-none pointer-events-none ${
                p.logo ? "object-contain p-4" : "object-cover"
              }`}
            />
          </div>
        </div>
      ))}

      {/* ===== Outro (bottom) ===== */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 text-center px-6">
        <h3 className="tj-rise text-4xl sm:text-6xl font-black uppercase leading-none text-black">
          Every Mile. Visible.
        </h3>
        <p className="tj-rise mt-4 text-sm font-bold uppercase tracking-widest text-maitrii-red-dark">
          One cockpit, your entire fleet
        </p>
      </div>
    </section>
  );
}
