"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeBackground — Vanta.js CLOUDS + BIRDS with a frosted-blur eraser.
 *
 * Layers (bottom → top):
 *   z:0   Vanta Clouds canvas  — the sharp, revealed clouds
 *   z:1   Frost canvas         — semi-opaque navy overlay; mouse erases it,
 *                                 revealing the clear clouds beneath; heals over time
 *   z:2   Vanta Birds canvas   — transparent BG, flies above everything
 *   z:3   Eraser cursor dot    — coral-red glow follows mouse
 *         (page content sits above all of these via its own stacking context)
 *
 * ProjectShowcase cards are unaffected — they sit in a relative/z-index
 * stacking context far above these fixed layers.
 */

const BRUSH_SIZE = 100;
const HEAL_ALPHA = 0.02;

export default function ThreeBackground() {
  const cloudsMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);
  const frostRef = useRef<HTMLCanvasElement>(null);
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

    /* ── Vanta init (async import after polyfill) ────────────────── */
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

    /* ── Frost-eraser canvas ─────────────────────────────────────── */
    const canvas = frostRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let touchX = 0;
    let touchY = 0;
    let active = false;

    const resizeFrost = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fill with semi-transparent navy frost (clouds peek through)
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w * dpr, h * dpr);
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "rgba(11, 20, 40, 0.45)");
      grad.addColorStop(1, "rgba(24, 37, 67, 0.45)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Prep for erasing
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };
    resizeFrost();

    /* ── Mouse → erase frost ─────────────────────────────────────── */
    const onMouseMove = (e: MouseEvent) => {
      const cx = e.clientX;
      const cy = e.clientY;

      if (!active) {
        touchX = cx;
        touchY = cy;
        active = true;
      }

      // Erase a stroke from frost
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(touchX, touchY);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      touchX = cx;
      touchY = cy;

      // Move cursor dot
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
    };

    /* ── Auto-heal loop ──────────────────────────────────────────── */
    let raf = 0;
    const heal = () => {
      raf = requestAnimationFrame(heal);

      ctx.globalCompositeOperation = "source-over";
      const healGrad = ctx.createLinearGradient(0, 0, w, h);
      healGrad.addColorStop(0, `rgba(11, 20, 40, ${HEAL_ALPHA})`);
      healGrad.addColorStop(1, `rgba(24, 37, 67, ${HEAL_ALPHA})`);
      ctx.fillStyle = healGrad;
      ctx.fillRect(0, 0, w, h);

      // Restore erase mode for next mouse event
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };
    raf = requestAnimationFrame(heal);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", resizeFrost);

    /* ── Cleanup ─────────────────────────────────────────────────── */
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resizeFrost);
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

      {/* Layer 2: Frost overlay — erased by mouse, heals back */}
      <canvas
        ref={frostRef}
        className="cloud-frost-eraser"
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

      {/* Layer 3: Vanta Birds — transparent bg, flies above frost */}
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
