"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ThreeBackground — Vanta.js CLOUDS + BIRDS, with a blur-erase overlay.
 *
 * Architecture (bottom → top):
 *   z:0  Vanta CLOUDS canvas
 *   z:1  Vanta BIRDS canvas   (backgroundAlpha:0, transparent)
 *   z:2  Blur overlay          backdrop-filter:blur(12px) + canvas mask
 *        → cursor erases mask → sharp clouds peek through
 *        → erased area heals back over time
 *
 * The mask canvas is white = opaque = blur visible.
 * Cursor paints black circles = transparent = blur removed = sharp.
 * Heal loop gradually re-whitens the canvas.
 */

const BRUSH_SIZE = 120;
const HEAL_ALPHA = 0.035; // lower = slower heal (more lingering reveal)

export default function ThreeBackground() {
  const cloudsMountRef = useRef<HTMLDivElement>(null);
  const birdsMountRef = useRef<HTMLDivElement>(null);
  const blurOverlayRef = useRef<HTMLDivElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    /* ── Polyfill THREE for legacy Vanta ─────────────────────── */
    const patchedTHREE: any = { ...THREE, PlaneBufferGeometry: THREE.PlaneGeometry };
    (window as any).THREE = patchedTHREE;

    let activeClouds: any = null;
    let activeBirds: any = null;
    let cancelled = false;

    /* ── Init Vanta effects ──────────────────────────────────── */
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

    /* ── Blur-erase mask setup ───────────────────────────────── */
    const maskCanvas = maskCanvasRef.current;
    const overlay = blurOverlayRef.current;
    if (!maskCanvas || !overlay) return;

    const ctx = maskCanvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1;
    let touchX = 0, touchY = 0, active = false;
    let raf = 0;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      maskCanvas.width = w * dpr;
      maskCanvas.height = h * dpr;
      maskCanvas.style.width = `${w}px`;
      maskCanvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fill white = fully opaque mask = blur fully visible
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, h);

      // Set up eraser brush
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Apply canvas as CSS mask to the blur overlay
      overlay.style.maskImage = `url(${maskCanvas.toDataURL()})`;
      overlay.style.webkitMaskImage = `url(${maskCanvas.toDataURL()})`;
    };
    resize();

    /* ── Mouse → erase blur ──────────────────────────────────── */
    const onMove = (e: MouseEvent) => {
      const cx = e.clientX;
      const cy = e.clientY;

      if (!active) {
        touchX = cx;
        touchY = cy;
        active = true;
      }

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.moveTo(touchX, touchY);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      touchX = cx;
      touchY = cy;
    };

    /* ── Heal + mask update loop ─────────────────────────────── */
    const heal = () => {
      // Gradually re-paint white (= blur comes back)
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgba(255, 255, 255, ${HEAL_ALPHA})`;
      ctx.fillRect(0, 0, w, h);

      // Reset for next erase stroke
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Update CSS mask from canvas
      const dataURL = maskCanvas.toDataURL();
      overlay.style.maskImage = `url(${dataURL})`;
      overlay.style.webkitMaskImage = `url(${dataURL})`;

      raf = requestAnimationFrame(heal);
    };
    raf = requestAnimationFrame(heal);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", resize);

    /* ── Cleanup ─────────────────────────────────────────────── */
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      activeClouds?.destroy();
      activeBirds?.destroy();
    };
  }, []);

  return (
    <>
      {/* Layer 1: Vanta Clouds */}
      <div
        ref={cloudsMountRef}
        style={{ position: "fixed", inset: 0, zIndex: 0, width: "100vw", height: "100vh", pointerEvents: "none" }}
        aria-hidden="true"
      />
      {/* Layer 2: Vanta Birds (transparent bg) */}
      <div
        ref={birdsMountRef}
        style={{ position: "fixed", inset: 0, zIndex: 1, width: "100vw", height: "100vh", pointerEvents: "none" }}
        aria-hidden="true"
      />
      {/* Layer 3: Blur overlay — erased by cursor, heals back */}
      <div
        ref={blurOverlayRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
        aria-hidden="true"
      />
      {/* Hidden mask canvas (not displayed, used as CSS mask source) */}
      <canvas
        ref={maskCanvasRef}
        style={{ display: "none" }}
        aria-hidden="true"
      />
    </>
  );
}
