"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import CLOUDS from "vanta/dist/vanta.clouds.min";
import BIRDS from "vanta/dist/vanta.birds.min";

/**
 * ThreeBackground — Stacks Vanta.js CLOUDS in the background
 * and Vanta.js BIRDS on top with transparent background (`backgroundAlpha: 0.0`).
 */
export default function ThreeBackground() {
  const cloudsMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);
  
  const [cloudsEffect, setCloudsEffect] = useState<any>(null);
  const [birdsEffect, setBirdsEffect] = useState<any>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    // 1. Initialize Vanta CLOUDS (Background)
    if (!cloudsEffect && cloudsMountRef.current) {
      try {
        const effect = CLOUDS({
          el: cloudsMountRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          skyColor: 0x68b0d8,
          cloudColor: 0xadc8d8,
          cloudShadowColor: 0x183550,
          sunColor: 0xff9919,
          sunGlareColor: 0xff6600,
          sunlightColor: 0xff9933,
          speed: 1.0,
        });
        setCloudsEffect(effect);
      } catch (err) {
        console.error("Vanta Clouds initialization failed:", err);
      }
    }

    // 2. Initialize Vanta BIRDS (Foreground overlay with transparent background)
    if (!birdsEffect && birdsMountRef.current) {
      try {
        const effect = BIRDS({
          el: birdsMountRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          backgroundAlpha: 0.0, // Transparent, so clouds show through
          color1: 0xff4136,     // Reddish bird accent
          color2: 0x0074d9,     // Blueish bird accent
          colorMode: "variance",
          quantity: 4.0,        // Nice number of birds flying
          birdSize: 1.5,
          wingSpan: 20.0,
          speedLimit: 5.0,
          separation: 20.0,
          alignment: 20.0,
          cohesion: 20.0,
        });
        setBirdsEffect(effect);
      } catch (err) {
        console.error("Vanta Birds initialization failed:", err);
      }
    }

    // Cleanup both effects on unmount
    return () => {
      if (cloudsEffect) {
        cloudsEffect.destroy();
      }
      if (birdsEffect) {
        birdsEffect.destroy();
      }
    };
  }, [cloudsEffect, birdsEffect]);

  return (
    <>
      {/* Layer 1: Vanta Clouds */}
      <div
        ref={cloudsMountRef}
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
      {/* Layer 2: Vanta Birds (Overlay) */}
      <div
        ref={birdsMountRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1, // Above clouds
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />
    </>
  );
}
