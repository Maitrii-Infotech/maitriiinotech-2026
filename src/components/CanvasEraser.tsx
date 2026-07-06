"use client";

import React, { useEffect, useRef, useCallback } from "react";

/* ──────────────────────────────────────────────────────────
   Canvas Eraser — Furrow-style reveal effect
   ──────────────────────────────────────────────────────────
   A solid-color canvas sits on top of content. When the user
   moves their mouse, the canvas erases in a round brush
   stroke, revealing the content underneath (scratch-card
   effect). Ported from awwwards-rebuilt-furrow-main and
   re-themed for Maitrii brand.
   ────────────────────────────────────────────────────────── */

interface CanvasEraserProps {
  /** CSS color for the opaque overlay. Defaults to maitrii-navy */
  background?: string;
  /** Brush size in pixels */
  brushSize?: number;
  /** Extra class for positioning */
  className?: string;
  /** Extra inline styles */
  style?: React.CSSProperties;
}

const CanvasEraserComponent = (
  {
    background = "#0B1428",
    brushSize = 100,
    className,
    style,
  }: CanvasEraserProps,
  ref: React.ForwardedRef<HTMLCanvasElement>
) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Merge forwarded ref
  const setRef = useCallback(
    (node: HTMLCanvasElement | null) => {
      (canvasRef as React.MutableRefObject<HTMLCanvasElement | null>).current =
        node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLCanvasElement | null>).current = node;
    },
    [ref]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Skip on touch/mobile for better UX
    if (window.matchMedia("(pointer: coarse)").matches) {
      canvas.style.display = "none";
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /* ── Sizing ────────────────────────────────────────── */
    const dpr = window.devicePixelRatio || 1;
    const parent = canvas.parentElement;
    const rect = parent
      ? parent.getBoundingClientRect()
      : canvas.getBoundingClientRect();
    const w = rect.width * dpr;
    const h = rect.height * dpr;

    canvas.width = w;
    canvas.height = h;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    // Fill with the brand color
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);

    // Switch to eraser mode
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = brushSize * dpr;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let touchX = 0;
    let touchY = 0;
    let isDrawing = false;

    const getCoords = (e: MouseEvent) => {
      const canvasRect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - canvasRect.left) * dpr,
        y: (e.clientY - canvasRect.top) * dpr,
      };
    };

    const onMouseEnter = (e: MouseEvent) => {
      const { x, y } = getCoords(e);
      touchX = x;
      touchY = y;
      isDrawing = true;

      // Initial dot
      ctx.beginPath();
      ctx.moveTo(x - 1, y);
      ctx.lineTo(x, y);
      ctx.stroke();

      canvas.addEventListener("mousemove", onMouseMove);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDrawing) return;
      const { x, y } = getCoords(e);

      ctx.beginPath();
      ctx.moveTo(touchX, touchY);
      ctx.lineTo(x, y);
      ctx.stroke();

      touchX = x;
      touchY = y;
    };

    const onMouseLeave = () => {
      isDrawing = false;
      canvas.removeEventListener("mousemove", onMouseMove);
    };

    canvas.addEventListener("mouseenter", onMouseEnter);
    canvas.addEventListener("mouseleave", onMouseLeave);

    /* ── Resize handler ────────────────────────────────── */
    const handleResize = () => {
      const newRect = parent
        ? parent.getBoundingClientRect()
        : canvas.getBoundingClientRect();
      const nw = newRect.width * dpr;
      const nh = newRect.height * dpr;

      canvas.width = nw;
      canvas.height = nh;
      canvas.style.width = `${newRect.width}px`;
      canvas.style.height = `${newRect.height}px`;

      ctx.fillStyle = background;
      ctx.fillRect(0, 0, nw, nh);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = brushSize * dpr;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };

    window.addEventListener("resize", handleResize);

    return () => {
      canvas.removeEventListener("mouseenter", onMouseEnter);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [background, brushSize]);

  return (
    <canvas
      ref={setRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 2,
        cursor: "none",
        ...style,
      }}
    />
  );
};

const CanvasEraser = React.forwardRef(CanvasEraserComponent);
CanvasEraser.displayName = "CanvasEraser";
export default CanvasEraser;
