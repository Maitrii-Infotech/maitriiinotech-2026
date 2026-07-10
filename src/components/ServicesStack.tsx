"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { techIconMap } from "@/components/TechIcons";

/**
 * Services card-deck — each card pins (GSAP ScrollTrigger pin:true) until
 * the next one arrives, then recedes: scales down, tilts, and dims under a
 * navy scrim. Desktop only; mobile gets a plain reveal stack. Adapted from
 * gsap-ui.shrid.in's sticky-scroll registry component — the demo's own
 * Lenis/scrollerProxy setup is dropped since this project already runs a
 * single global Lenis instance (SmoothScroll.tsx) driving ScrollTrigger.
 */
export default function ServicesStack() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".svc-panel");

      // entrance reveal — card children cascade in as the card arrives
      panels.forEach((panel) => {
        gsap.from(panel.querySelectorAll(".svc-reveal"), {
          y: 44,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 78%",
            once: true,
          },
        });
      });

      const mm = gsap.matchMedia();

      // pin + recede — each card pins in place until the next one arrives,
      // then scales down, tilts, and dims under a navy scrim as it's covered
      mm.add("(min-width: 1001px)", () => {
        const last = panels[panels.length - 1];

        panels.forEach((panel, i) => {
          const next = panels[i + 1];
          if (!next) return;

          ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            endTrigger: last,
            end: "top top",
            pin: true,
            pinSpacing: false,
          });

          ScrollTrigger.create({
            trigger: next,
            start: "top bottom",
            end: "top top",
            onUpdate: (self) => {
              const progress = self.progress;
              gsap.set(panel, {
                scale: 1 - progress * 0.25,
                rotation: (i % 2 === 0 ? 5 : -5) * progress,
                "--after-opacity": progress * 0.75,
              } as gsap.TweenVars);
            },
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="svc-stack-section" ref={rootRef}>
      <div className="svc-stack">
        {SERVICES.map((service, index) => (
          <article className="svc-panel" key={service.title}>
            <div
              className={`svc-panel-grid${index % 2 === 1 ? " svc-panel-grid--flip" : ""}`}
            >
              <div className="svc-panel-copy">
                <div className="svc-reveal svc-panel-head">
                  <span className="mn svc-panel-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="svc-panel-icon">
                    <service.icon />
                  </span>
                </div>

                <h2 className="svc-reveal">
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </h2>
                <p className="svc-reveal svc-panel-desc">{service.description}</p>

                <div className="svc-reveal svc-features">
                  {service.features.map((feature) => (
                    <div className="svc-feature" key={feature}>
                      <Check aria-hidden />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="svc-reveal svc-tags">
                  {service.technologies.map((tech) => {
                    const TechIcon = techIconMap[tech];
                    return (
                      <span className="mn svc-tag" key={tech}>
                        {TechIcon && <TechIcon className="svc-tag-icon" aria-hidden />}
                        {tech}
                      </span>
                    );
                  })}
                </div>

                <div className="svc-reveal">
                  <Link className="ai-cta-btn" href="/contact">
                    Discuss Your Project
                    <ArrowRight className="ai-cta-btn-icon" />
                  </Link>
                </div>
              </div>

              <div className="svc-reveal svc-panel-tile" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="svc-panel-tile-img"
                  src={`/images/services/${service.slug}.svg`}
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
