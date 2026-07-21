"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import ConsultButton from "@/components/ConsultButton";

/** Secondary hero — staggered gradient headline + animated underline, ported
 * from webtak/nextjs-new's Craftix Hero2 (hero-content.tsx + hero-action.tsx),
 * re-themed to brand fonts/colors and GSAP (matching this project's
 * animation convention) instead of framer-motion. */
export default function Hero2() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("hero2--static");
      return;
    }

    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled || !rootRef.current) return;
      const q = gsap.utils.selector(root);
      const lines = q(".hero2-line") as HTMLElement[];
      // two underlines share this class: the desktop one inside "Business." (in
      // flow) and the mobile one anchored to .hero2 at --accent-y. Only one is
      // visible per breakpoint; animating the display:none one is a harmless no-op.
      const underline = q(".hero2-underline") as HTMLElement[];
      const subtext = q(".hero2-subtext")[0] as HTMLElement;
      const actions = q(".hero2-actions")[0] as HTMLElement;

      gsap.set([lines, subtext, actions], { y: 20, opacity: 0 });
      gsap.set(underline, {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "left center",
      });
      root.classList.add("hero2--ready");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(lines, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 })
        .addLabel("underline", "-=0.3")
        // opacity snaps in fast — the bar keeps drawing rightward well after
        // it's already visible, decoupled durations (not a single synced tween)
        .to(
          underline,
          { opacity: 1, duration: 0.3, ease: "power1.out" },
          "underline",
        )
        .to(
          underline,
          { scaleX: 1, duration: 3, ease: "power2.out" },
          "underline+=0.1",
        )
        .to(subtext, { y: 0, opacity: 1, duration: 0.6 }, "underline")
        .to(actions, { y: 0, opacity: 1, duration: 0.6 }, "underline+=0.2");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="hero2 relative flex w-full min-h-svh flex-col justify-center overflow-hidden bg-maitrii-navy px-6 pt-24 pb-20 md:px-12 md:py-32 lg:px-20"
    >
      <div className="hero2-bg-text absolute inset-0" aria-hidden />

      <div className="hero2-inner relative z-10 flex mt-5 lg:mt-10 flex-col gap-10">
        <div className="hero2-headgroup">
          <h2 className="font-rader text-4xl font-bold leading-none tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="hero2-line block whitespace-nowrap">We Build</span>
            <span className="hero2-line block whitespace-nowrap">
              Software That
            </span>
            <span className="hero2-line block whitespace-nowrap">
              Runs Your
            </span>
            <span className="hero2-line relative inline-flex items-baseline whitespace-nowrap">
              Business.
              {/* Desktop underline — grows from "Business." in flow. Hidden on
                  mobile, where the .hero2 > .hero2-underline below takes over. */}
              <span
                className="hero2-underline ml-3 h-[6px] w-[200vw] rounded-l-full md:h-2 lg:h-2.5 max-[1000px]:hidden"
                style={{
                  background: "var(--gradient-coral)",
                  boxShadow:
                    "0 0 25px color-mix(in srgb, var(--maitrii-red) 50%, transparent), 0 0 50px color-mix(in srgb, var(--maitrii-red) 20%, transparent)",
                }}
                aria-hidden
              />
            </span>
          </h2>

          <p className="hero2-subtext max-w-xl font-narrow text-lg leading-relaxed text-white/70 md:text-xl">
            Custom web platforms, mobile apps, and AI integrations — built end
            to end by a team that has shipped 15+ production systems.
          </p>
        </div>

        <div className="hero2-actions flex items-center gap-4">
          <ConsultButton
            variant="hero"
            label="Free Consultation"
            href="/contact"
          />
          <Link
            href="/about"
            className="hidden font-mono text-sm uppercase tracking-wide text-white/70 transition-colors hover:text-white lg:inline-flex"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* Mobile-only coral line: a DIRECT child of .hero2 (which is `relative`),
          so `position:absolute` anchors it to the section — not the nested,
          also-relative headline/inner. Pinned to --accent-y (the baked watermark
          accent's on-screen Y) by CSS, it grows out of the colored
          "maitriiinfotech." row and stays locked to it on every screen. Hidden
          on desktop (>1000px); GSAP scaleX-grows it like the desktop one. */}
      <span
        className="hero2-underline hidden max-[1000px]:block h-[6px] w-[200vw] rounded-l-full"
        style={{
          background: "var(--gradient-coral)",
          boxShadow:
            "0 0 25px color-mix(in srgb, var(--maitrii-red) 50%, transparent), 0 0 50px color-mix(in srgb, var(--maitrii-red) 20%, transparent)",
        }}
        aria-hidden
      />
    </section>
  );
}
