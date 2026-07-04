"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_VALUES } from "@/data/about";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** "Principles That Guide Us" — 4-card value grid, perfectly aligned stagger reveal. */
export default function AboutValues() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const q = gsap.utils.selector(rootRef);
      const header = q(".abt-section-header")[0];
      const cards = q(".abt-value-card");

      gsap.from(header, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: header,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(cards, {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".abt-values-grid",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: rootRef }
  );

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
