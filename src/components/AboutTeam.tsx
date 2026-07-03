"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Linkedin, Mail } from "lucide-react";
import { LEADERSHIP_TEAM } from "@/data/about";

/** "Meet Our Visionaries" — leadership profile cards, batch stagger reveal. */
export default function AboutTeam() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(".abt-team-card", {
        start: "top 88%",
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="abt-team" ref={rootRef}>
      <div className="abt-section-header">
        <p className="mn abt-eyebrow">( Leadership )</p>
        <h2>Meet Our Visionaries</h2>
        <p className="abt-section-sub">
          The passionate leaders driving innovation and excellence at Maitrii
          Infotech
        </p>
      </div>

      <div className="abt-team-grid">
        {LEADERSHIP_TEAM.map((person) => (
          <div className="abt-team-card" key={person.name}>
            <div className="abt-team-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={person.image} alt={person.name} loading="lazy" decoding="async" />
            </div>
            <h3>{person.name}</h3>
            <span className="mn abt-team-role">{person.role}</span>
            <p>{person.bio}</p>
            <div className="abt-team-social">
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${person.name} on LinkedIn`}
              >
                <Linkedin />
              </a>
              <a href={`mailto:${person.email}`} aria-label={`Email ${person.name}`}>
                <Mail />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
