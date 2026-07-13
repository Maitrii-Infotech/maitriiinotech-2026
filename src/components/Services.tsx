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
  },
  {
    id: "service-card-2",
    title: "Backend Development",
    img: 2,
    desc: "Secure APIs, clean data models, and infrastructure that stays fast under load and scales with your product.",
  },
  {
    id: "service-card-3",
    title: "UI/UX Design",
    img: 3,
    desc: "Research-led design systems and prototypes that turn complex flows into interfaces people understand instantly.",
  },
  {
    id: "service-card-4",
    title: "Web Applications",
    img: 4,
    desc: "End-to-end products from MVP to production — engineered for performance, reliability, and real business outcomes.",
  },
  {
    id: "service-card-5",
    title: "AI Solutions",
    img: 5,
    desc: "LLM integrations, RAG pipelines, and intelligent automation that put AI to work inside your product and your workflows.",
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

      cards.forEach((card, index) => {
        const isLast = index === cards.length - 1;
        if (isLast) return;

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
          y: `-${(cards.length - index) * 14}vh`,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 45%",
            endTrigger: ".testimonials",
            end: "top 90%",
            scrub: true,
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
