"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MISSION_VISION } from "@/data/about";

/** Mission / Vision — two navy panels, alternating tilt reveal. */
export default function AboutMissionVision() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".abt-mv-card").forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          rotation: i % 2 === 0 ? -2 : 2,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="abt-mv" ref={rootRef}>
      <div className="abt-mv-grid">
        {MISSION_VISION.map((item) => (
          <div className="abt-mv-card" key={item.title}>
            <div className="abt-mv-icon">
              <item.icon />
            </div>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
