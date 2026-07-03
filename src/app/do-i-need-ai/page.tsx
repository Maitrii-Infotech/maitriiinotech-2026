import type { Metadata } from "next";
import ThreeBlobScene from "@/components/ThreeBlobScene";
import AIHero from "@/components/AIHero";
import AIBenefits from "@/components/AIBenefits";
import AIServices from "@/components/AIServices";
import Testimonials from "@/components/Testimonials";
import AICTA from "@/components/AICTA";

export const metadata: Metadata = {
  title: "Do I Need AI? | Maitrii Infotech",
  description:
    "Discover how AI can transform your business. From machine learning to predictive analytics, explore Maitrii Infotech's AI development services for automation, smarter decisions, and growth.",
};

export default function DoINeedAI() {
  return (
    <div className="page ai-page">
      <ThreeBlobScene />
      <AIHero />
      <AIBenefits />
      <AIServices />
      <Testimonials />
      <AICTA />
    </div>
  );
}
