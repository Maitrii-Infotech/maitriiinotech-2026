import type { Metadata } from "next";
import ProjectShowcase from "@/components/ProjectShowcase";
import ThreeBackground from "@/components/ThreeBackground";
import EraserCursor from "@/components/EraserCursor";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | Maitrii Infotech",
  description:
    "Explore Maitrii Infotech's portfolio of successful IT projects across web development, mobile apps, AI platforms, and enterprise software.",
};

export default function Portfolio() {
  return (
    <div className="page portfolio-page">
      {/* Vanta Clouds+Birds + blur-eraser reveal (all-in-one) */}
      <ThreeBackground />
      <EraserCursor />

      <ProjectShowcase />
    </div>
  );
}

