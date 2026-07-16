"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import FundflickLogo from "@/app/product/fundflick/FundflickLogo";

const IMG1 = "/stickycols/fundflick-card.png";
const IMG2 = "/stickycols/cap2-square.jpg";
const IMG3 = "/stickycols/clinic-card.png";

const SLIDE_TEXT = [
  {
    heading: "FUNDFLICK — smart fund management for modern businesses",
    desc: "Smart fund allocation, real-time analytics, and secure transactions—everything a business needs to manage its finances.",
  },
  {
    heading: "Enjoy the view through—the wide panoramic glass window",
    desc: "Get closer to the desert nature than ever before and admire this unique, breathtaking landscape.",
  },
  {
    heading: "Enjoy the view through—the wide panoramic glass window",
    desc: "Get closer to the desert nature than ever before and admire this unique, breathtaking landscape.",
  },
];
const MOBILE_SLIDES = [IMG1, IMG2, IMG3];

/** Pinned sticky-columns project showcase (ported from the capsule reference). */
export default function StickyCols() {
  const [reveal, setReveal] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1001px)", () => {
      // Split the col-3 text into lines, each auto-wrapped in an overflow-clip mask.
      const splits: SplitText[] = [];
      const wrapper1Lines: Element[] = [];
      const wrapper2Lines: Element[] = [];
      const textElements = root.querySelectorAll<HTMLElement>(".col-3 h1, .col-3 p");
      textElements.forEach((element) => {
        const split = new SplitText(element, {
          type: "lines",
          mask: "lines",
          linesClass: "line",
        });
        splits.push(split);
        const target = element.closest(".col-content-wrapper-2")
          ? wrapper2Lines
          : wrapper1Lines;
        target.push(...split.lines);
      });

      ScrollTrigger.refresh();

      gsap.set(wrapper1Lines, { yPercent: 0 });
      gsap.set(wrapper2Lines, { yPercent: -125 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".sticky-cols",
          start: "top 20%",
          // was +=90% — too short for two full crossfade phases, so a normal
          // scroll pause landed mid-transition looking "stuck" (see the
          // col-img-2 clip-path reveal note below). Doubled so each phase
          // gets more scroll distance to resolve into a clean frame.
          end: "+=180%",
          pin: true,
          scrub: 1,
        },
      });

      tl.add(() => setReveal(false));
      // Phase 1: reveal col-2, hide col-1
      tl.to(".col-1", { opacity: 0, scale: 0.8, duration: 0.8 })
        .to(".col-2", { x: "0%", duration: 0.8 }, "<")
        .to(".col-3", { y: "0%", duration: 0.8 }, "<")
        .to(".col-img-1 img", { scale: 1, duration: 0.8 }, "<")
        .to(
          ".col-img-2",
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 0.8,
          },
          "<"
        )
        .to(".col-img-2 img", { scale: 1.6, duration: 0.8 }, "<");

      tl.add(() => setReveal(false));
      tl.add(() => setReveal(true));
      // Phase 2: switch col-2 -> col-3 content
      tl.to(".col-2", { opacity: 0, scale: 0.8, duration: 0.8 }).to(
        wrapper1Lines,
        { yPercent: -125, duration: 0.8 },
        "<"
      );
      tl.to(".col-3", { x: "0%", duration: 0.8 }, "-=0.8")
        .to(".col-4", { y: "0%", duration: 0.8 }, "<")
        .to(wrapper2Lines, { yPercent: 0, delay: 0.4, duration: 0.8 }, "<");

      // matchMedia cleanup — runs when the breakpoint no longer matches
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        splits.forEach((s) => s.revert());
      };
    });

    // mobile-only: testimonial-style panel with a GSAP auto-advancing
    // carousel — section scrolls normally, no pin lock. Reduced motion
    // falls back to a native scroll-snap track instead.
    mm.add("(max-width: 1000px)", () => {
      const panel = root.querySelector<HTMLElement>(".scm-panel");
      const track = root.querySelector<HTMLElement>(".scm-track");
      const slides = Array.from(root.querySelectorAll<HTMLElement>(".scm-slide"));
      if (!panel || !track || slides.length < 2) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        root.classList.add("scm--static");
        return;
      }

      const realCount = MOBILE_SLIDES.length;
      let autoplay: gsap.core.Timeline | null = null;

      const ctx = gsap.context(() => {
        // entrance reveal — plays immediately on mount, no ScrollTrigger
        gsap.set(panel, { y: 60, autoAlpha: 0 });
        root.classList.add("scm--ready");
        gsap.to(panel, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" });

        // auto-advancing carousel — the last slide is a clone of the
        // first, so the repeat jumps back to x:0 invisibly. Runs continuously,
        // not gated by scroll visibility.
        autoplay = gsap.timeline({ repeat: -1 });
        for (let i = 1; i < slides.length; i++) {
          autoplay
            .to(track, {
              x: () => -(slides[i].offsetLeft - slides[0].offsetLeft),
              delay: 2.6,
              duration: 0.9,
              ease: "power3.inOut",
            })
            // Flip the dots/counter at the tween's midpoint — that's the frame
            // the incoming slide crosses the viewport centre. onStart fired
            // ~0.4s too early (power3.inOut barely moves the track during its
            // "in" ramp), so the counter read "01" while slide 3 was still
            // fully on screen — most obvious at the wrap back to the clone.
            .call(() => setActiveSlide(i % realCount), undefined, "-=0.45");
        }
        autoplay.set(track, { x: 0 });
      }, root);

      // slide offsets are function-based; re-evaluate after orientation change
      const onResize = () => autoplay?.invalidate();
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        ctx.revert();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);


  return (
    <section
      className="sticky-cols w-screen lg:h-dvh lg:overflow-hidden bg-maitrii-navy lg:mb-20"
      ref={rootRef}
    >
      <div className="sticky-cols-wrapper relative w-full lg:h-screen">
        <div className="col col-1">
          <div className="col-content">
            <div className="col-content-wrapper">
              <div>
                <FundflickLogo className="mb-5 h-8 w-auto text-maitrii-navy" />
                <h1 className="font-rader text-2xl font-bold leading-none">
                  smart fund
                  <br />
                  management for
                  <br />
                  modern businesses
                </h1>
              </div>
              <div className="col-content-para flex items-center gap-4 justify-between">
                <div className="flex items-center gap-0 justify-center">
                  <h3 className="font-mono border px-3 py-1 rounded-full text-maitrii-red">1</h3>
                  <h3 className="font-mono border px-3 py-1 rounded-full text-maitrii-navy/30">3</h3>
                </div>
                <p className={`font-narrow text-[12px] font-medium ${!reveal ? "mr-6" : "mr-0"}`}>
                  Smart fund allocation, real-time analytics, and secure
                  <br />
                  transactions—everything a business needs to manage its finances.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col col-2">
          <div className="col-img col-img-1">
            <div className="col-img-wrapper">
              <img src={IMG1} alt="project" />
            </div>
          </div>
          <div className="col col-img-2 p-2">
            <div className="col-img-wrapper">
              <img src={IMG2} alt="project" />
            </div>
          </div>
        </div>

        <div className="col col-3">
          <div className="col-content-wrapper">
            <h1 className="font-rader text-2xl font-bold leading-none">
              Enjoy the view
              <br />
              through—the wide
              <br />
              panoramic glass
              <br />
              window
            </h1>
            <div
              className={`col-content-para flex items-center gap-4 justify-between ${
                reveal ? "ml-0" : "ml-6"
              }`}
            >
              <div className="flex items-center gap-0 justify-center">
                <h3 className="font-mono border px-3 py-1 rounded-full text-maitrii-red">
                  {reveal ? "3" : "2"}
                </h3>
                <h3 className="font-mono border px-3 py-1 rounded-full text-white/30">3</h3>
              </div>
              <p className="font-narrow text-[12px] font-medium">
                Get closer to the desert nature than ever before
                <br />
                and admire this unique, breathtaking landscape.
              </p>
            </div>
          </div>
          <div className="col-content-wrapper-2">
            <h1 className="font-rader text-2xl font-bold leading-none">
              Enjoy the view
              <br />
              through—the wide
              <br />
              panoramic glass
              <br />
              window
            </h1>
            <div className="col-content-para flex items-center gap-4 justify-between">
              <div className="flex items-center gap-0 justify-center"></div>
              <p className={`font-narrow text-[12px] font-medium ${!reveal ? "mr-0" : "mr-6"}`}>
                Get closer to the desert nature than ever before
                <br />
                and admire this unique, breathtaking landscape.
              </p>
            </div>
          </div>
        </div>

        <div className="col col-4">
          <div className="col-img col-img-1">
            <div className="col-img-wrapper">
              <img src={IMG3} alt="Clinic Management System" />
            </div>
          </div>
        </div>
      </div>

      {/* mobile-only auto-carousel (scrolls normally) — independent from the desktop pin above */}
      <div className="sticky-cols-mobile">
        <div className="scm-panel">
          <div className="scm-top">
            <p className="mn scm-eyebrow">( Projects )</p>
            <p className="mn scm-counter">0{activeSlide + 1}</p>
          </div>
          <div className="scm-viewport" data-lenis-prevent>
            <div className="scm-track">
              {[...MOBILE_SLIDES, MOBILE_SLIDES[0]].map((img, i) => {
                const isClone = i >= MOBILE_SLIDES.length;
                const idx = i % MOBILE_SLIDES.length;
                return (
                  <div
                    className={`scm-slide${isClone ? " scm-slide--clone" : ""}`}
                    key={i}
                    aria-hidden={isClone || undefined}
                  >
                    <div className="scm-card">
                      <div className={`scm-media${idx === 2 ? " scm-media--clinic" : ""}`}>
                        <img src={img} alt="project" />
                      </div>
                      <div className="scm-body">
                        <span className="scm-badge-num">0{idx + 1}</span>
                        <h3 className="scm-heading">{SLIDE_TEXT[idx].heading}</h3>
                        <p className="scm-desc">{SLIDE_TEXT[idx].desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="scm-dots" aria-hidden>
            {MOBILE_SLIDES.map((_, i) => (
              <span
                key={i}
                className={`scm-dot${i === activeSlide ? " scm-dot--active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
