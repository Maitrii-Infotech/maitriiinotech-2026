"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail } from "lucide-react";
import { LEADERSHIP_TEAM } from "@/data/about";

// lucide-react dropped brand/platform icons — inline SVG instead.
function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.68-2.91V8.48Z" />
    </svg>
  );
}

/** "Meet Our Visionaries" — leadership profile cards, batch stagger reveal. */
export default function AboutTeam() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".abt-team-card-anim", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".abt-team-grid",
          start: "top 88%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const directors = LEADERSHIP_TEAM.filter((person) => person.role.includes("Director"));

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
        {directors.map((person) => (
          <div className="abt-team-card-anim" key={person.name}>
            <div className="abt-team-card">
              <div className="abt-team-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={person.image} alt={person.name} loading="lazy" decoding="async" />
              </div>
              <h3>
                {person.profileUrl ? (
                  <Link className="abt-team-name-link" href={person.profileUrl}>
                    {person.name}
                  </Link>
                ) : (
                  person.name
                )}
              </h3>
              <span className="mn abt-team-role">{person.role}</span>
              <p>{person.bio}</p>
              <div className="abt-team-social">
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on LinkedIn`}
                >
                  <LinkedinIcon />
                </a>
                <a href={`mailto:${person.email}`} aria-label={`Email ${person.name}`}>
                  <Mail />
                </a>
              </div>
              {person.profileUrl && (
                <Link className="abt-team-profile-btn mn" href={person.profileUrl}>
                  View Profile
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
