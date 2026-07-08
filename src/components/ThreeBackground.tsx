"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeBackground — Vanta.js NET + BIRDS with a frosted-glass eraser.
 * 
 * Option 2: Frosted Noise Grain Texture.
 * We tile a static grain texture pattern over a blurred copy of Vanta's
 * interactive 3D constellation network (NET). Moving the cursor erases the
 * blur/frost, revealing the sharp, glowing red tech network nodes.
 */

const BRUSH_SIZE = 120;
const HEAL_ALPHA = 0.015;
const MASK_SCALE = 0.25;

export default function ThreeBackground() {
  const netMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);
  const frostRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    /* ── Polyfill THREE and force preserveDrawingBuffer ── */
    const originalWebGLRenderer = THREE.WebGLRenderer;
    const patchedTHREE: any = {
      ...THREE,
      PlaneBufferGeometry: THREE.PlaneGeometry,
      WebGLRenderer: class extends originalWebGLRenderer {
        constructor(parameters: any) {
          super({
            ...parameters,
            preserveDrawingBuffer: true,
          });
        }
      },
    };
    (window as any).THREE = patchedTHREE;

    let activeNet: any = null;
    let activeBirds: any = null;
    let cancelled = false;

    /* ── Vanta Init ── */
    const initVanta = async () => {
      try {
        const [{ default: NET }, { default: BIRDS }] = await Promise.all([
          import("vanta/dist/vanta.net.min"),
          import("vanta/dist/vanta.birds.min"),
        ]);
        if (cancelled) return;

        if (netMountRef.current) {
          activeNet = NET({
            el: netMountRef.current,
            THREE: patchedTHREE,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            // Maitrii Infotech custom brand network parameters
            backgroundColor: 0x0B1428,   // maitrii-navy base
            color: 0xE63746,             // maitrii-red nodes/lines
            points: 16.0,                // networking density
            maxDistance: 22.0,           // connection reach
            spacing: 16.0,               // node spacing grid
            showDots: true,
          });
        }

        if (cancelled) { activeNet?.destroy(); return; }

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

    /* ── Create Static Noise Grain Pattern ── */
    const noiseCanvas = document.createElement("canvas");
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const nctx = noiseCanvas.getContext("2d")!;
    const imgData = nctx.createImageData(128, 128);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const val = Math.floor(Math.random() * 255);
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
      data[i + 3] = 16;
    }
    nctx.putImageData(imgData, 0, 0);

    /* ── Masking & Compositor Canvases ── */
    const canvas = frostRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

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

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      mw = Math.ceil(w * MASK_SCALE);
      mh = Math.ceil(h * MASK_SCALE);
      maskCanvas.width = mw;
      maskCanvas.height = mh;

      mctx.fillStyle = "white";
      mctx.fillRect(0, 0, mw, mh);
    };
    resize();

    /* ── Paint erase trail ── */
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

    /* ── Render Loop (GPU compositor) ── */
    let raf = 0;

    const loop = () => {
      raf = requestAnimationFrame(loop);

      const webglCanvas = netMountRef.current?.querySelector("canvas");
      if (!webglCanvas) return;

      // 1. Heal mask
      mctx.globalCompositeOperation = "source-over";
      mctx.fillStyle = `rgba(255, 255, 255, ${HEAL_ALPHA})`;
      mctx.fillRect(0, 0, mw, mh);

      // 2. Clear output
      ctx.clearRect(0, 0, w, h);

      // 3. Draw blurred network
      ctx.globalCompositeOperation = "source-over";
      (ctx as any).filter = "blur(24px)";
      ctx.drawImage(webglCanvas, 0, 0, w, h);

      // 4. Overlay noise pattern
      (ctx as any).filter = "none";
      const pattern = ctx.createPattern(noiseCanvas, "repeat");
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, w, h);
      }

      // 5. Clip to mask (revealing sharp network where cursor has erased)
      ctx.globalCompositeOperation = "destination-in";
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
      activeNet?.destroy();
      activeBirds?.destroy();
    };
  }, []);

  return (
    <>
      {/* Sharp interactive network layer */}
      <div
        ref={netMountRef}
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

      {/* Blurred network compositor layer with transparent eraser cutouts */}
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
          zIndex: 3,
          transform: "translate3d(-100px, -100px, 0)",
          willChange: "transform",
          mixBlendMode: "difference",
        }}
        aria-hidden="true"
      />
    </>
  );
}
