"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeBackground — Vanta.js CLOUDS + BIRDS with a frosted-glass eraser.
 *
 * Layers (bottom → top):
 *   z:0   Vanta Clouds canvas  — sharp, clear clouds
 *   z:1   Blur overlay div     — backdrop-filter: blur(16px), masked by a canvas
 *                                 so mouse-erased areas show sharp clouds through
 *   z:2   Vanta Birds canvas   — transparent BG, flies above everything
 *   z:3   Eraser cursor dot    — coral-red glow follows mouse
 *
 * The blur mask canvas runs at 1/4 resolution for performance.
 * White = blur visible, erased = blur removed (clear clouds show).
 * Erased areas heal back slowly.
 */

const BRUSH_SIZE = 100;
const HEAL_ALPHA = 0.025;
const MASK_SCALE = 0.25; // quarter-res mask for perf

export default function ThreeBackground() {
  const cloudsMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);
  const blurDivRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    /* ── Polyfill THREE for legacy Vanta ─────────────────────────── */
    const patchedTHREE: any = {
      ...THREE,
      PlaneBufferGeometry: THREE.PlaneGeometry,
    };
    (window as any).THREE = patchedTHREE;

    let activeClouds: any = null;
    let activeBirds: any = null;
    let cancelled = false;

    /* ── Vanta init ──────────────────────────────────────────────── */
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

    /* ── Blur-mask canvas (offscreen, quarter res) ───────────────── */
    const blurDiv = blurDivRef.current;
    if (!blurDiv) return;

    const maskCanvas = document.createElement("canvas");
    const mctx = maskCanvas.getContext("2d")!;
    let w = 0;
    let h = 0;
    let mw = 0;
    let mh = 0;
    let touchX = 0;
    let touchY = 0;
    let active = false;
    let prevMaskUrl = "";

    const resizeMask = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      mw = Math.ceil(w * MASK_SCALE);
      mh = Math.ceil(h * MASK_SCALE);
      maskCanvas.width = mw;
      maskCanvas.height = mh;

      // Fill white = blur everywhere
      mctx.fillStyle = "white";
      mctx.fillRect(0, 0, mw, mh);
      applyMask();
    };

    const applyMask = () => {
      if (prevMaskUrl) URL.revokeObjectURL(prevMaskUrl);
      maskCanvas.toBlob((blob) => {
        if (!blob || cancelled) return;
        const url = URL.createObjectURL(blob);
        prevMaskUrl = url;
        blurDiv.style.maskImage = `url(${url})`;
        blurDiv.style.webkitMaskImage = `url(${url})`;
      });
    };

    resizeMask();

    /* ── Mouse → erase blur ──────────────────────────────────────── */
    const scaledBrush = BRUSH_SIZE * MASK_SCALE;

    const onMouseMove = (e: MouseEvent) => {
      const cx = e.clientX * MASK_SCALE;
      const cy = e.clientY * MASK_SCALE;

      if (!active) {
        touchX = cx;
        touchY = cy;
        active = true;
      }

      // Erase (paint black = remove blur)
      mctx.globalCompositeOperation = "destination-out";
      mctx.lineWidth = scaledBrush;
      mctx.lineCap = "round";
      mctx.lineJoin = "round";
      mctx.beginPath();
      mctx.moveTo(touchX, touchY);
      mctx.lineTo(cx, cy);
      mctx.stroke();

      touchX = cx;
      touchY = cy;

      // Move cursor dot
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    /* ── Auto-heal + mask update loop ────────────────────────────── */
    let raf = 0;
    let frameCount = 0;

    const loop = () => {
      raf = requestAnimationFrame(loop);
      frameCount++;

      // Heal: slowly paint white back (restore blur)
      mctx.globalCompositeOperation = "source-over";
      mctx.fillStyle = `rgba(255, 255, 255, ${HEAL_ALPHA})`;
      mctx.fillRect(0, 0, mw, mh);

      // Update mask every 2nd frame (~30fps) for perf
      if (frameCount % 2 === 0) {
        applyMask();
      }
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", resizeMask);

    /* ── Cleanup ─────────────────────────────────────────────────── */
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resizeMask);
      if (prevMaskUrl) URL.revokeObjectURL(prevMaskUrl);
      activeClouds?.destroy();
      activeBirds?.destroy();
    };
  }, []);

  return (
    <>
      {/* Layer 1: Vanta Clouds (sharp, clear) */}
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

      {/* Layer 2: Transparent blur overlay — masked by canvas */}
      <div
        ref={blurDivRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
        aria-hidden="true"
      />

      {/* Layer 3: Vanta Birds — transparent bg */}
      <div
        ref={birdsMountRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* Eraser cursor dot */}
      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          margin: "-18px 0 0 -18px",
          borderRadius: "50%",
          background: "#E63746",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate3d(-100px, -100px, 0)",
          willChange: "transform",
          mixBlendMode: "difference",
        }}
        aria-hidden="true"
      />
    </>
  );
}
