"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeBackground — Vanta.js CLOUDS + BIRDS stacked.
 * 
 * Modern Three.js (0.183) removed PlaneBufferGeometry and froze the module.
 * We create a spread-copy with the polyfill on window.THREE before
 * dynamically importing Vanta so it picks up the patched object.
 */
export default function ThreeBackground() {
  const cloudsMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    // Polyfill: spread THREE into a mutable object, add legacy alias
    const patchedTHREE: any = { ...THREE, PlaneBufferGeometry: THREE.PlaneGeometry };
    (window as any).THREE = patchedTHREE;

    let activeClouds: any = null;
    let activeBirds: any = null;
    let cancelled = false;

    const initVanta = async () => {
      try {
        const [{ default: CLOUDS }, { default: BIRDS }] = await Promise.all([
          import("vanta/dist/vanta.clouds.min"),
          import("vanta/dist/vanta.birds.min"),
        ]);

        if (cancelled) return;

        if (cloudsMountRef.current) {
          activeClouds = CLOUDS({
            el: cloudsMountRef.current,
            THREE: patchedTHREE,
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
        }

        if (cancelled) { activeClouds?.destroy(); return; }

        if (birdsMountRef.current) {
          activeBirds = BIRDS({
            el: birdsMountRef.current,
            THREE: patchedTHREE,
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
        }
      } catch (err) {
        console.error("Vanta initialization failed:", err);
      }
    };

    initVanta();

    return () => {
      cancelled = true;
      activeClouds?.destroy();
      activeBirds?.destroy();
    };
  }, []);

  return (
    <>
      <div
        ref={cloudsMountRef}
        style={{ position: "fixed", inset: 0, zIndex: 0, width: "100vw", height: "100vh", pointerEvents: "none" }}
        aria-hidden="true"
      />
      <div
        ref={birdsMountRef}
        style={{ position: "fixed", inset: 0, zIndex: 1, width: "100vw", height: "100vh", pointerEvents: "none" }}
        aria-hidden="true"
      />
    </>
  );
}
