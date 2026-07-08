"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { createPortal } from "react-dom";

/**
 * ThreeBackground — Vanta.js CLOUDS + BIRDS + Blur-Eraser reveal.
 *
 * Layers (bottom → top):
 *   z:0  Vanta CLOUDS (full viewport, fixed)
 *   z:1  Vanta BIRDS  (transparent bg, overlays clouds)
 *   z:2  <canvas> with a painted blur-overlay — user's cursor erases it
 *        to reveal the sharp clouds+birds beneath. Erased areas auto-heal.
 *
 * The blur overlay is a semi-transparent frosted-glass canvas that sits
 * on top of the Vanta layers. Cursor movement punches clear holes
 * (destination-out compositing), and a rAF loop gradually paints the
 * blur back in (source-over with low alpha).
 *
 * Uses a React portal to document.body so it stays outside the page
 * stacking context — same pattern as CanvasEraser.
 */

const BRUSH_SIZE = 120;
const HEAL_ALPHA = 0.04;   // slow heal = longer reveal
const BLUR_COLOR = "rgba(11, 20, 40, 0.65)"; // navy frosted tint

export default function ThreeBackground() {
  const cloudsMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    active: false,
    touchX: 0,
    touchY: 0,
    raf: 0,
    w: 0,
    h: 0,
    dpr: 1,
  });

  const [mounted, setMounted] = useState(false);
  const [skip, setSkip] = useState(false);

  // Feature detect
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) {
      setSkip(true);
      return;
    }
    setMounted(true);
  }, []);

  // ── Vanta init ──────────────────────────────────────────────
  useEffect(() => {
    if (!mounted || skip) return;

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
  }, [mounted, skip]);

  // ── Blur-eraser canvas ──────────────────────────────────────
  useEffect(() => {
    if (!mounted || skip) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = stateRef.current;

    const resize = () => {
      s.dpr = window.devicePixelRatio || 1;
      s.w = window.innerWidth;
      s.h = window.innerHeight;
      canvas.width = s.w * s.dpr;
      canvas.height = s.h * s.dpr;
      canvas.style.width = `${s.w}px`;
      canvas.style.height = `${s.h}px`;
      ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);

      // Fill with the frosted blur tint
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = BLUR_COLOR;
      ctx.fillRect(0, 0, s.w, s.h);

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };
    resize();

    // Mouse → erase the blur
    const onMove = (e: MouseEvent) => {
      const cx = e.clientX;
      const cy = e.clientY;

      if (!s.active) {
        s.touchX = cx;
        s.touchY = cy;
        s.active = true;
      }

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.moveTo(s.touchX, s.touchY);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      s.touchX = cx;
      s.touchY = cy;
    };

    // Auto-heal loop — slowly paints blur back
    const heal = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgba(11, 20, 40, ${HEAL_ALPHA})`;
      ctx.fillRect(0, 0, s.w, s.h);

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      s.raf = requestAnimationFrame(heal);
    };
    s.raf = requestAnimationFrame(heal);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(s.raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [mounted, skip]);

  if (skip || !mounted) return null;

  return createPortal(
    <>
      {/* Layer 0: Vanta Clouds */}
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
      {/* Layer 1: Vanta Birds (transparent bg) */}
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
      {/* Layer 2: Blur overlay canvas (eraser) */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
        aria-hidden="true"
      />
    </>,
    document.body
  );
}
