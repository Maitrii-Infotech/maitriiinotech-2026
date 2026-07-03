"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

/** Scroll-revealed project grid — real case studies from maitriiinfotech.com/portfolio. */
export default function PortfolioGrid() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(".portfolio-card", {
        start: "top 90%",
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="portfolio-grid-section" ref={rootRef}>
      <div className="ai-section-header animate-fade-up">
        <span className="mn ai-section-badge">
          <span className="ai-section-dot animate-pulse" />
          Selected Work
        </span>
        <h2>Projects We&apos;re Proud Of</h2>
      </div>

      <div className="portfolio-grid">
        {PORTFOLIO_PROJECTS.map((project) => (
          <div className="portfolio-card" key={project.title}>
            <div className="portfolio-card-img">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="portfolio-card-body">
              <span className="mn portfolio-card-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="portfolio-card-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="portfolio-card-footer">
                <span className="mn portfolio-card-result">{project.results}</span>
                <ExternalLink className="portfolio-card-icon" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
