import type { Metadata } from "next";
import ProjectShowcase from "@/components/ProjectShowcase";
import SplineRobotBackground from "@/components/SplineRobotBackground";
import CanvasEraser from "@/components/CanvasEraser"; // ← video eraser (toggle)
import EraserCursor from "@/components/EraserCursor"; // ← red cursor dot

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | Maitrii Infotech",
  description:
    "Explore Maitrii Infotech's portfolio of successful IT projects across web development, mobile apps, AI platforms, and enterprise software.",
};

export default function Portfolio() {
  return (
    <div className="page portfolio-page">
      {/* ── NEXBOT SPLINE BACKGROUND (frost eraser + sharp reveal) ── */}
      <SplineRobotBackground />

      {/* ── VIDEO ERASER ── uncomment to restore ───────────────── */}
      {/* <CanvasEraser /> */}
      {/* <EraserCursor /> */}

      <ProjectShowcase />
    </div>
  );
}
