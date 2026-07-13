"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SERVICES = [
  {
    id: "service-card-1",
    title: "Frontend Development",
    img: 1,
    desc: "Pixel-accurate, responsive interfaces in React and Next.js — fast to load, smooth to use, and accessible on every screen.",
    tech: [
      { name: "React", icon: "react-1.svg" },
      { name: "Next.js", icon: "next-js.svg" },
      { name: "JavaScript", icon: "javascript-r.svg" },
      { name: "CSS3", icon: "css-3.svg" },
      { name: "HTML5", icon: "html-1.svg" },
    ],
  },
  {
    id: "service-card-2",
    title: "Backend Development",
    img: 2,
    desc: "Secure APIs, clean data models, and infrastructure that stays fast under load and scales with your product.",
    tech: [
      { name: "PHP", icon: "php-4.svg" },
      { name: "PostgreSQL", icon: "postgresql.svg" },
      { name: "MongoDB", icon: "mongodb-icon-2.svg" },
    ],
  },
  {
    id: "service-card-3",
    title: "UI/UX Design",
    img: 3,
    desc: "Research-led design systems and prototypes that turn complex flows into interfaces people understand instantly.",
    tech: [
      { name: "Figma", icon: "figma-icon.svg" },
      { name: "Adobe XD", icon: "adobe-xd-2.svg" },
      { name: "Photoshop", icon: "adobe-photoshop-2.svg" },
      { name: "Illustrator", icon: "adobe-illustrator-cc-3.svg" },
      { name: "Sketch", icon: "sketch-2.svg" },
    ],
  },
  {
    id: "service-card-4",
    title: "Web Applications",
    img: 4,
    desc: "End-to-end products from MVP to production — engineered for performance, reliability, and real business outcomes.",
    tech: [
      { name: "React", icon: "react-1.svg" },
      { name: "Next.js", icon: "next-js.svg" },
      { name: "PostgreSQL", icon: "postgresql.svg" },
      { name: "MongoDB", icon: "mongodb-icon-2.svg" },
    ],
  },
  {
    id: "service-card-5",
    title: "AI Solutions",
    img: 5,
    desc: "LLM integrations, RAG pipelines, and intelligent automation that put AI to work inside your product and your workflows.",
    tech: [
      { name: "OpenAI", icon: "openai.svg" },
      { name: "LangChain", icon: "langchain.svg" },
      { name: "Hugging Face", icon: "huggingface.svg" },
      { name: "Vercel AI SDK", icon: "vercel.svg" },
    ],
  },
];

/** Services header + stacked, pinned service cards (desktop only). */
export default function Services() {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = servicesRef.current;
    if (!root) return;

    let instances: ScrollTrigger[] = [];

    const initAnimations = () => {
      instances.forEach((i) => i.kill());
      instances = [];

      if (window.innerWidth <= 1000) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll(".service-card")
      );

      // Each card sits this far below the previous one, so the strip of the
      // previous card left peeking above it is exactly one `step`. That strip
      // has to clear the card's top padding + heading, otherwise the next card
      // slices through the title — so floor `step` at the measured height of
      // that block instead of trusting 14vh (which is ~112px on a short laptop
      // viewport, less than the ~120px the padding + 5rem heading needs).
      const step = Math.max(
        window.innerHeight * 0.14,
        ...cards.map((card) => {
          const innerEl = card.querySelector<HTMLElement>(".service-card-inner");
          const title = card.querySelector<HTMLElement>(".service-card-content h1");
          const padTop = innerEl
            ? parseFloat(getComputedStyle(innerEl).paddingTop)
            : 32;
          return (title?.offsetHeight ?? 80) + padTop + 16;
        })
      );

      // Every card pins — including the last. Skipping the last one leaves it
      // scrolling freely upward with the page, so it rides straight over the
      // previous card and swallows its heading (nothing stops it at 45%).
      cards.forEach((card, index) => {
        const inner = card.querySelector(".service-card-inner");
        if (!inner) return;

        const pin = ScrollTrigger.create({
          trigger: card,
          start: "top 45%",
          endTrigger: ".testimonials",
          end: "top 90%",
          pin: true,
          pinSpacing: false,
        });
        instances.push(pin);

        const tween = gsap.to(inner, {
          y: -(cards.length - index) * step,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 45%",
            endTrigger: ".testimonials",
            end: "top 90%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        if (tween.scrollTrigger) instances.push(tween.scrollTrigger);
      });
    };

    initAnimations();
    window.addEventListener("resize", initAnimations);

    return () => {
      window.removeEventListener("resize", initAnimations);
      instances.forEach((i) => i.kill());
    };
  }, []);

  return (
    <>
      <section className="services-header">
        <div className="services-header-content">
         
          <p>Your Vision. Our Expertise.</p>
          <div className="services-header-title">
            <h1>Full-stack development</h1>
            <h1>&amp; Design Solutions</h1>
          </div>
          <div className="services-header-arrow-icon">
            <h1>&#8595;</h1>
          </div>
        </div>
      </section>

      <div className="services" ref={servicesRef}>
        {SERVICES.map((s) => (
          <div className="service-card" id={s.id} key={s.id}>
            <div className="service-card-inner">
              <div className="service-card-content">
                <h1>{s.title}</h1>
                <p className="service-card-desc">{s.desc}</p>
                <div className="service-card-tech">
                  {s.tech.map((t) => (
                    <span className="service-card-tech-item" key={t.name}>
                      <img src={`/techstacksvg/${t.icon}`} alt={t.name} />
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="service-card-img">
                <img src={`/images/services/service-${s.img}.png`} alt={s.title} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
