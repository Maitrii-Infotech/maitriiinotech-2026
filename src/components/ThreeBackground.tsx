"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeBackground — Vanta.js CLOUDS + BIRDS with a frosted-glass eraser.
 * 
 * Works by copying the WebGL clouds canvas onto a 2D canvas, applying a
 * hardware-accelerated 2D blur filter, and masking it using a custom-erase trail.
 * 
 * 100% GPU-driven, no Blob URL creation, zero jitter.
 */

const BRUSH_SIZE = 100;
const HEAL_ALPHA = 0.02;
const MASK_SCALE = 0.25; // Quarter resolution for mask rendering speed

export default function ThreeBackground() {
  const cloudsMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);
  const frostRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    /* ── Polyfill THREE and force preserveDrawingBuffer for canvas readback ── */
    const originalWebGLRenderer = THREE.WebGLRenderer;
    const patchedTHREE: any = {
      ...THREE,
      PlaneBufferGeometry: THREE.PlaneGeometry,
      WebGLRenderer: class extends originalWebGLRenderer {
        constructor(parameters: any) {
          super({
            ...parameters,
            preserveDrawingBuffer: true, // Necessary to allow ctx.drawImage(webglCanvas)
          });
        }
      },
    };
    (window as any).THREE = patchedTHREE;

    let activeClouds: any = null;
    let activeBirds: any = null;
    let cancelled = false;

    /* ── Vanta Init ── */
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

    /* ── Masking & Visible Canvases ── */
    const canvas = frostRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const mctx = maskCanvas.getContext("2d")!;

    let w = 0, h = 0, dpr = 1;
    let mw = 0, mh = 0;
    let touchX = 0, touchY = 0;
    let active = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;

      // Setup visible canvas
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Setup mask canvas at low resolution for fast blending
      mw = Math.ceil(w * MASK_SCALE);
      mh = Math.ceil(h * MASK_SCALE);
      maskCanvas.width = mw;
      maskCanvas.height = mh;

      mctx.fillStyle = "white";
      mctx.fillRect(0, 0, mw, mh);
    };
    resize();

    /* ── Mouse move → paint erase trail on mask ── */
    const scaledBrush = BRUSH_SIZE * MASK_SCALE;

    const onMouseMove = (e: MouseEvent) => {
      const cx = e.clientX * MASK_SCALE;
      const cy = e.clientY * MASK_SCALE;

      if (!active) {
        touchX = cx;
        touchY = cy;
        active = true;
      }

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

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    /* ── Render Loop (60 FPS GPU compositor) ── */
    let raf = 0;

    const loop = () => {
      raf = requestAnimationFrame(loop);

      const webglCanvas = cloudsMountRef.current?.querySelector("canvas");
      if (!webglCanvas) return;

      // 1. Heal mask (paint white overlay back to close holes)
      mctx.globalCompositeOperation = "source-over";
      mctx.fillStyle = `rgba(255, 255, 255, ${HEAL_ALPHA})`;
      mctx.fillRect(0, 0, mw, mh);

      // 2. Clear output
      ctx.clearRect(0, 0, w, h);

      // 3. Draw blurred clouds
      ctx.globalCompositeOperation = "source-over";
      (ctx as any).filter = "blur(20px)";
      ctx.drawImage(webglCanvas, 0, 0, w, h);

      // 4. Clip to mask (revealing sharp background where mask is transparent)
      ctx.globalCompositeOperation = "destination-in";
      (ctx as any).filter = "none";
      ctx.drawImage(maskCanvas, 0, 0, w, h);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", resize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
      activeClouds?.destroy();
      activeBirds?.destroy();
    };
  }, []);

  return (
    <>
      {/* Sharp Clouds layer */}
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

      {/* Blurred clouds compositor layer with transparent eraser cutouts */}
      <canvas
        ref={frostRef}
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

      {/* Birds floating layer */}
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

      {/* Interactive cursor pointer */}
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
