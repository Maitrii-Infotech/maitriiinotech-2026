"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Custom cursor dot that provides visual feedback for the eraser effect.
 * Coral-red filled circle (36 px) that follows the mouse via transform.
 *
 * Renders via portal on document.body — same as CanvasEraser — so it
 * sits at z-index: 9999 above everything.
 *
 * Hidden on touch devices / no fine pointer.
 */

export default function EraserCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || reduce) {
      setSkip(true);
      return;
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || skip) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mounted, skip]);

  if (skip || !mounted) return null;

  return createPortal(
    <div ref={ref} className="eraser-cursor" aria-hidden="true" />,
    document.body
  );
}
