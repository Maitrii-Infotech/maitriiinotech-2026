"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import ProcessDiagram from "@/components/ProcessDiagram";

// grid of cover blocks tiled over the heading (alternating brand tones)
const COLS = 6;
const ROWS = 3;
const BLOCKS = Array.from({ length: COLS * ROWS }, (_, i) => i);

/**
 * "We believe in a process that works" — process section with a GSAP
 * fake-physics "falling blocks" heading reveal: brand-colored blocks cover
 * the headline, then drop away (accelerating fall + random tumble) on
 * scroll-in to expose the text. Diagram below is shared via ProcessDiagram.
 * (See ProcessFlow2 for the real-physics Matter.js variant.)
 */
export default function ProcessFlow() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("fb--static");
      return;
    }

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>(
        stage.querySelectorAll(".fb-block")
      );

      ScrollTrigger.create({
        trigger: stage,
        start: "top 65%",
        once: true,
        onEnter: () => {
          gsap.to(blocks, {
            y: () => stage.offsetHeight + window.innerHeight * 0.5,
            rotation: () => gsap.utils.random(-55, 55),
            autoAlpha: 0,
            ease: "power2.in", // accelerate downward = gravity feel
            duration: () => gsap.utils.random(0.9, 1.4),
            stagger: { each: 0.04, from: "random" },
          });
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="proc" ref={rootRef}>
      <span className="proc-hex proc-hex--tl" aria-hidden />
      <span className="proc-hex proc-hex--br" aria-hidden />

      <div className="proc-top">
        <div className="fb-stage" ref={stageRef}>
          <h2 className="proc-heading fb-heading">
            We believe in a <span className="proc-heading-red">process</span> that
            works
          </h2>
          <div className="fb-covers" aria-hidden>
            {BLOCKS.map((i) => (
              <span
                key={i}
                className={`fb-block fb-block--${i % 2 === 0 ? "red" : "navy"}`}
              />
            ))}
          </div>
        </div>

        <div className="proc-intro">
          <p className="proc-intro-copy">
            Every engagement runs the same battle-tested path — from first brief
            to long-term support. Drag the cards around; the flow always holds.
          </p>
          <Link className="ai-cta-btn" href="/contact">
            Start Your Project
            <ArrowRight className="ai-cta-btn-icon" />
          </Link>
        </div>
      </div>

      <ProcessDiagram />
    </section>
  );
}
