"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

// These routes have their own loading treatment (or none at all) — the
// sitewide striped overlay would just be a second, redundant "loading" beat
// on top. /do-i-need-ai keeps ONLY its hero's Spline scene loader.
const NO_TRANSITION_ROUTES = ["/portfolio", "/do-i-need-ai"];

/** Full-screen striped overlays that scale away on first paint. */
export default function PageTransition() {
  const pathname = usePathname();
  const disabled = NO_TRANSITION_ROUTES.includes(pathname);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) return;
    const overlays = rootRef.current?.querySelectorAll(".transition-overlay");
    if (!overlays || overlays.length === 0) return;

    gsap.set(overlays, { scaleY: 1, transformOrigin: "top" });
    const tween = gsap.to(overlays, {
      scaleY: 0,
      duration: 0.6,
      stagger: -0.1,
      ease: "power2.inOut",
    });

    return () => {
      tween.kill();
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div className="transition" ref={rootRef}>
      <div className="transition-overlay overlay-1" />
      <div className="transition-overlay overlay-2" />
      <div className="transition-overlay overlay-3" />
      <div className="transition-overlay overlay-4" />
      <div className="transition-overlay overlay-5" />
    </div>
  );
}
