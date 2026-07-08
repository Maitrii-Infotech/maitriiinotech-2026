"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import CLOUDS from "vanta/dist/vanta.clouds.min";

/**
 * ThreeBackground — Vanta.js Clouds integration with its original,
 * natural blue/sunset default colors (not the red/navy brand overrides).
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
          // Original default natural Vanta.js clouds colors
          skyColor: 0x68b0d8,
          cloudColor: 0xadc8d8,
          cloudShadowColor: 0x183550,
          sunColor: 0xff9919,
          sunGlareColor: 0xff6600,
          sunlightColor: 0xff9933,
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
