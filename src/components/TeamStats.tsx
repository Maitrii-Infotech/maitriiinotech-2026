"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Real figures, matching src/data/about.ts ABOUT_STATS.
const STATS = [
  { count: 50, suffix: "+", label: "Projects shipped" },
  { count: 10, suffix: "+", suffixSmall: "yrs", label: "Years of craft" },
  { count: 20, suffix: "+", label: "Happy clients" },
];

/** Closing stats panel — count-up numbers on scroll-in. */
export default function TeamStats() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const numEls = gsap.utils.toArray<HTMLElement>(".tm-num span", root);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      numEls.forEach((el, i) => (el.textContent = `${STATS[i].count}`));
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(".tm-stats-inner", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 80%" },
      });
      gsap.set(".tm-stats-inner", { opacity: 0, y: 60, scale: 0.97 });
      gsap.to(".tm-stats-inner", {
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 80%" },
      });

      ScrollTrigger.create({
        trigger: root,
        start: "top 75%",
        once: true,
        onEnter: () => {
          numEls.forEach((span, i) => {
            const target = STATS[i].count;
            const obj = { v: 0 };
            gsap.to(obj, {
              v: target,
              duration: 2,
              ease: "power2.out",
              onUpdate: () => {
                span.textContent = Math.floor(obj.v).toLocaleString();
              },
            });
          });
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tm-stats" ref={rootRef}>
      <div className="tm-stats-inner">
        <h3>
          Lean team.
          <br />
          One <em>tight ship</em>.
        </h3>
        {STATS.map((stat) => (
          <div className="tm-stat-block" key={stat.label}>
            <div className="tm-num">
              <span>0</span>
              {stat.suffix}
              {stat.suffixSmall && <small>{stat.suffixSmall}</small>}
            </div>
            <div className="tm-lbl">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
