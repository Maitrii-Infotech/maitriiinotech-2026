"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

/** Hero for the Services page — navy monument, char-cascade headline reveal. */
export default function ServicesHero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(SplitText);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("svc-hero--ready");
      return;
    }

    let cancelled = false;
    let split: SplitText | null = null;
    let tl: gsap.core.Timeline | null = null;

    document.fonts.ready.then(() => {
      if (cancelled || !rootRef.current) return;

      const q = gsap.utils.selector(root);
      const title = q(".svc-hero-title")[0] as HTMLElement;
      const fades = q(".svc-hero-fade") as HTMLElement[];
      const cue = q(".svc-hero-cue")[0] as HTMLElement;
      if (!title) return;

      split = new SplitText(title, {
        type: "words",
        mask: "words",
        wordsClass: "svc-hero-word",
      });

      gsap.set(split.words, { yPercent: 112 });
      gsap.set(fades, { y: 24, autoAlpha: 0 });
      if (cue) gsap.set(cue, { autoAlpha: 0 });
      root.classList.add("svc-hero--ready");

      tl = gsap.timeline({ delay: 0.5, defaults: { ease: "power4.out" } });
      tl.to(split.words, { yPercent: 0, duration: 1, stagger: 0.06 }, 0)
        .to(fades, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12, ease: "power2.out" }, 0.5);
      if (cue) {
        tl.to(cue, { autoAlpha: 0.7, duration: 0.6 }, 1.1).then(() => {
          gsap.to(cue, {
            y: 8,
            duration: 0.9,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
        });
      }
    });

    return () => {
      cancelled = true;
      tl?.kill();
      split?.revert();
    };
  }, []);

  return (
    <section className="svc-hero relative overflow-hidden pt-40 pb-24" ref={rootRef}>
      {/* Gradient background */}
      <div className="absolute inset-0 z-0 bg-gradient-navy" />

      {/* Floating blobs */}
      <div className="absolute top-20 -right-32 w-96 h-96 opacity-30 animate-float-slow blur-3xl rounded-full bg-gradient-coral" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 opacity-20 animate-float-reverse blur-3xl rounded-full bg-maitrii-navy-deep" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 animate-pulse blur-3xl rounded-full"
        style={{
          background: "radial-gradient(circle, var(--maitrii-red) 0%, transparent 70%)",
        }}
      />

      {/* Decorative dots */}
      <div className="absolute top-32 left-20 w-2 h-2 bg-maitrii-red/40 rounded-full animate-pulse" />
      <div
        className="absolute top-48 right-32 w-3 h-3 bg-maitrii-red/30 rounded-full animate-pulse"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="absolute bottom-20 left-1/4 w-2 h-2 bg-maitrii-red/50 rounded-full animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <span className="svc-hero-fade inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
          <span className="w-2 h-2 bg-maitrii-red rounded-full animate-pulse" />
          <span className="mn text-white/90">Our Services</span>
        </span>

        <h1 className="svc-hero-title text-4xl md:text-5xl lg:text-6xl text-bg mb-6">
          Comprehensive <span className="text-maitrii-red">IT Solutions</span>
        </h1>

        <p className="svc-hero-fade text-lg md:text-xl text-bg/80 max-w-3xl mx-auto">
          From concept to deployment, we deliver end-to-end technology
          solutions that drive digital transformation and accelerate business
          growth.
        </p>

        <div className="svc-hero-cue mn text-bg/70 mt-14 inline-flex flex-col items-center gap-1">
          <span>Scroll</span>
          <span aria-hidden>↓</span>
        </div>
      </div>
    </section>
  );
}
