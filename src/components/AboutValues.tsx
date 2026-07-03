"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_VALUES } from "@/data/about";

/** "Principles That Guide Us" — 4-card value grid, batch stagger reveal. */
export default function AboutValues() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(".abt-value-card", {
        start: "top 90%",
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 50,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="abt-values" ref={rootRef}>
      <div className="abt-section-header">
        <p className="mn abt-eyebrow">( Our Values )</p>
        <h2>Principles That Guide Us</h2>
      </div>

      <div className="abt-values-grid">
        {ABOUT_VALUES.map((value) => (
          <div className="abt-value-card" key={value.title}>
            <div className="abt-value-icon">
              <value.icon />
            </div>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
