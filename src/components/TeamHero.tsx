"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Floating cards: the two real directors sit front-and-center; the rest
// stay abstract brand-toned placeholders (no fake stock-photo "team").
// The two `tone: navy` cards are invisible spacers — they keep the fan's
// symmetry (bookend slots) but render nothing visible to users. They still
// exist in the DOM/HTML (aria-hidden), just never shown as a blank card.
const CARD_DATA = [
  { tone: "navy" as const },
 { image: "/ourTeam/deelip.png", name: "Dileep" },

 {image:"/ourTeam/anjli.jpg",name:"Anjali Jangid"},

  { image: "/maitriiinfotechmedia/team/utkarsh-goyal.png", name: "Utkarsh Goyal" },
  { image: "/maitriiinfotechmedia/team/kanishk-goyal.jpg", name: "Kanishk Goyal" },
  { image: "/ourTeam/vishvajeetshukla.in.png", name: "Vishvajeet Shukla" },
  { image: "/ourTeam/arvindkumawat.jpg", name: "Arvind Kumawat" },
  { image: "/ourTeam/kartik.jpg", name: "Kartik Sharma" },
  { tone: "navy" as const },
];
// One entry per CARD_DATA card — a symmetric 9-card fan.
const ROTATIONS = [-9, -6, -4, -2, 0, 2, 4, 6, 9];
const DEPTHS = [14, 11, 9, 7, 6, 8, 10, 12, 13];

const FAN_MOVES = [
  { x: -280, y: -40, rot: -28 },
  { x: -210, y: 10, rot: -21 },
  { x: -140, y: 60, rot: -14 },
  { x: -70, y: 100, rot: -7 },
  { x: 0, y: 120, rot: 0 },
  { x: 70, y: 100, rot: 7 },
  { x: 140, y: 60, rot: 14 },
  { x: 210, y: 10, rot: 21 },
  { x: 280, y: -40, rot: 28 },
];

/**
 * Team page hero — split-word/letter intro, floating placeholder cards
 * (mouse parallax + 3D hover lift), scroll-linked fan-out.
 */
