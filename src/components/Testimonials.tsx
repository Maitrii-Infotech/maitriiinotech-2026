"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const TESTIMONIALS = [
  {
    quote:
      "Maitrii really listens. They addressed our concerns quickly and provided constant support throughout the project. The result is a seamless system that has made our daily operations much easier.",
    name: "Dhruv Ajmera",
    role: "Chief Operation — Banglow 108",
  },
  {
    quote:
      "The team built an incredible app that identifies plant diseases and analyzes nutrition levels instantly. Their innovative approach and on-time delivery were key to our growth.",
    name: "Naresh Gupta",
    role: "Founder — Hydro Farms Technology",
    image: "/client/nareshgupta.webp",
  },
  {
    quote:
      "Working with Maitrii has been a great experience. They understood our vision from the start and delivered creative solutions that went well beyond what we expected.",
    name: "Garvit Kabra",
    role: "Founder — ANJ Enterprises",
    image: "/client/Garvitsir.webp",
  },
  {
    quote:
      "They moved our clinic operations online flawlessly. Thanks to their tech expertise, appointment scheduling and patient records are now handled with zero stress.",
    name: "Dr. Gunjan Mittal",
    role: "Founder — Mittal Clinic",
  },
];

/**
 * Pinned full-screen testimonial switcher — one giant quote at a time,
 * scroll-scrubbed line masks, red progress bar + counter.
 */
