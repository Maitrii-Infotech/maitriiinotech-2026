"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface Reason {
  title: string;
  desc: string;
}

export interface WhyChooseUsProps {
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  reasons?: Reason[];
  theme?: {
    bg?: string;     // e.g. "var(--ff-canvas-light)" or "#ffffff"
    text?: string;   // e.g. "var(--ff-navy)" or "#1a2138"
    accent?: string; // e.g. "var(--ff-blue)" or "#3b82f6"
  };
  className?: string;
}

const DEFAULT_REASONS: Reason[] = [
  {
    title: "End-to-End Expertise",
    desc: "From strategy and design to deployment, one team owns the entire stack.",
  },
  {
    title: "Security-First Builds",
    desc: "Secure coding practices, hardened deployments, and audited dependencies by default.",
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

/** Awwwards-style "Why Choose Us" — gravity heading + scroll-revealed reason rows. */
export default function WhyChooseUs({
  eyebrow = "( Why Choose Us )",
  title = (
    <>
      Built
      <br />
      to stand
      <br />
      out
    </>
  ),
  subtitle = "We blend thoughtful design with production-grade engineering — one team, end to end.",
  reasons = DEFAULT_REASONS,
  theme,
  className = "",
}: WhyChooseUsProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 1000px)").matches;
    if (reduce || isMobile) {
      // Keep everything visible, skip motion.
      gsap.set(root.querySelectorAll(".why-line, .why-heading-rule"), { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Left column — eyebrow, heading, rule, sub stagger in
      gsap.from(root.querySelectorAll(".why-left > *:not(.why-heading-rule)"), {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.querySelector(".why-left"),
          start: "top 80%",
          once: true,
        },
      });

      // Accent rule draws in after the heading lands
      gsap.to(root.querySelector(".why-heading-rule"), {
        scaleX: 1,
        duration: 0.8,
        delay: 0.35,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: root.querySelector(".why-left"),
          start: "top 80%",
          once: true,
        },
      });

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

    return () => ctx.revert();
  }, []);

  // Map theme variables to CSS variables passed as inline styles
  const styleVariables = theme
    ? ({
        "--why-bg": theme.bg,
        "--why-text": theme.text,
        "--why-accent": theme.accent,
      } as React.CSSProperties)
    : undefined;

  return (
    <section className={`why-us ${className}`} ref={rootRef} style={styleVariables}>
      <div className="why-inner">
        <div className="why-left">
          <p className="mn why-eyebrow">{eyebrow}</p>
          <h2 className="why-heading">{title}</h2>
          <span className="why-heading-rule" aria-hidden />
          <p className="why-sub">{subtitle}</p>
        </div>

        <div className="why-right">
          {reasons.map((r, i) => (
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

