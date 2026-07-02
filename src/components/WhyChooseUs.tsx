"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const REASONS = [
  {
    title: "End-to-End Expertise",
    desc: "From strategy and design to deployment, one team owns the entire stack.",
  },
  {
    title: "Award-Worthy Craft",
    desc: "Pixel-perfect interfaces with motion that holds a steady 60fps.",
  },
  {
    title: "Built to Scale",
    desc: "Robust, maintainable architecture that grows with your business.",
  },
  {
    title: "Partners, Not Vendors",
    desc: "We ship, iterate, and stay involved long after launch day.",
  },
];

/** Awwwards-style "Why Choose Us" — sticky heading + scroll-revealed reason rows. */
export default function WhyChooseUs() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // Keep everything visible, skip motion.
      gsap.set(root.querySelectorAll(".why-line"), { scaleX: 1 });
      return;
    }

    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      // Heading — line-by-line mask reveal
      const heading = root.querySelector<HTMLElement>(".why-heading");
      if (heading) {
        const split = new SplitText(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "line",
        });
        splits.push(split);
        gsap.set(split.lines, { yPercent: 115 });
        gsap.to(split.lines, {
          yPercent: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: root, start: "top 65%" },
        });
      }

      // Reason rows — divider draw + content fade-up
      gsap.utils.toArray<HTMLElement>(".why-row").forEach((row) => {
        const line = row.querySelector(".why-line");
        const inner = row.querySelector(".why-row-inner");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
        if (line) tl.to(line, { scaleX: 1, duration: 0.8, ease: "power3.inOut" });
        if (inner)
          tl.from(inner, { y: 40, opacity: 0, duration: 0.7, ease: "power3.out" }, "-=0.5");
      });
    }, root);

    return () => {
      ctx.revert();
      splits.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section className="why-us" ref={rootRef}>
      <div className="why-inner">
        <div className="why-left">
          <p className="mn why-eyebrow">( Why Choose Us )</p>
          <h2 className="why-heading">
            Built
            <br />
            to stand
            <br />
            out
          </h2>
          <p className="why-sub">
            We blend award-worthy design with production-grade engineering —
            one team, end to end.
          </p>
        </div>

        <div className="why-right">
          {REASONS.map((r, i) => (
            <div className="why-row" key={r.title}>
              <span className="why-line" aria-hidden />
              <div className="why-row-inner">
                <span className="mn why-num">0{i + 1}</span>
                <div className="why-row-content">
                  <h3 className="why-row-title">{r.title}</h3>
                  <p className="why-row-desc">{r.desc}</p>
                </div>
                <span className="why-arrow" aria-hidden>
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
