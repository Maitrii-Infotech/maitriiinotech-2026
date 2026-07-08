"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import CLOUDS from "vanta/dist/vanta.clouds.min";

/**
 * ThreeBackground — Vanta.js Clouds integration custom-themed with
 * Maitrii Infotech brand colors:
 *   • skyColor: #0B1428 (maitrii-navy)
 *   • cloudColor: #182543 (maitrii-navy-deep)
 *   • sun/sunlight/glare: #E63746 (maitrii-red) / #CC1928 (maitrii-red-dark)
 */
export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    if (!vantaEffect && mountRef.current) {
      try {
        const effect = CLOUDS({
          el: mountRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          // Custom themed brand colors
          skyColor: 0x0B1428,         // maitrii-navy
          cloudColor: 0x182543,       // maitrii-navy-deep
          cloudShadowColor: 0x060B17, // darker navy
          sunColor: 0xE63746,         // maitrii-red
          sunGlareColor: 0xCC1928,    // maitrii-red-dark
          sunlightColor: 0xE63746,    // maitrii-red
          speed: 1.0,
        });
        setVantaEffect(effect);
      } catch (err) {
        console.error("Vanta initialization failed:", err);
      }
    }

    return () => {
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [vantaEffect]);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
