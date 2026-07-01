"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PROJECTS = [
  { title: "Triad Portfolio", img: 1 },
  { title: "Pinnacle Urja", img: 2 },
  { title: "Ocean Education", img: 4 },
  { title: "Sign2Text", img: 5 },
];

const POS_SMALL = [
  { y: 100, x: 1000 },
  { y: 1500, x: 100 },
  { y: 1250, x: 1950 },
  { y: 1500, x: 850 },
  { y: 200, x: 2100 },
  { y: 250, x: 600 },
  { y: 1100, x: 1650 },
  { y: 1000, x: 800 },
  { y: 900, x: 2200 },
  { y: 150, x: 1600 },
];

const POS_LARGE = [
  { y: 800, x: 5000 },
  { y: 2000, x: 3000 },
  { y: 240, x: 4450 },
  { y: 1200, x: 3450 },
  { y: 500, x: 2200 },
  { y: 750, x: 1100 },
  { y: 1850, x: 3350 },
  { y: 2200, x: 1300 },
  { y: 3000, x: 1950 },
  { y: 500, x: 4500 },
];

/** Pinned section: titles scroll horizontally while 10 cards fly in from 3D depth. */
export default function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const titlesRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const titles = titlesRef.current;
    const imagesContainer = imagesRef.current;
    const indicatorContainer = indicatorRef.current;
    if (!section || !titles || !imagesContainer || !indicatorContainer) return;

    let st: ScrollTrigger | null = null;

    const initAnimations = () => {
      if (st) {
        st.kill();
        st = null;
      }

      // Disabled on small screens (CSS stacks the titles instead).
      if (window.innerWidth <= 1000) {
        indicatorContainer.innerHTML = "";
        return;
      }

      // Build the indicator (5 numbered sections × 10 dots).
      indicatorContainer.innerHTML = "";
      for (let s = 1; s <= 5; s++) {
        const label = document.createElement("p");
        label.className = "mn";
        label.textContent = `0${s}`;
        indicatorContainer.appendChild(label);
        for (let i = 0; i < 10; i++) {
          const dot = document.createElement("div");
          dot.className = "indicator";
          indicatorContainer.appendChild(dot);
        }
      }

      const pos = window.innerWidth >= 1600 ? POS_LARGE : POS_SMALL;
      const moveDistance = window.innerWidth * 4;

      const cards = gsap.utils.toArray<HTMLElement>(
        imagesContainer.querySelectorAll(".featured-img-card")
      );
      cards.forEach((card, i) => {
        gsap.set(card, { x: pos[i].x, y: pos[i].y, z: -1500, scale: 0 });
      });

      const indicators = indicatorContainer.querySelectorAll(".indicator");
      const progressPerIndicator = 1 / indicators.length;

      st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: `+=${window.innerHeight * 5}px`,
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(titles, { x: -moveDistance * self.progress });

          cards.forEach((card, index) => {
            const staggerOffset = index * 0.075;
            const scaled = (self.progress - staggerOffset) * 2;
            const p = Math.max(0, Math.min(1, scaled));
            const newZ = -1500 + 3000 * p;
            const scale = Math.max(0, Math.min(1, p * 10));
            gsap.set(card, { z: newZ, scale });
          });

          indicators.forEach((dot, index) => {
            const start = index * progressPerIndicator;
            gsap.to(dot, {
              opacity: self.progress > start ? 1 : 0.2,
              duration: 0.3,
            });
          });
        },
      });
    };

    initAnimations();
    window.addEventListener("resize", initAnimations);

    return () => {
      window.removeEventListener("resize", initAnimations);
      if (st) st.kill();
      indicatorContainer.innerHTML = "";
    };
  }, []);

  return (
    <section className="featured-work" ref={sectionRef} id="work">
      <div className="featured-images" ref={imagesRef}>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className={`featured-img-card featured-img-card-${i + 1}`}>
            <img src={`/images/work-items/work-item-${i + 1}.jpg`} alt="" />
          </div>
        ))}
      </div>

      <div className="featured-titles" ref={titlesRef}>
        <div className="featured-title-wrapper">
          <h1 className="featured-title">Featured Projects</h1>
        </div>
        {PROJECTS.map((p) => (
          <div className="featured-title-wrapper" key={p.title}>
            <div className="featured-title-img">
              <img src={`/images/work-items/work-item-${p.img}.jpg`} alt="" />
            </div>
            <h1 className="featured-title">{p.title}</h1>
          </div>
        ))}
      </div>

      <div className="featured-work-indicator" ref={indicatorRef}></div>

      <div className="featured-work-footer">
        <p className="mn">Project Portfolio [ 10 ]</p>
        <p className="mn">///////////////////</p>
        <p className="mn">
          <a href="#">View All Projects</a>
        </p>
      </div>
    </section>
  );
}
