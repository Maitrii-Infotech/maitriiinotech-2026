"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Intro section with a parallax portrait (desktop only). */
export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const portrait = portraitRef.current;
    if (!section || !portrait || window.innerWidth <= 1000) return;

    const tween = gsap.to(portrait, {
      y: -200,
      rotation: -25,
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="about-hero" ref={sectionRef}>
      <div className="about-hero-header">
        <h1>Hi, we&apos;re</h1>
        <h1>Maitrii</h1>
      </div>
      <div className="about-hero-bio">
        <p className="ss">
          Maitrii Infotech is a design and full-stack studio obsessed with
          building award-worthy digital experiences. From pixel-perfect
          interfaces to robust backend systems, we live where beautiful design
          meets clean code — crafting sites that make you pause mid-scroll and
          wonder &quot;how did they do that?&quot;
        </p>
        <p className="mn">Code / Design / Craft / Repeat</p>
      </div>
      <div className="about-hero-portrait" ref={portraitRef}>
        <img src="/images/services-header/portrait.jpeg" alt="Maitrii Infotech" />
      </div>
    </section>
  );
}
