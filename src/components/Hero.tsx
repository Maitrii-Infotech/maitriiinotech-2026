"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const MARQUEE_ITEMS = [
  "Web Engineering",
  "Mobile Apps",
  "AI Solutions",
  "UI/UX Design",
  "Cloud & DevOps",
];

/**
 * Home hero — pure typographic monument on cream.
 * Four colossal staggered lines (navy → red italic), char-cascade reveal,
 * "Business" lands as an outline then ink-fills solid red (signature beat),
 * velocity-reactive coral marquee seam, magnetic CTA. No pin.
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

    document.fonts.ready.then(() => {
      if (cancelled || !rootRef.current) return;

      const q = gsap.utils.selector(root);
      const lines = q(".hero-line--1, .hero-line--2, .hero-line--3") as HTMLElement[];
      const line4Inner = q(".hero-line4-inner")[0] as HTMLElement;
      const fillSolid = q(".hero-fill-solid")[0] as HTMLElement;
      const subtext = q(".hero-subtext")[0] as HTMLElement;
      const cta = q(".hero-cta")[0] as HTMLElement;
      const accents = q(".hero-accent") as HTMLElement[];
      const logoCard = q(".hero-logo-card")[0] as HTMLElement;
      const marquee = q(".hero-marquee")[0] as HTMLElement;
      const track = q(".hero-marquee-track")[0] as HTMLElement;
      const foot = q(".hero-foot")[0] as HTMLElement;
      if (!lines.length || !line4Inner) return;

      mm = gsap.matchMedia();

      const buildMarquee = (duration: number) =>
        gsap.to(track, { xPercent: -50, duration, ease: "none", repeat: -1 });

      /* ------------------------------ desktop ------------------------------ */
      mm.add("(min-width: 1001px)", () => {
        const cleanups: (() => void)[] = [];
        const splits: SplitText[] = [];

        // Lines 1-3 split to chars; line 4 stays whole (the outline→fill
        // device needs its two stacked copies untouched by SplitText).
        const lineSplits = lines.map((line) => {
          const s = new SplitText(line, {
            type: "chars",
            mask: "chars",
            charsClass: "hero-char",
          });
          splits.push(s);
          return s;
        });

        lineSplits.forEach((s) => gsap.set(s.chars, { yPercent: 112 }));
        gsap.set(line4Inner, { yPercent: 112 });
        gsap.set(fillSolid, { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set([subtext, cta], { y: 24, autoAlpha: 0 });
        gsap.set(accents, { scale: 0.4, autoAlpha: 0 });
        gsap.set(logoCard, { autoAlpha: 0, y: 40, rotation: 10, scale: 0.85 });
        gsap.set(marquee, { scaleY: 0, transformOrigin: "bottom" });
        root.classList.add("hero--ready");

        /* load choreography */
        const tl = gsap.timeline({
          delay: 0.65,
          defaults: { ease: "power4.out" },
        });
        lineSplits.forEach((s, i) => {
          tl.to(
            s.chars,
            { yPercent: 0, duration: 0.9, stagger: 0.022 },
            i * 0.12
          );
        });
        tl.to(line4Inner, { yPercent: 0, duration: 0.9 }, 0.36)
          // signature beat — "Business" ink-fills from outline to solid red
          .to(
            fillSolid,
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.inOut" },
            1.05
          )
          .to(subtext, { y: 0, autoAlpha: 0.6, duration: 0.7, ease: "power2.out" }, 0.9)
          .to(cta, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" }, 1.0)
          .to(
            logoCard,
            { autoAlpha: 1, y: 0, rotation: 4, scale: 1, duration: 0.9, ease: "back.out(1.5)" },
            0.8
          )
          .to(
            accents,
            { scale: 1, autoAlpha: 0.7, duration: 0.6, stagger: 0.12, ease: "back.out(2)" },
            1.1
          )
          .to(marquee, { scaleY: 1, duration: 0.6, ease: "power3.out" }, 1.15);

        tl.eventCallback("onComplete", () => {
          // gentle twinkle on the accents
          accents.forEach((a, i) => {
            gsap.to(a, {
              rotation: i % 2 ? -12 : 12,
              autoAlpha: 0.4,
              duration: 1.6 + i * 0.4,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
            });
          });
          // logo card drifts on its own current
          if (logoCard) {
            gsap.to(logoCard, {
              y: "+=10",
              rotation: 2.5,
              duration: 3.6,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
            });
          }
        });

        /* scroll exit — opposing line shears, no pin */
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
          .to(lines[0], { xPercent: -6, yPercent: -30 }, 0)
          .to(lines[1], { xPercent: 4, yPercent: -22 }, 0)
          .to(lines[2], { xPercent: -3, yPercent: -14 }, 0)
          .to(".hero-line--4", { xPercent: 5, yPercent: -8 }, 0)
          .to(logoCard, { yPercent: -30, rotation: 8, autoAlpha: 0, duration: 0.4 }, 0)
          .to(foot, { autoAlpha: 0, y: -20, duration: 0.4 }, 0)
          .to(accents, { autoAlpha: 0, duration: 0.3 }, 0);

        /* velocity-reactive marquee */
        const marqueeTween = buildMarquee(40);
        let tsTarget = 1;
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            tsTarget = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 1200);
          },
        });
        const tick = () => {
          marqueeTween.timeScale(
            gsap.utils.interpolate(marqueeTween.timeScale(), tsTarget, 0.08)
          );
          tsTarget += (1 - tsTarget) * 0.05;
        };
        gsap.ticker.add(tick);
        cleanups.push(() => gsap.ticker.remove(tick));

        /* mouse parallax — logo card drifts opposite the cursor (x only;
           the idle float owns y, so the two never fight) */
        if (window.matchMedia("(pointer: fine)").matches && logoCard) {
          const cardX = gsap.quickTo(logoCard, "x", { duration: 0.9, ease: "power3" });
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            cardX(nx * -26);
          };
          root.addEventListener("pointermove", onMove);
          cleanups.push(() => root.removeEventListener("pointermove", onMove));
        }

        /* magnetic CTA */
        if (window.matchMedia("(pointer: fine)").matches && cta) {
          const ctaX = gsap.quickTo(cta, "x", { duration: 0.4, ease: "power3" });
          const ctaY = gsap.quickTo(cta, "y", { duration: 0.4, ease: "power3" });
          const onCtaMove = (e: PointerEvent) => {
            const r = cta.getBoundingClientRect();
            ctaX(gsap.utils.clamp(-12, 12, (e.clientX - (r.left + r.width / 2)) * 0.35));
            ctaY(gsap.utils.clamp(-12, 12, (e.clientY - (r.top + r.height / 2)) * 0.35));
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

        return () => {
          cleanups.forEach((fn) => fn());
          splits.forEach((s) => s.revert());
        };
      });

      /* ---------------------- mobile / tablet (site bp) ---------------------- */
      mm.add("(max-width: 1000px)", () => {
        const splits: SplitText[] = [];

        const wordSplits = lines.map((line) => {
          const s = new SplitText(line, { type: "words", mask: "words" });
          splits.push(s);
          return s;
        });

        wordSplits.forEach((s) => gsap.set(s.words, { yPercent: 112 }));
        gsap.set(line4Inner, { yPercent: 112 });
        gsap.set(fillSolid, { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set([subtext, cta], { y: 20, autoAlpha: 0 });
        gsap.set(logoCard, { autoAlpha: 0, y: 24, scale: 0.9 });
        gsap.set(marquee, { scaleY: 0, transformOrigin: "bottom" });
        root.classList.add("hero--ready");

        const tl = gsap.timeline({
          delay: 0.65,
          defaults: { ease: "power4.out" },
        });
        wordSplits.forEach((s, i) => {
          tl.to(s.words, { yPercent: 0, duration: 0.85, stagger: 0.06 }, i * 0.1);
        });
        tl.to(line4Inner, { yPercent: 0, duration: 0.85 }, 0.3)
          .to(
            fillSolid,
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power3.inOut" },
            0.95
          )
          .to(logoCard, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.4)" }, 0.7)
          .to(subtext, { y: 0, autoAlpha: 0.6, duration: 0.6, ease: "power2.out" }, 0.8)
          .to(cta, { y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 0.95)
          .to(marquee, { scaleY: 1, duration: 0.5, ease: "power3.out" }, 1.05);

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
          .to(".hero-headline", { yPercent: -12 }, 0)
          .to(foot, { autoAlpha: 0, duration: 0.4 }, 0);

        const marqueeTween = buildMarquee(28);

        return () => {
          marqueeTween.kill();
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
      <div className="hero-stage">
        <span className="hero-accent hero-accent--1" aria-hidden>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0l2.2 8.2L22 10l-7.8 1.8L12 20l-2.2-8.2L2 10l7.8-1.8L12 0z" />
          </svg>
        </span>
        <span className="hero-accent hero-accent--2" aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path
              d="M2 12l19-9-7 19-3-8-9-2z"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="hero-accent hero-accent--3" aria-hidden>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0l2.2 8.2L22 10l-7.8 1.8L12 20l-2.2-8.2L2 10l7.8-1.8L12 0z" />
          </svg>
        </span>

        <h1 className="hero-headline">
          <span className="hero-line hero-line--1">We Manage Your</span>
          <span className="hero-line hero-line--2">IT So You Can</span>
          <span className="hero-line hero-line--3">Manage Your</span>
          <span className="hero-line hero-line--4">
            <span className="hero-line4-inner">
              <span className="hero-fill-outline" aria-hidden>
                Business
              </span>
              <span className="hero-fill-solid">Business</span>
            </span>
          </span>
        </h1>

        <div className="hero-logo-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/maitriiinfotechmedia/MIS_logo.png"
            alt="Maitrii Infotech logo"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      <div className="hero-foot">
        <p className="hero-subtext">
          Expert Managed IT Services designed for your success and peace of
          mind.
        </p>
        <Link href="/contact" className="hero-cta">
          <span className="hero-cta-roll">
            <span>Free Consult ↗</span>
            <span aria-hidden>Free Consult ↗</span>
          </span>
        </Link>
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
