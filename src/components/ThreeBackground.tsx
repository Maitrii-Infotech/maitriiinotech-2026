"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import FOG from "vanta/dist/vanta.fog.min";

/**
 * ThreeBackground — Vanta.js FOG effect custom-themed with
 * Maitrii Infotech brand colors:
 *   • baseColor: #0B1428 (maitrii-navy)
 *   • lowlightColor: #050A14 (very dark navy shadow)
 *   • midtoneColor: #182543 (maitrii-navy-deep)
 *   • highlightColor: #E63746 (maitrii-red highlights)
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
        const effect = FOG({
          el: mountRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          highlightColor: 0xE63746,   // maitrii-red
          midtoneColor: 0x182543,     // maitrii-navy-deep
          lowlightColor: 0x050A14,    // dark navy shadow
          baseColor: 0x0B1428,        // maitrii-navy base
          blurFactor: 0.6,
          speed: 1.5,
          zoom: 1.0,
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
