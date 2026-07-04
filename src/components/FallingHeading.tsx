"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Reusable "gravity" heading reveal — brand-colored blocks tile over the
 * heading and drop away (accelerating fall + random tumble) on scroll-in,
 * exposing the text. GSAP fake-physics (no heavy dep). Pass the fully-styled
 * heading element as children; this only adds the falling-block mask on top.
 *
 * Used by ProcessFlow and WhyChooseUs. Reduced-motion: no drop, plain text.
 */
export default function FallingHeading({
  children,
  cols = 6,
  rows = 3,
  start = "top 68%",
  className = "",
}: {
  children: ReactNode;
  cols?: number;
  rows?: number;
  start?: string;
  className?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const blocks = Array.from({ length: cols * rows }, (_, i) => i);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.classList.add("fb--static");
      return;
    }

    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>(stage.querySelectorAll(".fb-block"));

      ScrollTrigger.create({
        trigger: stage,
        start,
        once: true,
        onEnter: () => {
          gsap.to(els, {
            y: () => stage.offsetHeight + window.innerHeight * 0.5,
            rotation: () => gsap.utils.random(-55, 55),
            autoAlpha: 0,
            ease: "power2.in", // accelerate downward = gravity feel
            duration: () => gsap.utils.random(0.9, 1.4),
            stagger: { each: 0.04, from: "random" },
          });
        },
      });
    }, stage);

    return () => ctx.revert();
  }, [start]);

  return (
    <div className={`fb-stage${className ? ` ${className}` : ""}`} ref={stageRef}>
      {children}
      <div
        className="fb-covers"
        aria-hidden
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {blocks.map((i) => (
          <span
            key={i}
            className={`fb-block fb-block--${i % 2 === 0 ? "red" : "navy"}`}
          />
        ))}
      </div>
    </div>
  );
}
