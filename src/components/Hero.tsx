"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { PROJECT_IMAGES } from "@/data/media";

// Captions parallel to PROJECT_IMAGES in src/data/media.ts.
const CAPTIONS = [
  "AI2GO",
  "CRM",
  "FundFlick",
  "GennAI",
  "HPCL",
  "LMS",
  "MealBoy",
  "SkillLink",
  "Collection",
  "Tareek",
];

const MARQUEE_ITEMS = [
  "Web Engineering",
  "Mobile Apps",
  "AI Solutions",
  "UI/UX Design",
  "Cloud & DevOps",
];

const chipCaption = (i: number) =>
  `${String(i + 1).padStart(2, "0")} ${CAPTIONS[i]}`;

/**
 * "Maitrii Monument" hero — kinetic type masthead.
 * Two colossal rader lines (MAITRII red / INFOTECH navy) separated by an
 * architectural data band with ticking project chips; echo-stamp outlines,
 * velocity-reactive coral marquee, magnetic wordmark field. No pin — the
 * section parallax-shears away under Lenis.
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("hero--static");
      return;
    }

    let cancelled = false;
    let mm: gsap.MatchMedia | null = null;

    // Chip departures-board ticker, shared by both breakpoints.
    const startTicker = (
      chips: HTMLElement[],
      imgs: HTMLImageElement[],
      caps: HTMLElement[],
      intervalMs: number
    ) => {
      const idx = chips.map((_, i) => (i * 3) % PROJECT_IMAGES.length);
      const paused = new Set<number>();
      let turn = 0;

      const enters = chips.map((chip, i) => {
        const onEnter = () => paused.add(i);
        const onLeave = () => paused.delete(i);
        chip.addEventListener("pointerenter", onEnter);
        chip.addEventListener("pointerleave", onLeave);
        return () => {
          chip.removeEventListener("pointerenter", onEnter);
          chip.removeEventListener("pointerleave", onLeave);
        };
      });

      const id = window.setInterval(() => {
        const i = turn % chips.length;
        turn += 1;
        if (paused.has(i)) return;
        // step of 3 (gcd(3,10)=1) walks every banner without duplicates on screen
        idx[i] = (idx[i] + 3) % PROJECT_IMAGES.length;
        imgs[i].src = PROJECT_IMAGES[idx[i]];
        caps[i].textContent = chipCaption(idx[i]);
        gsap.fromTo(
          imgs[i],
          { yPercent: 60, scale: 1.5 },
          { yPercent: 0, scale: 1.35, duration: 0.35, ease: "power2.inOut" }
        );
      }, intervalMs);

      return () => {
        window.clearInterval(id);
        enters.forEach((off) => off());
      };
    };

    document.fonts.ready.then(() => {
      if (cancelled || !rootRef.current) return;

      const q = gsap.utils.selector(root);
      const lineA = q(".hero-line-a")[0] as HTMLElement;
      const lineB = q(".hero-line-b")[0] as HTMLElement;
      const monument = q(".hero-monument")[0] as HTMLElement;
      const echoUp = q(".hero-echo--up")[0] as HTMLElement;
      const echoDown = q(".hero-echo--down")[0] as HTMLElement;
      const band = q(".hero-band")[0] as HTMLElement;
      const chips = q(".hero-chip") as HTMLElement[];
      const chipImgs = q(".hero-chip-img img") as HTMLImageElement[];
      const chipCaps = q(".hero-chip-cap") as HTMLElement[];
      const maskInners = q(".hero-mask-inner") as HTMLElement[];
      const eyebrow = q(".hero-eyebrow")[0] as HTMLElement;
      const foot = q(".hero-foot")[0] as HTMLElement;
      const marquee = q(".hero-marquee")[0] as HTMLElement;
      const track = q(".hero-marquee-track")[0] as HTMLElement;
      const cta = q(".hero-cta")[0] as HTMLElement;
      const cue = q(".hero-scroll-glyph")[0] as HTMLElement;

      mm = gsap.matchMedia();

      /* ------------------------------ desktop ------------------------------ */
      mm.add("(min-width: 1001px)", () => {
        const cleanups: (() => void)[] = [];
        const splits: SplitText[] = [];
        let scrolled = false;

        const splitA = new SplitText(lineA, {
          type: "chars",
          mask: "chars",
          charsClass: "hero-char",
        });
        const splitB = new SplitText(lineB, {
          type: "chars",
          mask: "chars",
          charsClass: "hero-char",
        });
        splits.push(splitA, splitB);

        gsap.set(splitA.chars, {
          yPercent: 110,
          rotation: 8,
          transformOrigin: "0% 100%",
        });
        gsap.set(splitB.chars, {
          yPercent: 110,
          rotation: -8,
          transformOrigin: "100% 100%",
        });
        gsap.set([echoUp, echoDown], { autoAlpha: 0, y: 0 });
        gsap.set(band, { clipPath: "inset(0% 50% 0% 50%)" });
        gsap.set(chips, { scale: 0.6, autoAlpha: 0 });
        gsap.set(maskInners, { yPercent: 120 });
        gsap.set(cta, { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set(marquee, { scaleY: 0, transformOrigin: "bottom" });
        root.classList.add("hero--ready");

        /* magnetic wordmark field (pointer: fine only) */
        const chars = [...splitA.chars, ...splitB.chars] as HTMLElement[];
        let rects: { x: number; y: number }[] = [];
        const cacheRects = () => {
          rects = chars.map((c) => {
            const r = c.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          });
        };

        /* load choreography */
        const tl = gsap.timeline({
          delay: 0.65,
          defaults: { ease: "power4.out" },
        });
        tl.to(
          splitA.chars,
          { yPercent: 0, rotation: 0, duration: 1.1, stagger: { each: 0.045, from: "start" } },
          0
        )
          .to(
            splitB.chars,
            { yPercent: 0, rotation: 0, duration: 1.1, stagger: { each: 0.04, from: "end" } },
            0.15
          )
          .to(echoUp, { autoAlpha: 0.28, y: "-0.16em", duration: 0.8, ease: "power3.out" }, 0.95)
          .to(echoDown, { autoAlpha: 0.12, y: "0.16em", duration: 0.8, ease: "power3.out" }, 0.95)
          .to(band, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut" }, 1.0)
          .to(chips, { scale: 1, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "back.out(1.6)" }, 1.05)
          .to(maskInners, { yPercent: 0, duration: 0.7, stagger: 0.06 }, 1.1)
          .to(marquee, { scaleY: 1, duration: 0.6, ease: "power3.out" }, 1.25)
          .to(cta, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power3.inOut" }, 1.4);

        tl.eventCallback("onComplete", () => {
          // masks were only needed for the rise reveal; open them so the
          // magnetic field can push chars without clipping
          const masks = [
            ...((splitA as unknown as { masks?: Element[] }).masks ?? []),
            ...((splitB as unknown as { masks?: Element[] }).masks ?? []),
          ];
          if (masks.length) gsap.set(masks, { overflow: "visible" });
          cacheRects();
          // prewarm remaining banners for the ticker
          PROJECT_IMAGES.forEach((src) => {
            const img = new Image();
            img.src = src;
          });
        });

        /* scroll cue loop */
        const cueTween = cue
          ? gsap.to(cue, {
              yPercent: 60,
              opacity: 0.4,
              duration: 1.2,
              yoyo: true,
              repeat: -1,
              ease: "power1.inOut",
            })
          : null;

        /* scrub parallax — no pin */
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
              onUpdate: (self) => {
                scrolled = self.progress > 0.02;
              },
            },
            defaults: { ease: "none" },
          })
          .to(lineA, { xPercent: -7, yPercent: -35 }, 0)
          .to(lineB, { xPercent: 5, yPercent: -18 }, 0)
          .to(echoUp, { y: "-0.5em", autoAlpha: 0 }, 0)
          .to(echoDown, { y: "0.5em", autoAlpha: 0 }, 0)
          .to(band, { yPercent: -55 }, 0)
          .to(chips, { autoAlpha: 0, stagger: 0.05, duration: 0.3 }, 0.35)
          .to([eyebrow, foot], { autoAlpha: 0, duration: 0.4 }, 0)
          .to(monument, { scale: 0.965, transformOrigin: "50% 0%" }, 0);

        /* velocity-reactive marquee + monument skew */
        const marqueeTween = gsap.to(track, {
          xPercent: -50,
          duration: 40,
          ease: "none",
          repeat: -1,
        });
        let tsTarget = 1;
        let skewTarget = 0;
        const skewTo = gsap.quickTo(monument, "skewX", {
          duration: 0.4,
          ease: "power3",
        });
        const velST = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const v = self.getVelocity();
            tsTarget = gsap.utils.clamp(1, 4, 1 + Math.abs(v) / 1200);
            skewTarget = gsap.utils.clamp(-3.5, 3.5, v / 400);
          },
        });
        const tick = () => {
          marqueeTween.timeScale(
            gsap.utils.interpolate(marqueeTween.timeScale(), tsTarget, 0.08)
          );
          tsTarget += (1 - tsTarget) * 0.05;
          skewTarget *= 0.92;
          skewTo(skewTarget);
        };
        gsap.ticker.add(tick);
        cleanups.push(() => gsap.ticker.remove(tick));

        /* magnetic field listeners */
        if (window.matchMedia("(pointer: fine)").matches) {
          const xTos = chars.map((c) =>
            gsap.quickTo(c, "x", { duration: 0.55, ease: "power3" })
          );
          const yTos = chars.map((c) =>
            gsap.quickTo(c, "y", { duration: 0.55, ease: "power3" })
          );
          const RADIUS = 180;
          const PUSH = 22;

          const onMove = (e: PointerEvent) => {
            if (scrolled || !rects.length) return;
            for (let i = 0; i < chars.length; i++) {
              const dx = rects[i].x - e.clientX;
              const dy = rects[i].y - e.clientY;
              const d = Math.hypot(dx, dy);
              if (d < RADIUS) {
                const s = Math.pow(1 - d / RADIUS, 1.5);
                const n = d || 1;
                xTos[i]((dx / n) * PUSH * s);
                yTos[i]((dy / n) * PUSH * s);
              } else {
                xTos[i](0);
                yTos[i](0);
              }
            }
          };
          const onLeave = () => {
            xTos.forEach((to) => to(0));
            yTos.forEach((to) => to(0));
          };
          let resizeT = 0;
          const onResize = () => {
            window.clearTimeout(resizeT);
            resizeT = window.setTimeout(cacheRects, 200);
          };
          monument.addEventListener("pointermove", onMove);
          monument.addEventListener("pointerleave", onLeave);
          window.addEventListener("resize", onResize);
          cleanups.push(() => {
            monument.removeEventListener("pointermove", onMove);
            monument.removeEventListener("pointerleave", onLeave);
            window.removeEventListener("resize", onResize);
            window.clearTimeout(resizeT);
          });
        }

        /* CTA magnet */
        if (window.matchMedia("(pointer: fine)").matches && cta) {
          const ctaX = gsap.quickTo(cta, "x", { duration: 0.4, ease: "power3" });
          const ctaY = gsap.quickTo(cta, "y", { duration: 0.4, ease: "power3" });
          const onCtaMove = (e: PointerEvent) => {
            const r = cta.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.35;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
            ctaX(gsap.utils.clamp(-12, 12, dx));
            ctaY(gsap.utils.clamp(-12, 12, dy));
          };
          const onCtaLeave = () => {
            ctaX(0);
            ctaY(0);
          };
          cta.addEventListener("pointermove", onCtaMove);
          cta.addEventListener("pointerleave", onCtaLeave);
          cleanups.push(() => {
            cta.removeEventListener("pointermove", onCtaMove);
            cta.removeEventListener("pointerleave", onCtaLeave);
          });
        }

        cleanups.push(startTicker(chips, chipImgs, chipCaps, 1200));

        return () => {
          cueTween?.kill();
          velST.kill();
          marqueeTween.kill();
          cleanups.forEach((fn) => fn());
          splits.forEach((s) => s.revert());
        };
      });

      /* ---------------------- mobile / tablet (site bp) ---------------------- */
      mm.add("(max-width: 1000px)", () => {
        const cleanups: (() => void)[] = [];
        const splits: SplitText[] = [];

        const splitA = new SplitText(lineA, { type: "words", mask: "words" });
        const splitB = new SplitText(lineB, { type: "words", mask: "words" });
        splits.push(splitA, splitB);

        gsap.set([...splitA.words, ...splitB.words], { yPercent: 110 });
        gsap.set([echoUp, echoDown], { autoAlpha: 0, y: 0 });
        gsap.set(band, { autoAlpha: 0, y: 24 });
        gsap.set(maskInners, { yPercent: 120 });
        gsap.set(cta, { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set(marquee, { scaleY: 0, transformOrigin: "bottom" });
        root.classList.add("hero--ready");

        const tl = gsap.timeline({
          delay: 0.65,
          defaults: { ease: "power4.out" },
        });
        tl.to(splitA.words, { yPercent: 0, duration: 1.0 }, 0)
          .to(splitB.words, { yPercent: 0, duration: 1.0 }, 0.15)
          .to(echoUp, { autoAlpha: 0.2, y: "-0.14em", duration: 0.7, ease: "power3.out" }, 0.85)
          .to(band, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.9)
          .to(maskInners, { yPercent: 0, duration: 0.6, stagger: 0.05 }, 0.95)
          .to(marquee, { scaleY: 1, duration: 0.5, ease: "power3.out" }, 1.05)
          .to(cta, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.inOut" }, 1.15);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
            defaults: { ease: "none" },
          })
          .to(lineA, { yPercent: -30 }, 0)
          .to(lineB, { yPercent: -14 }, 0)
          .to(echoUp, { y: "-0.4em", autoAlpha: 0 }, 0)
          .to(band, { yPercent: -45 }, 0)
          .to([eyebrow, foot], { autoAlpha: 0, duration: 0.4 }, 0);

        const marqueeTween = gsap.to(track, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });

        // single visible chip on mobile — slower ticker
        cleanups.push(
          startTicker(
            chips.slice(0, 1),
            chipImgs.slice(0, 1),
            chipCaps.slice(0, 1),
            1600
          )
        );

        return () => {
          marqueeTween.kill();
          cleanups.forEach((fn) => fn());
          splits.forEach((s) => s.revert());
        };
      });

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section className="hero" ref={rootRef}>
      <div className="hero-eyebrow">
        <span className="hero-mask">
          <span className="hero-mask-inner">(01) IT Services &amp; Product Studio</span>
        </span>
        <span className="hero-mask hero-eyebrow-right">
          <span className="hero-mask-inner">Jaipur — IND / 26.91° N 75.78° E</span>
        </span>
      </div>

      <div className="hero-monument">
        <h1 className="hero-line-a">Maitrii</h1>

        <div className="hero-band">
          <span className="hero-band-label">Fig. 01 — Wordmark</span>
          <div className="hero-band-chips">
            {[0, 1, 2].map((i) => (
              <Link href="/portfolio" className="hero-chip" key={i}>
                <span className="hero-chip-stripe" aria-hidden />
                <span className="hero-chip-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_IMAGES[(i * 3) % PROJECT_IMAGES.length]}
                    alt={CAPTIONS[(i * 3) % CAPTIONS.length]}
                    loading="eager"
                    decoding="async"
                  />
                </span>
                <span className="hero-chip-cap">
                  {chipCaption((i * 3) % PROJECT_IMAGES.length)}
                </span>
              </Link>
            ))}
          </div>
          <span className="hero-band-label hero-band-label-right">
            Selected Works ↓
          </span>
        </div>

        <div className="hero-line-b-wrap">
          <h1 className="hero-line-b">Infotech</h1>
          <span className="hero-echo hero-echo--up" aria-hidden>
            Infotech
          </span>
          <span className="hero-echo hero-echo--down" aria-hidden>
            Infotech
          </span>
        </div>
      </div>

      <div className="hero-foot">
        <Link href="/contact" className="hero-cta">
          <span className="hero-cta-roll">
            <span>Start a Project ↗</span>
            <span aria-hidden>Start a Project ↗</span>
          </span>
        </Link>
        <p className="mn hero-scroll">
          Scroll&nbsp;//&nbsp;<span className="hero-scroll-glyph">↓</span>
        </p>
        <p className="mn hero-copy">©2026 Maitrii Infotech®</p>
      </div>

      <div className="hero-marquee" aria-hidden>
        <div className="hero-marquee-track">
          {Array.from({ length: 4 }, (_, s) =>
            MARQUEE_ITEMS.map((item, i) => (
              <span key={`${s}-${i}`}>{item}&nbsp;&nbsp;✳</span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
