"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const SPLINE_SCENE =
  process.env.NEXT_PUBLIC_SPLINE_NEXBOT_SCENE?.trim() ||
  "https://prod.spline.design/1A0JCcqjtPoWxcgu/scene.splinecode";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div
      className="spline-hero__loader"
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span className="spline-hero__loader-ring" />
    </div>
  ),
});

/**
 * SplineRobotBackground — fixed Spline 3D scene with a light frosted blur
 * overlay. No mouse eraser interaction — just a clean, subtle blurred
 * background that lets the ProjectShowcase cards shine.
 */
export default function SplineRobotBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  /* ── Register Spline asset Service Worker for browser caching ── */
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/spline-sw.js", { scope: "/" })
        .catch(() => {
          /* SW registration failed — Spline still works, just no cache */
        });
    }
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Spline 3D layer — fixed behind portfolio content */}
      <div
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

      {/* Light frosted blur overlay — CSS only, no canvas */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          backgroundColor: "rgba(11, 20, 40, 0.25)",
        }}
        aria-hidden="true"
      />
    </>
  );
}