export default function Testimonials() {
  const rootRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slides = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll(".tst-slide")
    );

    if (reduce || slides.length === 0) {
      // Static fallback: show only the first quote, no pin.
      slides.forEach((s, i) => {
        if (i > 0) s.style.display = "none";
      });
      return;
    }

    let cancelled = false;
    let mm: gsap.MatchMedia | null = null;

    // Split every quote into lines, each auto-wrapped in an overflow-clip mask.
    const buildSplits = () => {
      const splits: SplitText[] = [];
      const slideLines: Element[][] = [];
      slides.forEach((slide) => {
        const quote = slide.querySelector<HTMLElement>(".tst-quote");
        if (!quote) {
          slideLines.push([]);
          return;
        }
        const split = new SplitText(quote, {
          type: "lines",
          mask: "lines",
          linesClass: "line",
        });
        splits.push(split);
        slideLines.push(split.lines);
      });
      return { splits, slideLines };
    };

    // Wait for the rader font so SplitText measures real line breaks, not
    // fallback-font ones — otherwise the font swap reflows lines after the
    // yPercent-based hide is already set, leaving stale/misaligned masks
    // (very visible with long real quotes wrapping into many lines).
    document.fonts.ready.then(() => {
      if (cancelled) return;
      mm = gsap.matchMedia();

      // desktop: pinned, scroll-scrubbed switcher
      mm.add("(min-width: 1001px)", () => {
        const { splits, slideLines } = buildSplits();
        const ctx = gsap.context(() => {
          ScrollTrigger.refresh();

          // Initial states — slide 0 visible, rest waiting below the mask.
          slides.forEach((slide, i) => {
            gsap.set(slideLines[i], { yPercent: i === 0 ? 0 : 115 });
            gsap.set(slide.querySelector(".tst-meta"), {
              opacity: i === 0 ? 1 : 0,
              y: i === 0 ? 0 : 24,
            });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=250%",
              pin: true,
              scrub: 1,
              onUpdate: (self) => {
                // Counter follows scrub in both directions.
                const idx = Math.min(
                  slides.length - 1,
                  Math.floor(self.progress * slides.length)
                );
                if (counterRef.current)
                  counterRef.current.textContent = `0${idx + 1}`;
              },
            },
          });

          // Hold, then swap each quote for the next.
          tl.to({}, { duration: 0.35 });
          for (let i = 0; i < slides.length - 1; i++) {
            const current = slides[i];
            const next = slides[i + 1];
            tl.to(slideLines[i], {
              yPercent: -115,
              duration: 0.6,
              stagger: 0.06,
              ease: "power3.in",
            })
              .to(
                current.querySelector(".tst-meta"),
                { opacity: 0, y: -24, duration: 0.4, ease: "power2.in" },
                "<"
              )
              .to(
                slideLines[i + 1],
                {
                  yPercent: 0,
                  duration: 0.7,
                  stagger: 0.08,
                  ease: "power4.out",
                },
                "-=0.15"
              )
              .to(
                next.querySelector(".tst-meta"),
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
                "-=0.4"
              );
            tl.to({}, { duration: 0.35 });
          }

          // Red progress bar fills across the whole pin.
          gsap.to(".tst-progress-fill", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=250%",
              scrub: 1,
            },
          });

          // Giant quote mark drifts slowly for depth.
          gsap.to(".tst-mark", {
            yPercent: -25,
            rotation: 6,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "+=250%",
              scrub: 1.5,
            },
          });
        }, root);

        return () => {
          ctx.revert();
          splits.forEach((s) => s.revert());
        };
      });

      // mobile: no pin — quotes auto-advance on a time-based loop while
      // the section is on screen; the page keeps scrolling freely
      mm.add("(max-width: 1000px)", () => {
        const { splits, slideLines } = buildSplits();
        const HOLD = 3;

        const ctx = gsap.context(() => {
          ScrollTrigger.refresh();

          slides.forEach((slide, i) => {
            gsap.set(slideLines[i], { yPercent: i === 0 ? 0 : 115 });
            gsap.set(slide.querySelector(".tst-meta"), {
              opacity: i === 0 ? 1 : 0,
              y: i === 0 ? 0 : 24,
            });
          });
          gsap.set(".tst-progress-fill", { scaleX: 0 });

          const tl = gsap.timeline({ repeat: -1, paused: true });
          slides.forEach((slide, i) => {
            const nextIdx = (i + 1) % slides.length;
            const next = slides[nextIdx];
            tl.call(() => {
              if (counterRef.current)
                counterRef.current.textContent = `0${i + 1}`;
            });
            // hold on the current quote while the progress bar steps forward
            tl.to(".tst-progress-fill", {
              scaleX: (i + 1) / slides.length,
              duration: HOLD,
              ease: "none",
            });
            // swap current -> next (same masked-line motion as desktop)
            tl.to(slideLines[i], {
              yPercent: -115,
              duration: 0.6,
              stagger: 0.06,
              ease: "power3.in",
            })
              .to(
                slide.querySelector(".tst-meta"),
                { opacity: 0, y: -24, duration: 0.4, ease: "power2.in" },
                "<"
              )
              // park the hidden quote back below the mask for the next loop
              .set(slideLines[i], { yPercent: 115 })
              .set(slide.querySelector(".tst-meta"), { y: 24 }, "<")
              .to(
                slideLines[nextIdx],
                { yPercent: 0, duration: 0.7, stagger: 0.08, ease: "power4.out" },
                "-=0.15"
              )
              .to(
                next.querySelector(".tst-meta"),
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
                "-=0.4"
              );
          });
          tl.set(".tst-progress-fill", { scaleX: 0 });

          // run only while the section is on screen
          ScrollTrigger.create({
            trigger: root,
            start: "top 75%",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
          });

          // Giant quote mark drifts on normal scroll (no pin).
          gsap.to(".tst-mark", {
            yPercent: -25,
            rotation: 6,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          });
        }, root);

        return () => {
          ctx.revert();
          splits.forEach((s) => s.revert());
        };
      });
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section className="testimonials" ref={rootRef}>
      <div className="testimonials-panel">
        <span className="tst-mark" aria-hidden>
          &ldquo;
        </span>

        <div className="tst-top">
          <p className="mn tst-eyebrow">( Testimonials )</p>
          <p className="mn tst-counter">
            <span ref={counterRef}>01</span>
            <span className="tst-counter-total"> / 0{TESTIMONIALS.length}</span>
          </p>
        </div>

        <div className="tst-quotes">
          {TESTIMONIALS.map((t) => (
            <figure className="tst-slide" key={t.name}>
              <blockquote className="tst-quote">{t.quote}</blockquote>
              <figcaption className="tst-meta">
                <span className="tst-avatar" aria-hidden="true">
                  {t.image ? (
                    <img src={t.image} alt="" className="tst-avatar-img" />
                  ) : (
                    t.name.charAt(0)
                  )}
                </span>
                <span className="tst-meta-text">
                  <span className="tst-name">{t.name}</span>
                  <span className="mn tst-role">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="tst-footer">
          <p className="mn">What clients say</p>
          <div className="tst-progress">
            <div className="tst-progress-fill" />
          </div>
          <p className="mn">Scroll</p>
        </div>
      </div>
    </section>
  );
}
