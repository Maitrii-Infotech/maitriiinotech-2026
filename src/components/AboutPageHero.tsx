"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

/** About page hero — two-line statement reveal, cream on navy micro-label. */
export default function AboutPageHero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(SplitText);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("abt-hero--static");
      return;
    }

    let cancelled = false;
    let split: SplitText | null = null;

    document.fonts.ready.then(() => {
      if (cancelled || !rootRef.current) return;

      const heading = root.querySelector<HTMLElement>(".abt-hero-heading");
      const eyebrow = root.querySelector<HTMLElement>(".abt-hero-eyebrow");
      const subtext = root.querySelector<HTMLElement>(".abt-hero-sub");
      const rule = root.querySelector<HTMLElement>(".abt-hero-rule");
      if (!heading) return;

      split = new SplitText(heading, {
        type: "lines",
        mask: "lines",
        linesClass: "line",
      });

      gsap.set(split.lines, { yPercent: 115 });
      gsap.set([eyebrow, subtext], { y: 20, autoAlpha: 0 });
      gsap.set(rule, { scaleX: 0, transformOrigin: "left" });
      root.classList.add("abt-hero--ready");

      gsap
        .timeline({ delay: 0.55, defaults: { ease: "power4.out" } })
        .to(eyebrow, { y: 0, autoAlpha: 1, duration: 0.6 })
        .to(split.lines, { yPercent: 0, duration: 1, stagger: 0.12 }, "-=0.3")
        .to(rule, { scaleX: 1, duration: 0.8, ease: "power3.inOut" }, "-=0.5")
        .to(subtext, { y: 0, autoAlpha: 1, duration: 0.7, ease: "power2.out" }, "-=0.5");
    });

    return () => {
      cancelled = true;
      split?.revert();
    };
  }, []);

  return (
    <section className="abt-hero" ref={rootRef}>
      <p className="mn abt-hero-eyebrow">( About Us )</p>
      <h1 className="abt-hero-heading">
        <span className="abt-hero-navy">Tech Partner</span>
        <span className="abt-hero-red">Who Accelerates Your Growth</span>
      </h1>
      <span className="abt-hero-rule" aria-hidden />
      <p className="abt-hero-sub">
        We turn your ideas into impactful technology experiences that drive
        success.
      </p>
    </section>
  );
}
