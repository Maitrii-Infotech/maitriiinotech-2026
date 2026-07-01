"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Full-screen striped overlays that scale away on first paint. */
export default function PageTransition() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
  }, []);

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
