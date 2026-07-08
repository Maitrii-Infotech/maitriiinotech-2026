"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const SPLINE_SCENE =
  process.env.NEXT_PUBLIC_SPLINE_NEXBOT_SCENE?.trim() ||
  "https://prod.spline.design/1A0JCcqjtPoWxcgu/scene.splinecode";

// Hook context before component mount to intercept WebGL requests for context sharing.
if (typeof window !== "undefined") {
  const originalGetContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (
    this: HTMLCanvasElement,
    type: string,
    attributes?: unknown,
  ) {
    const getContext = originalGetContext as (
      contextId: string,
      options?: unknown,
    ) => RenderingContext | null;

    if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
      return getContext.call(this, type, {
        ...(attributes as object),
        preserveDrawingBuffer: true,
      });
    }
    return getContext.call(this, type, attributes);
  } as typeof HTMLCanvasElement.prototype.getContext;
}

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="spline-hero__loader" aria-hidden style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span className="spline-hero__loader-ring" />
    </div>
  ),
});

const BRUSH_SIZE = 120;
const HEAL_ALPHA = 0.015;
const MASK_SCALE = 0.25;

export default function SplineRobotBackground() {
  const splineParentRef = useRef<HTMLDivElement>(null);
  const frostRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const canvas = frostRef.current;
    const splineParent = splineParentRef.current;
    if (!canvas || !splineParent) return;

    /* ── 1. Create Static Noise Grain Pattern ── */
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
      data[i + 3] = 16; // Subtle 6% opacity noise
    }
    nctx.putImageData(imgData, 0, 0);

    /* ── 2. Masking & Compositor Canvases ── */
    const ctx = canvas.getContext("2d")!;
    const maskCanvas = document.createElement("canvas");
    const mctx = maskCanvas.getContext("2d")!;

    let dpr = 1;
    let w = 0, h = 0;
    let mw = 0, mh = 0;
    let touchX = 0, touchY = 0;
    let active = false;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Output Canvas Resize
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Mask Canvas Resize
      mw = Math.ceil(w * MASK_SCALE);
      mh = Math.ceil(h * MASK_SCALE);
      maskCanvas.width = mw;
      maskCanvas.height = mh;

      mctx.fillStyle = "white";
      mctx.fillRect(0, 0, mw, mh);
    };
    resize();

    /* ── 3. Mouse Interaction ── */
    const scaledBrush = BRUSH_SIZE * MASK_SCALE;

    const onMouseMove = (e: MouseEvent) => {
      const cx = e.clientX * MASK_SCALE;
      const cy = e.clientY * MASK_SCALE;

      if (!active) {
        touchX = cx;
        touchY = cy;
        active = true;
      }

      // Erase blur (draw transparent)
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

    /* ── 4. Render Loop ── */
    let raf = 0;
    let cancelled = false;

    const loop = () => {
      if (cancelled) return;
      raf = requestAnimationFrame(loop);

      const splineCanvas = splineParent.querySelector("canvas");
      if (!splineCanvas) return;

      // A. Heal mask
      mctx.globalCompositeOperation = "source-over";
      mctx.fillStyle = `rgba(255, 255, 255, ${HEAL_ALPHA})`;
      mctx.fillRect(0, 0, mw, mh);

      // B. Clear output compositor
      ctx.clearRect(0, 0, w, h);

      // C. Draw blurred Spline output
      ctx.globalCompositeOperation = "source-over";
      (ctx as any).filter = "blur(24px)";
      ctx.drawImage(splineCanvas, 0, 0, w, h);

      // D. Draw noise pattern
      (ctx as any).filter = "none";
      const pattern = ctx.createPattern(noiseCanvas, "repeat");
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, w, h);
      }

      // E. Mask out erased trail to show sharp Spline robot
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(maskCanvas, 0, 0, w, h);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", resize);

    /* ── 5. Cleanup ── */
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      {/* NEXBOT Spline layer — fixed behind portfolio content */}
      <div
        ref={splineParentRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#0B1428",
          overflow: "hidden",
          pointerEvents: "none",
        }}
        className="spline-background"
        aria-hidden="true"
      >
        <div
          className="spline-embed"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: "100vw",
            height: "100vh",
            maxWidth: "1200px",
          }}
        >
          <Spline scene={SPLINE_SCENE} className="h-full w-full" />
        </div>
      </div>

      {/* Compositor Canvas for frosted-glass overlay */}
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

      {/* Red Cursor Follow Element */}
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
