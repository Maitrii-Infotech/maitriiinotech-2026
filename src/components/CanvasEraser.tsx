"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Full-page canvas eraser ("duster") effect with a background video.
 *
 * Uses a React portal to render directly on document.body — this avoids
 * z-index conflicts with the page content and the WebGL ProjectShowcase canvas.
 *
 * Layers (bottom → top):
 *   z:0  <video> loop — the reveal content
 *   z:0  <canvas> painted maitrii-navy — erased by cursor to show video
 *          (canvas is after video in DOM, so it paints on top)
 *   z:1  .wgl-canvas (ProjectShowcase WebGL) — undisturbed
 *   z:2  .wgl-card (card text overlays) — undisturbed
 *
 * Auto-heal: erased areas slowly fill back in via a rAF loop, so the video
 * only peeks through where the cursor recently passed.
 *
 * On touch / mobile / reduced-motion the component renders nothing.
 */

const BRUSH_SIZE = 100;
const HEAL_ALPHA = 0.08; // how fast erased areas fill back (higher = faster)

export default function CanvasEraser() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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

  /* client-only mount + feature detect */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) {
      setSkip(true);
      return;
    }
    setMounted(true);
  }, []);

  /* main effect — runs after portal mounts the canvas */
  useEffect(() => {
    if (!mounted || skip) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = stateRef.current;

    /* sizing (HiDPI) */
    const resize = () => {
      s.dpr = window.devicePixelRatio || 1;
      s.w = window.innerWidth;
      s.h = window.innerHeight;
      canvas.width = s.w * s.dpr;
      canvas.height = s.h * s.dpr;
      canvas.style.width = `${s.w}px`;
      canvas.style.height = `${s.h}px`;

      ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      
      // Create diagonal linear gradient matching the brand's --gradient-navy
      const grad = ctx.createLinearGradient(0, 0, s.w, s.h);
      grad.addColorStop(0, "#0b1428"); // maitrii-navy
      grad.addColorStop(1, "#182543"); // maitrii-navy-deep
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s.w, s.h);

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = BRUSH_SIZE;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };
    resize();

    /* mouse → erase */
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

    /* auto-heal loop */
    const heal = () => {
      ctx.globalCompositeOperation = "source-over";
      
      // Draw matching gradient with healing opacity over the entire canvas
      const healGrad = ctx.createLinearGradient(0, 0, s.w, s.h);
      healGrad.addColorStop(0, `rgba(11, 20, 40, ${HEAL_ALPHA})`);
      healGrad.addColorStop(1, `rgba(24, 37, 67, ${HEAL_ALPHA})`);
      ctx.fillStyle = healGrad;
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

  /* Portal renders directly into document.body — outside .portfolio-page
     stacking context so it doesn't conflict with the WebGL canvas. */
  return createPortal(
    <>
      <video
        ref={videoRef}
        className="eraser-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        preload="auto"
      >
        {/* Served via /api/video/portfolio — streaming Route Handler with
            HTTP Range support + CDN immutable cache (Vercel Hobby safe) */}
        <source src="/api/video/portfolio" type="video/webm" />
      </video>
      <canvas
        ref={canvasRef}
        className="canvas-eraser"
        aria-hidden="true"
      />
    </>,
    document.body
  );
}
