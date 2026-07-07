import type { Metadata } from "next";
import SpotlightGallery from "@/components/SpotlightGallery";
import ProjectShowcase from "@/components/ProjectShowcase";
import Testimonials from "@/components/Testimonials";
import PortfolioCTA from "@/components/PortfolioCTA";
import CanvasEraser from "@/components/CanvasEraser";
import EraserCursor from "@/components/EraserCursor";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | Maitrii Infotech",
  description:
    "Explore Maitrii Infotech's portfolio of successful IT projects across web development, mobile apps, AI platforms, and enterprise software.",
};

export default function Portfolio() {
  return (
    <div className="page portfolio-page">
      <CanvasEraser />
      <EraserCursor />
      {/* <SpotlightGallery /> */}
      <ProjectShowcase />
      {/* <Testimonials />
      <PortfolioCTA /> */}
    </div>
  );
}
