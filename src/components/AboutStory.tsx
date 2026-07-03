"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ABOUT_STATS } from "@/data/about";

/** "Meet Our Team" story copy + a 2x2 panel of count-up stats. */
export default function AboutStory() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const statEls = gsap.utils.toArray<HTMLElement>(".abt-stat-value", root);
    if (reduce) {
      statEls.forEach((el, i) => {
        el.textContent = `${ABOUT_STATS[i].value}${ABOUT_STATS[i].suffix}`;
      });
      return;
    }

    let cancelled = false;
    let split: SplitText | null = null;

    document.fonts.ready.then(() => {
      if (cancelled || !rootRef.current) return;

      const heading = root.querySelector<HTMLElement>(".abt-story-heading");
      const ctx = gsap.context(() => {
        if (heading) {
          split = new SplitText(heading, {
            type: "lines",
            mask: "lines",
            linesClass: "line",
          });
          gsap.set(split.lines, { yPercent: 115 });
          gsap.to(split.lines, {
            yPercent: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: { trigger: root, start: "top 65%" },
          });
        }

        gsap.utils.toArray<HTMLElement>(".abt-story-para").forEach((p, i) => {
          gsap.from(p, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: p, start: "top 88%" },
          });
        });

        gsap.utils.toArray<HTMLElement>(".abt-stat").forEach((stat, i) => {
          gsap.from(stat, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: stat, start: "top 90%" },
          });
        });

        // count-up numbers, one ScrollTrigger for the whole panel
        const counted = { done: false };
        ScrollTrigger.create({
          trigger: ".abt-stats-panel",
          start: "top 85%",
          once: true,
          onEnter: () => {
            if (counted.done) return;
            counted.done = true;
            statEls.forEach((el, i) => {
              const target = ABOUT_STATS[i];
              const obj = { val: 0 };
              gsap.to(obj, {
                val: target.value,
                duration: 1.6,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = `${Math.round(obj.val)}${target.suffix}`;
                },
              });
            });
          },
        });
      }, root);

      return () => ctx.revert();
    });

    return () => {
      cancelled = true;
      split?.revert();
    };
  }, []);

  return (
    <section className="abt-story" ref={rootRef}>
      <div className="abt-story-grid">
        <div className="abt-story-text">
          <p className="mn abt-eyebrow">( Our Team )</p>
          <h2 className="abt-story-heading">Meet Our Team</h2>
          <p className="abt-story-para">
            Our team is built with highly experienced professionals, each
            having 6 to 7+ years of expertise in the IT industry.
          </p>
          <p className="abt-story-para">
            From Artificial Intelligence and modern web technologies to
            scalable product development, every member brings deep knowledge,
            passion, and dedication.
          </p>
          <p className="abt-story-para">
            Together, we focus on delivering impactful digital solutions that
            create real value for our clients.
          </p>
        </div>

        <div className="abt-stats-panel">
          {ABOUT_STATS.map((stat) => (
            <div className="abt-stat" key={stat.label}>
              <span className="abt-stat-value">0{stat.suffix}</span>
              <span className="mn abt-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
