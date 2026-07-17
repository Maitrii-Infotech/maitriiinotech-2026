"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TIMELINE = [
  {
    active: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    period: "January 2024 — Present",
    role: "Founder & Whole-time Director",
    org: "Maitrii Infotech Solutions Pvt. Ltd., Jaipur",
    detail:
      "Built and currently leads a 30-person engineering studio delivering custom software for SMBs across the US, Europe, and Australia. Technology portfolio spans fintech loan origination, logistics management, HRMS, clinic management, and AI-powered products. 20+ production platforms shipped globally.",
  },
  {
    active: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    period: "July 2022 — December 2023",
    role: "Finance & Operations Lead",
    org: "Maitrii Finmart (Mentor Finmart Pvt. Ltd.), Jaipur",
    detail:
      "Managed finance and compliance operations for an RBI-licensed NBFC, gaining deep domain understanding of loan origination, collections, reconciliation, and regulatory reporting. This operational experience directly informs the technology decisions he now makes as CTO — building systems that work for people who actually process loans.",
  },
  {
    active: false,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </svg>
    ),
    period: "January 2022 — June 2022",
    role: "Credit Analyst",
    org: "Dar Credit & Capital",
    detail:
      "Began career in credit analysis — evaluating borrower profiles, assessing risk, and building the quantitative foundations that underpin his understanding of the lending business. This hands-on credit experience gives him a perspective on fintech products that purely technical founders cannot offer.",
  },
];

/** Career timeline — each entry's dot pops in and its card slides in from the
 *  right as it scrolls into view; the connector line draws downward alongside. */
export default function UtkarshTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".ug-timeline-item");

      items.forEach((item) => {
        const dot = item.querySelector(".ug-timeline-dot");
        const body = item.querySelector(".ug-timeline-body");

        const tl = gsap.timeline({
          scrollTrigger: { trigger: item, start: "top 82%" },
        });
        tl.from(dot, { scale: 0, opacity: 0, duration: 0.4, ease: "back.out(2)" }).from(
          body,
          { x: 30, opacity: 0, duration: 0.6, ease: "power3.out" },
          "-=0.2"
        );
      });

      gsap.from(".ug-timeline-line", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 82%", end: "bottom 80%", scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="ug-timeline" role="list" ref={rootRef}>
      <div className="ug-timeline-line" aria-hidden />
      {TIMELINE.map((entry) => (
        <div className="ug-timeline-item" role="listitem" key={entry.period}>
          <div className={`ug-timeline-dot${entry.active ? " ug-active" : ""}`}>{entry.icon}</div>
          <div className="ug-timeline-body">
            <div className="ug-timeline-period">{entry.period}</div>
            <div className="ug-timeline-role">{entry.role}</div>
            <div className="ug-timeline-org">{entry.org}</div>
            <div className="ug-timeline-detail">{entry.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
