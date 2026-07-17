"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const NO_LENIS_ROUTES = ["/do-i-need-ai"];

/**
 * Lenis smooth scroll driven by GSAP's ticker, wired into ScrollTrigger.
 * Rendered once in the root layout.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  const disabled = NO_LENIS_ROUTES.includes(pathname);

  useEffect(() => {
    if (disabled) return;

    gsap.registerPlugin(ScrollTrigger);

    const settings = (isMobile: boolean) => ({
      duration: isMobile ? 1 : 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical" as const,
      gestureOrientation: "vertical" as const,
      smoothWheel: true,
      // Mobile: let the browser's native touch momentum drive scroll. syncTouch
      // hijacks the finger and re-emits it through Lenis's rAF/lerp loop, which
      // at lerp 0.05 made content chase the finger — the "lag" on touch scroll.
      // Native touch feels instant; smoothWheel still smooths desktop wheels.
      syncTouch: false,
      touchMultiplier: isMobile ? 1.5 : 2,
      wheelMultiplier: 1,
      lerp: isMobile ? 0.1 : 0.1,
      infinite: false,
    });

    let isMobile = window.innerWidth <= 900;
    let lenis = new Lenis(settings(isMobile));
    // expose for programmatic anchor scrolling (fleet single-page nav)
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const handleResize = () => {
      const wasMobile = isMobile;
      isMobile = window.innerWidth <= 900;
      if (wasMobile !== isMobile) {
        lenis.destroy();
        lenis = new Lenis(settings(isMobile));
        (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
        lenis.on("scroll", onScroll);
      }
    };
    window.addEventListener("resize", handleResize);

    // Recalculate trigger positions once fonts/images have settled.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const refreshTimer = window.setTimeout(refresh, 500);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", refresh);
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [disabled]);

  return null;
}
