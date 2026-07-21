"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const IMG1 = "/stickycols/new-fundflick-card-iamge.svg";
const IMG2 = "/stickycols/fleet-mangement.svg";
const IMG3 = "/stickycols/clinic-card.svg";

const SLIDE_TEXT = [
  {
    heading: "FUNDFLICK — smart fund management for modern businesses",
    desc: "Smart fund allocation, real-time analytics, and secure transactions—everything a business needs to manage its finances.",
    href: "/product/fundflick",
  },
  {
    heading: "FLEET & LOGISTICS — real-time tracking for every vehicle",
    desc: "Live GPS tracking, route optimization, and maintenance alerts—keep every vehicle moving and on schedule.",
    href: "/product/fleet-logistics",
  },
  {
    heading: "CLINIC MANAGEMENT — smart care for growing practices",
    desc: "Patient records, appointment scheduling, and doctor workflows—everything a clinic needs to focus on care.",
    href: "/product/clinic",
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

      // Badge + "View Project" aren't text, so they can't ride the
      // SplitText line-mask like h1/p — .col-content-wrapper-2 sits
      // absolutely on top of .col-content-wrapper the whole time, so
      // without their own show/hide these two non-text groups stayed
      // permanently double-visible. autoAlpha (opacity + visibility) hides
      // one and keeps it un-clickable while the other is showing.
      const stxOut = root.querySelectorAll<HTMLElement>(".col-3 .stx-out");
      const stxIn = root.querySelectorAll<HTMLElement>(".col-3 .stx-in");

      gsap.set(wrapper1Lines, { yPercent: 0 });
      gsap.set(wrapper2Lines, { yPercent: -125 });
      gsap.set(stxOut, { autoAlpha: 1 });
      gsap.set(stxIn, { autoAlpha: 0 });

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
        );

      tl.add(() => setReveal(false));
      tl.add(() => setReveal(true));
      // Phase 2: switch col-2 -> col-3 content
      tl.to(".col-2", { opacity: 0, scale: 0.8, duration: 0.8 })
        .to(wrapper1Lines, { yPercent: -125, duration: 0.8 }, "<")
        .to(stxOut, { autoAlpha: 0, duration: 0.5 }, "<");
      tl.to(".col-3", { x: "0%", duration: 0.8 }, "-=0.8")
        .to(".col-4", { y: "0%", duration: 0.8 }, "<")
        .to(wrapper2Lines, { yPercent: 0, delay: 0.4, duration: 0.8 }, "<")
        .to(stxIn, { autoAlpha: 1, delay: 0.4, duration: 0.5 }, "<");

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
      // Recursive delayedCall loop (not timeline + repeat). A `repeat: -1`
      // timeline that ends with `set(x:0)` after the clone slide would
      // restart and almost skip the hold on slide 1 — first card flashed
      // ~0.1s then jumped straight to card 2.
      let currentIndex = 0;
      let holdTween: gsap.core.Tween | null = null;
      let moveTween: gsap.core.Tween | null = null;
      let midTween: gsap.core.Tween | null = null;

      const xFor = (i: number) => -(slides[i].offsetLeft - slides[0].offsetLeft);

      const advance = () => {
        const next = currentIndex + 1;
        const isClone = next === realCount;

        midTween?.kill();
        // Flip dots/counter at the tween midpoint (incoming slide crosses centre)
        midTween = gsap.delayedCall(0.45, () => {
          setActiveSlide(next % realCount);
        });

        moveTween?.kill();
        moveTween = gsap.to(track, {
          x: () => xFor(next),
          duration: 0.9,
          ease: "power3.inOut",
          onComplete: () => {
            if (isClone) {
              // Landed on clone of slide 1 — snap to real slide 1 invisibly
              gsap.set(track, { x: 0 });
              currentIndex = 0;
            } else {
              currentIndex = next;
            }
            setActiveSlide(currentIndex);
            scheduleHold();
          },
        });
      };

      const scheduleHold = () => {
        holdTween?.kill();
        holdTween = gsap.delayedCall(2.6, advance);
      };

      const ctx = gsap.context(() => {
        // entrance reveal — plays immediately on mount, no ScrollTrigger
        gsap.set(panel, { y: 60, autoAlpha: 0 });
        root.classList.add("scm--ready");
        gsap.to(panel, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" });

        // start hold on slide 1, then auto-advance continuously
        gsap.set(track, { x: 0 });
        setActiveSlide(0);
        scheduleHold();
      }, root);

      // slide offsets are function-based; re-evaluate after orientation change
      const onResize = () => {
        gsap.set(track, { x: xFor(currentIndex === 0 ? 0 : currentIndex) });
        moveTween?.invalidate();
      };
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        holdTween?.kill();
        moveTween?.kill();
        midTween?.kill();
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
                <div className="flex items-center gap-0 justify-center mb-4">
                  <h3 className="font-mono border px-3 py-1 rounded-full text-maitrii-red">1</h3>
                  <h3 className="font-mono border px-3 py-1 rounded-full text-white/30">3</h3>
                </div>
                <h1 className="font-rader text-2xl font-bold leading-none">
                  smart fund
                  <br />
                  management for
                  <br />
                  modern businesses
                </h1>
              </div>
              <div className="col-content-para flex flex-col gap-3">
                <p className={`font-narrow text-[12px] font-medium ${!reveal ? "mr-6" : "mr-0"}`}>
                  Smart fund allocation, real-time analytics, and secure
                  <br />
                  transactions—everything a business needs to manage its finances.
                </p>
                <Link href="/product/fundflick" className="col-view-btn">
                  View Project <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="col col-2">
          <div className="col-img col-img-1">
            <div className="col-img-wrapper">
              <img src={IMG1} alt="Fundflick" />
            </div>
          </div>
          <div className="col col-img-2 p-2">
            <div className="col-img-wrapper">
              <img src={IMG2} alt="Fleet & Logistics" />
            </div>
          </div>
        </div>

        <div className="col col-3">
          <div className="col-content-wrapper">
            <div>
              <div
                className={`stx-out flex items-center gap-0 justify-center mb-4 ${
                  reveal ? "ml-0" : "ml-6"
                }`}
              >
                <h3 className="font-mono border px-3 py-1 rounded-full text-maitrii-red">
                  {reveal ? "3" : "2"}
                </h3>
                <h3 className="font-mono border px-3 py-1 rounded-full text-white/30">3</h3>
              </div>
              <h1 className="font-rader text-2xl font-bold leading-none">
                Real-time fleet
                <br />
                intelligence for
                <br />
                every vehicle,
                <br />
                every mile
              </h1>
            </div>
            <div className="col-content-para flex flex-col gap-3">
              <p className="font-narrow text-[12px] font-medium">
                Live GPS tracking, route optimization, and maintenance
                <br />
                alerts—keep every vehicle moving and on schedule.
              </p>
              <Link href="/product/fleet-logistics" className="col-view-btn stx-out">
                View Project <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <div className="col-content-wrapper-2">
            <div>
              <div className="stx-in flex items-center gap-0 justify-center mb-4">
                <h3 className="font-mono border px-3 py-1 rounded-full text-maitrii-red">3</h3>
                <h3 className="font-mono border px-3 py-1 rounded-full text-white/30">3</h3>
              </div>
              <h1 className="font-rader text-2xl font-bold leading-none">
                Smart care,
                <br />
                zero paperwork,
                <br />
                for growing
                <br />
                clinics
              </h1>
            </div>
            <div className="col-content-para flex flex-col gap-3">
              <p className={`font-narrow text-[12px] font-medium ${!reveal ? "mr-0" : "mr-6"}`}>
                Patient records, appointment scheduling, and doctor
                <br />
                workflows—everything a clinic needs to focus on care.
              </p>
              <Link href="/product/clinic" className="col-view-btn stx-in">
                View Project <span aria-hidden>→</span>
              </Link>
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
                      <div
                        className={`scm-media${idx === 0 ? " scm-media--fundflick" : idx === 2 ? " scm-media--clinic" : ""}`}
                      >
                        <img src={img} alt="project" />
                      </div>
                      <div className="scm-body">
                        <span className="scm-badge-num">0{idx + 1}</span>
                        <h3 className="scm-heading">{SLIDE_TEXT[idx].heading}</h3>
                        <p className="scm-desc">{SLIDE_TEXT[idx].desc}</p>
                        <Link href={SLIDE_TEXT[idx].href} className="col-view-btn">
                          View Project <span aria-hidden>→</span>
                        </Link>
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
