"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECT_IMAGES } from "@/data/media";

/** Hero title + the scroll-driven rising/scaling image that cycles work items. */
export default function Hero() {
  const holderRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const holder = holderRef.current;
    const wrap = imgWrapRef.current;
    const img = imgRef.current;
    if (!holder || !wrap || !img) return;

    let index = 0;
    const total = PROJECT_IMAGES.length;
    const cycle = window.setInterval(() => {
      index = (index + 1) % total;
      img.src = PROJECT_IMAGES[index];
    }, 250);

    const st = ScrollTrigger.create({
      trigger: holder,
      start: "top bottom",
      end: "top top",
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set(wrap, {
          y: `${-110 + 110 * p}%`,
          scale: 0.25 + 0.75 * p,
          rotation: -15 + 15 * p,
        });
      },
    });

    return () => {
      window.clearInterval(cycle);
      st.kill();
    };
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-header-wrapper">
          <div className="hero-header hero-header-1">
            <h1 className="text-maitrii-red">Maitrii</h1>
          </div>
          <div className="hero-header hero-header-2">
            <h1 className="text-maitrii-navy">Infotech</h1>
          </div>
        </div>
        <div className="hero-footer">
          <div className="hero-footer-symbols">
            <img src="/images/global/symbols.png" alt="" />
          </div>
          <div className="hero-footer-scroll-down">
            <p className="mn">
              <a href="#work">Scroll // Down</a>
            </p>
          </div>
          <div className="hero-footer-tags">
            <p className="mn">Showcase Mode: ON</p>
          </div>
        </div>
      </section>

      <section className="hero-img-holder" ref={holderRef}>
        <div className="hero-img" ref={imgWrapRef}>
          <img ref={imgRef} src={PROJECT_IMAGES[0]} alt="" />
        </div>
      </section>
    </>
  );
}
