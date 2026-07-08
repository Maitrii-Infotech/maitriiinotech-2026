"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * ThreeBackground — Stacks Vanta.js CLOUDS in the background
 * and Vanta.js BIRDS on top with transparent background.
 *
 * Fixed the "TypeError: v is not a constructor" by polyfilling
 * PlaneBufferGeometry (which was removed in modern Three.js) before importing Vanta.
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

    // 1. Polyfill missing legacy classes for Vanta.js compatibility
    if (typeof window !== "undefined") {
      (THREE as any).PlaneBufferGeometry = THREE.PlaneGeometry;
      (window as any).THREE = THREE;
    }

    let activeClouds: any = null;
    let activeBirds: any = null;

    // 2. Dynamically import Vanta effects AFTER polyfill is applied
    const initVanta = async () => {
      try {
        const { default: CLOUDS } = await import("vanta/dist/vanta.clouds.min");
        const { default: BIRDS } = await import("vanta/dist/vanta.birds.min");

        if (cloudsMountRef.current && !cloudsEffect) {
          activeClouds = CLOUDS({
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
          setCloudsEffect(activeClouds);
        }

        if (birdsMountRef.current && !birdsEffect) {
          activeBirds = BIRDS({
            el: birdsMountRef.current,
            THREE: THREE,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            backgroundAlpha: 0.0,
            color1: 0xff4136,
            color2: 0x0074d9,
            colorMode: "variance",
            quantity: 4.0,
            birdSize: 1.5,
            wingSpan: 20.0,
            speedLimit: 5.0,
            separation: 20.0,
            alignment: 20.0,
            cohesion: 20.0,
          });
          setBirdsEffect(activeBirds);
        }
      } catch (err) {
        console.error("Vanta initialization failed:", err);
      }
    };

    initVanta();

    return () => {
      if (activeClouds) activeClouds.destroy();
      if (activeBirds) activeBirds.destroy();
    };
  }, []);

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
          zIndex: 1,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />
    </>
  );
}
