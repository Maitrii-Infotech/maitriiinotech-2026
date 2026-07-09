"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const SPLINE_SCENE =
  "https://prod.spline.design/0oDupUjeZGI8zBxt/scene.splinecode";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="spline-hero__loader" aria-hidden>
      <span className="spline-hero__loader-ring" />
    </div>
  ),
});

/** Interactive Spline robot hero for the "Do I Need AI?" page. */
export default function SplineHero() {
  const rootRef = useRef<HTMLElement>(null);
  const [showScene, setShowScene] = useState(true);

  // Intro loader: cover the page until the hero is ready. Ready = at least 2s
  // elapsed AND (no Spline scene on this device, OR the scene finished loading).
  // A 6s hard cap hides it even if Spline stalls / errors.
  const [minPassed, setMinPassed] = useState(false);
  const [sceneLoaded, setSceneLoaded] = useState(false);
  const [forced, setForced] = useState(false);
  const ready = forced || (minPassed && (!showScene || sceneLoaded));

  useEffect(() => {
    const min = window.setTimeout(() => setMinPassed(true), 2000);
    const cap = window.setTimeout(() => setForced(true), 6000);
    return () => {
      window.clearTimeout(min);
      window.clearTimeout(cap);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setShowScene(!reduced.matches);
    };

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.classList.add("spline-hero--ready");
        return;
      }

      const fades = gsap.utils.toArray<HTMLElement>(".spline-hero-fade", root);
      gsap.set(fades, { y: 28, autoAlpha: 0 });
      root.classList.add("spline-hero--ready");

      gsap.to(fades, {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.35,
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="spline-hero relative min-h-[92vh] overflow-hidden pt-36 pb-16 md:pt-40 md:pb-20"
      aria-label="AI solutions hero"
    >
      <div
        className={`ai-hero-loader${ready ? " is-hidden" : ""}`}
        role="status"
        aria-live="polite"
        aria-hidden={ready}
      >
        <span className="ai-hero-loader__ring" />
        <span className="ai-hero-loader__label mn">Loading</span>
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-navy" />

      <div className="absolute top-20 -right-32 h-96 w-96 rounded-full bg-gradient-coral opacity-30 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-maitrii-navy-deep opacity-20 blur-3xl animate-float-reverse" />
      <div
        className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-3xl animate-pulse"
        style={{
          background:
            "radial-gradient(circle, var(--maitrii-red) 0%, transparent 70%)",
        }}
      />

      <div className="absolute top-32 left-20 h-2 w-2 rounded-full bg-maitrii-red/40 animate-pulse" />
      <div
        className="absolute top-48 right-32 h-3 w-3 rounded-full bg-maitrii-red/30 animate-pulse"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="absolute bottom-20 left-1/4 h-2 w-2 rounded-full bg-maitrii-red/50 animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-6 lg:min-h-[calc(92vh-9rem)] lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="spline-hero__copy max-w-2xl text-center lg:max-w-xl lg:text-left">
          <span className="spline-hero-fade inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-maitrii-red animate-pulse" />
            <span className="mn text-white/90">AI Solutions</span>
          </span>

          <h1 className="spline-hero-fade mt-8 font-rader text-4xl text-bg md:text-5xl lg:text-6xl">
            Bringing AI into your business isn&apos;t just a tech upgrade
            <br />
            it&apos;s a{" "}
            <span className="text-maitrii-red">Strategic Evolution</span>
          </h1>

          <p className="spline-hero-fade mt-6 font-narrow text-lg text-bg/80 md:text-xl">
            In today&apos;s hyper-connected world, doing more with less
            isn&apos;t just an option, it&apos;s survival. AI goes beyond
            traditional technology, solving problems faster, smarter, and at
            scale to give your business the edge it needs to thrive.
          </p>
        </div>

        {showScene ? (
          <div className="spline-hero__scene pointer-events-auto relative mx-auto mt-10 h-[340px] w-full max-w-[520px] lg:absolute lg:right-[-4%] lg:top-1/2 lg:mt-0 lg:h-[min(78vh,720px)] lg:max-w-none lg:w-[52%] lg:-translate-y-1/2 xl:right-[-2%] xl:w-[48%]">
            <Spline
              scene={SPLINE_SCENE}
              className="h-full w-full"
              onLoad={() => setSceneLoaded(true)}
            />
          </div>
        ) : (
          <div
            className="spline-hero__fallback pointer-events-none relative mx-auto mt-10 h-[280px] w-full max-w-[420px] lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:h-[min(60vh,560px)] lg:w-[45%] lg:-translate-y-1/2"
            aria-hidden
          >
            <div className="absolute inset-0 rounded-[40%] bg-maitrii-red/10 blur-3xl" />
            <div className="absolute inset-8 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm" />
          </div>
        )}
      </div>
    </section>
  );
}
