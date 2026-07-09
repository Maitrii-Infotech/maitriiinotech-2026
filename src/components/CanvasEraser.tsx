"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Full-page canvas eraser ("duster") effect with a vertical tech-stack marquee.
 *
 * Uses a React portal to render directly on document.body — this avoids
 * z-index conflicts with the page content and the WebGL ProjectShowcase canvas.
 *
 * Layers (bottom → top):
 *   z:0  .eraser-techstack — vertical marquee columns — the reveal content
 *   z:0  <canvas> painted maitrii-navy — erased by cursor to show it
 *          (canvas is after the marquee in DOM, so it paints on top)
 *   z:1  .wgl-canvas (ProjectShowcase WebGL) — undisturbed
 *   z:2  .wgl-card (card text overlays) — undisturbed
 *
 * Auto-heal: erased areas slowly fill back in via a rAF loop, so the marquee
 * only peeks through where the cursor recently passed.
 *
 * Reduced-motion → renders nothing. Everywhere else the navy cover + marquee
 * run: mouse move erases on desktop, finger drag erases on touch (mobile).
 */

const BRUSH_SIZE = 100;
const HEAL_ALPHA = 0.08; // how fast erased areas fill back (higher = faster)

/** /public/techstacksvg logos shown in the reveal marquee. */
const TECH_LOGOS = [
  "adobe-creative-cloud-cc",
  "adobe-illustrator-cc-3",
  "adobe-photoshop-2",
  "adobe-xd-2",
  "css-3",
  "figma-icon",
  "flutterio-ar21",
  "html-1",
  "hubspot-1",
  "javascript-r",
  "mongodb-icon-2",
  "next-js",
  "php-4",
  "postgresql",
  "react-1",
  "salesforce-2",
  "sketch-2",
];
/* many narrow columns, packed tight (not stretched) — fills wide viewports with no dead gap */
const TECH_COLUMN_COUNT = 24;
/** repeats so one loop-copy is always taller than the viewport — no blank gap before it wraps */
const TECH_FILL_REPEAT = 2;

function rotate<T>(arr: T[], n: number): T[] {
  const k = ((n % arr.length) + arr.length) % arr.length;
  return [...arr.slice(k), ...arr.slice(0, k)];
}

const TECH_COLUMNS = Array.from({ length: TECH_COLUMN_COUNT }, (_, col) => {
  // rotate (not partition) the full logo list per column — every column stays
  // fully populated no matter how many columns there are, just reordered.
  const unique = rotate(TECH_LOGOS, col * 5);
  const filled = Array.from({ length: TECH_FILL_REPEAT }, () => unique).flat();
  return [...filled, ...filled];
});

export default function CanvasEraser() {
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
  // Navy eraser runs on every device — mouse on desktop, finger drag on touch.
  // Only reduced-motion opts out entirely.
  const [eraser, setEraser] = useState(false);

  /* client-only mount + feature detect */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setSkip(true);
      return;
    }
    setEraser(true);

    // Preload the (17) unique logos before mounting anything — the marquee
    // renders ~800 duplicate <img> tags of them, so without this the layer
    // pops in mid-load and stutters as each one decodes.
    let cancelled = false;
    Promise.all(
      TECH_LOGOS.map(
        (logo) =>
          new Promise<void>((resolve) => {
            const img = new window.Image();
            img.onload = img.onerror = () => resolve();
            img.src = `/techstacksvg/${logo}.svg`;
          })
      )
    ).then(() => {
      if (!cancelled) setMounted(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  /* main effect — runs after portal mounts the canvas (desktop eraser only) */
  useEffect(() => {
    if (!mounted || skip || !eraser) return;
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

    /* erase a stroke from the last point to (cx, cy) */
    const eraseTo = (cx: number, cy: number) => {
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

    /* mouse (desktop) */
    const onMove = (e: MouseEvent) => eraseTo(e.clientX, e.clientY);

    /* touch (mobile) — passive so the page still scrolls while erasing.
       Start/end reset the anchor so a new touch never streaks a line
       across the screen from the previous finger position. */
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      s.touchX = t.clientX;
      s.touchY = t.clientY;
      s.active = true;
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) eraseTo(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      s.active = false;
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
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(s.raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", resize);
    };
  }, [mounted, skip, eraser]);

  if (skip || !mounted) return null;

  /* Portal renders directly into document.body — outside .portfolio-page
     stacking context so it doesn't conflict with the WebGL canvas. */
  return createPortal(
    <>
      <div className="eraser-techstack" aria-hidden="true">
        {TECH_COLUMNS.map((tiles, col) => (
          <div
            key={col}
            className={`eraser-techstack-col${col % 2 === 1 ? " eraser-techstack-col--reverse" : ""}`}
          >
            <div
              className="eraser-techstack-track"
              style={{ animationDuration: `${10 + (col % 4) * 2.5}s` }}
            >
              {tiles.map((logo, i) => (
                <div className="eraser-techstack-tile" key={`${logo}-${i}`}>
                  <img src={`/techstacksvg/${logo}.svg`} alt="" loading="eager" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {eraser && (
        <canvas ref={canvasRef} className="canvas-eraser" aria-hidden="true" />
      )}
    </>,
    document.body
  );
}
