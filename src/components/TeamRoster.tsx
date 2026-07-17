"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { User } from "lucide-react";
import { LEADERSHIP_TEAM } from "@/data/about";

const PLACEHOLDER_SLOTS = 0;

/** "The Crew" roster grid — full team, no open placeholder slots. */
export default function TeamRoster() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".tm-eyebrow, .tm-head h2, .tm-head p", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".tm-head", start: "top 80%" },
      });

      ScrollTrigger.batch(".tm-tcard", {
        start: "top 85%",
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 80,
            scale: 0.9,
            opacity: 0,
            rotation: (i: number) => (i % 2 === 0 ? -3 : 3),
            duration: 1,
            stagger: 0.08,
            ease: "back.out(1.3)",
          }),
        once: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tm-section" id="tm-roster" ref={rootRef}>
      <div className="tm-head">
        <div>
          <p className="mn tm-eyebrow">( The Crew )</p>
          <h2>
            Designers, builders
            <br />
            and the <em>quietly brilliant</em>.
          </h2>
        </div>
        <p>
          Every person you see here touches every project we ship. No middle
          layer, no handoffs to strangers — just direct work with the people
          doing it.
        </p>
      </div>

      <div className="tm-grid">
        {LEADERSHIP_TEAM.map((person) => {
          const inner = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={person.image} alt={person.name} loading="lazy" decoding="async" />
              <div className="tm-tmeta">
                <div className="tm-nm">{person.name}</div>
                <div className="tm-rl">{person.role}</div>
              </div>
            </>
          );
          // Members with a dedicated profile page link to it; the rest stay static.
          return person.profileUrl ? (
            <Link className="tm-tcard tm-tcard--link" href={person.profileUrl} key={person.name}>
              {inner}
              <span className="tm-tcard-profile-btn mn" aria-hidden>
                View Profile
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ) : (
            <div className="tm-tcard" key={person.name}>
              {inner}
            </div>
          );
        })}

        {Array.from({ length: PLACEHOLDER_SLOTS }, (_, i) => (
          <div className="tm-tcard tm-tcard--placeholder" key={i}>
            <div className="tm-tcard-placeholder-icon">
              <User />
            </div>
            <div className="tm-tmeta">
              <div className="tm-nm">Joining Soon</div>
              <div className="tm-rl">Open Role</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