export default function TeamHero() {
  const rootRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Mobile carousel — auto-advance one card at a time; pause while the user
  // is actively touching/dragging it, resume shortly after they let go.
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let paused = false;
    let resumeTimer = 0;
    let index = 0;
    const ADVANCE_MS = 2600;

    // Index-based, not offsetLeft-vs-scrollLeft math — `scroll-snap-type: x
    // mandatory` snaps any programmatic scrollTo() to the nearest card's own
    // snap point, which doesn't line up with its raw offsetLeft. Comparing
    // scrollLeft to offsetLeft directly kept re-targeting the card already
    // on screen (never advanced). Tracking "current card index" ourselves
    // and scrolling straight to cards[index].offsetLeft sidesteps that —
    // the browser's own snap-align:center then settles it precisely.
    const advance = () => {
      if (paused) return;
      const cards = Array.from(carousel.children) as HTMLElement[];
      if (cards.length === 0) return;

      index = (index + 1) % cards.length;
      carousel.scrollTo({ left: cards[index].offsetLeft, behavior: "smooth" });
    };

    const interval = window.setInterval(advance, ADVANCE_MS);

    const onInteractionStart = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
    };
    const onInteractionEnd = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        // by now momentum/snap has settled — resync `index` to wherever the
        // user actually left it, so autoplay continues from there instead
        // of jumping back to the last auto-advanced position.
        const cards = Array.from(carousel.children) as HTMLElement[];
        let nearest = 0;
        let nearestDist = Infinity;
        cards.forEach((c, i) => {
          const dist = Math.abs(c.offsetLeft - carousel.scrollLeft);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearest = i;
          }
        });
        index = nearest;
        paused = false;
      }, ADVANCE_MS);
    };

    carousel.addEventListener("touchstart", onInteractionStart, { passive: true });
    carousel.addEventListener("touchend", onInteractionEnd, { passive: true });
    carousel.addEventListener("pointerdown", onInteractionStart);
    carousel.addEventListener("pointerup", onInteractionEnd);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(resumeTimer);
      carousel.removeEventListener("touchstart", onInteractionStart);
      carousel.removeEventListener("touchend", onInteractionEnd);
      carousel.removeEventListener("pointerdown", onInteractionStart);
      carousel.removeEventListener("pointerup", onInteractionEnd);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("tm-hero--static");
      return;
    }

    const q = gsap.utils.selector(root);
    const words = q(".tm-small-team .word > span") as HTMLElement[];
    const letters = q(".tm-results .letter") as HTMLElement[];
    const cards = q(".tm-card") as HTMLElement[];
    const smallTeam = q(".tm-small-team")[0] as HTMLElement;
    const bigResults = q(".tm-results")[0] as HTMLElement;
    const resultsWrap = q(".tm-results-wrap")[0] as HTMLElement;

    const ctx = gsap.context(() => {
      gsap.set(words, { yPercent: 105 });
      gsap.set(letters, { y: 80, autoAlpha: 0 });
      cards.forEach((card, i) => {
        gsap.set(card, { y: -400, rotation: ROTATIONS[i] + 25, autoAlpha: 0, scale: 0.7 });
      });
      root.classList.add("tm-hero--ready");

      const intro = gsap.timeline({ delay: 0.4, defaults: { ease: "power3.out" } });
      intro
        .to(words, { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0)
        .to(letters, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.05, ease: "back.out(1.6)" }, 0.25)
        .to(
          cards,
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            rotation: (i: number) => ROTATIONS[i],
            duration: 1.1,
            stagger: { each: 0.08, from: "center" },
            ease: "back.out(1.4)",
          },
          0.5
        );

      intro.eventCallback("onComplete", () => {
        cards.forEach((card, i) => {
          gsap.to(card, {
            y: `+=${8 + (i % 3) * 5}`,
            rotation: ROTATIONS[i] + (i % 2 === 0 ? 1.5 : -1.5),
            duration: 3 + (i % 4) * 0.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });
      });

      /* mouse parallax on the whole floating-card cluster */
      let mx = 0, my = 0, tx = 0, ty = 0;
      const onMove = (e: PointerEvent) => {
        const r = root.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      const onLeave = () => {
        mx = 0;
        my = 0;
      };
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);

      let raf = 0;
      const parallax = () => {
        tx += (mx - tx) * 0.05;
        ty += (my - ty) * 0.05;
        cards.forEach((card, i) => {
          card.style.translate = `${tx * DEPTHS[i]}px ${ty * DEPTHS[i] * 0.5}px`;
        });
        raf = requestAnimationFrame(parallax);
      };
      if (window.matchMedia("(pointer: fine)").matches) raf = requestAnimationFrame(parallax);

      /* per-card 3D hover lift */
      const cardCleanups: (() => void)[] = [];
      if (window.matchMedia("(pointer: fine)").matches) {
        cards.forEach((card, i) => {
          const onCardMove = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(card, {
              rotateX: -py * 16,
              rotateY: px * 16,
              scale: 1.12,
              zIndex: 20,
              duration: 0.4,
              ease: "power2.out",
              transformPerspective: 700,
              overwrite: "auto",
            });
          };
          const onCardLeave = () => {
            gsap.to(card, {
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              duration: 0.8,
              ease: "elastic.out(1, 0.6)",
              overwrite: "auto",
            });
          };
          card.addEventListener("pointermove", onCardMove);
          card.addEventListener("pointerleave", onCardLeave);
          cardCleanups.push(() => {
            card.removeEventListener("pointermove", onCardMove);
            card.removeEventListener("pointerleave", onCardLeave);
          });
        });
      }

      /* scroll: cards fan out, big-results scales up, small-team rises out */
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(bigResults, { scale: 1 + 0.15 * p, opacity: 1 - 0.4 * p });
          gsap.set(smallTeam, { y: -60 * p, opacity: 1 - p * 1.5 });
          cards.forEach((card, i) => {
            const m = FAN_MOVES[i];
            gsap.set(card, { x: m.x * p, y: m.y * p, rotation: ROTATIONS[i] + m.rot * p });
          });
        },
      });

      /* letters rise on hover of the wrap */
      const onEnter = () => {
        gsap.to(letters, { y: -8, duration: 0.5, stagger: 0.03, ease: "back.out(1.6)" });
      };
      const onWrapLeave = () => {
        gsap.to(letters, { y: 0, duration: 0.6, stagger: 0.03, ease: "elastic.out(1, 0.6)" });
      };
      resultsWrap?.addEventListener("mouseenter", onEnter);
      resultsWrap?.addEventListener("mouseleave", onWrapLeave);

      return () => {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        resultsWrap?.removeEventListener("mouseenter", onEnter);
        resultsWrap?.removeEventListener("mouseleave", onWrapLeave);
        cardCleanups.forEach((fn) => fn());
        cancelAnimationFrame(raf);
        st.kill();
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="tm-hero" ref={rootRef}>
      <h1 className="tm-small-team">
        <span className="word">
          <span>Our</span>
        </span>
        &nbsp;
        <span className="word">
          <span>team,</span>
        </span>
      </h1>

      <div className="tm-results-wrap">
        <div className="tm-results">
          {"big results".split("").map((ch, i) => (
            <span className="letter" key={i}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>

        <div className="tm-cards-row">
          {CARD_DATA.map((card, i) =>
            "image" in card ? (
              <div className="tm-card tm-card--photo" key={i}>
                <img src={card.image} alt={card.name} className="tm-card-img" />
                {card.name && <span className="tm-card-name mn">{card.name}</span>}
              </div>
            ) : (
              // transparent spacer — holds the fan slot but paints nothing
              // (no bg/shadow), so GSAP's autoAlpha can't reveal a blank card.
              <div className="tm-card tm-card--spacer" key={i} aria-hidden />
            )
          )}
        </div>
      </div>

      {/* Mobile-only — desktop's floating-card cluster is GSAP/pointer-driven
          and hidden below 1000px; swap in a plain swipeable strip instead of
          leaving mobile with no cards at all. */}
      <div className="tm-mobile-carousel" ref={carouselRef} data-lenis-prevent>
        {CARD_DATA.map((card, i) =>
          "image" in card ? (
            <div className="tm-mcard tm-mcard--photo" key={i}>
              <img src={card.image} alt={card.name} className="tm-card-img" />
              {card.name && <span className="tm-card-name mn">{card.name}</span>}
            </div>
          ) : null
        )}
      </div>
    </section>
  );
}
