import { Brain, FileText, Eye, Sparkles, Layers, TrendingUp } from "lucide-react";
import FeatureCardGrid from "@/components/FeatureCardGrid";

const SERVICES = [
  {
    icon: Brain,
    title: "Machine Learning",
    description:
      "Smarter algorithms, sharper insights. ML solutions that give your business an edge in decision-making and automation.",
  },
  {
    icon: FileText,
    title: "Natural Language Processing",
    description:
      "Turn raw text into business gold, with advanced NLP models that understand, process, and respond like a pro.",
  },
  {
    icon: Eye,
    title: "Computer Vision Models",
    description:
      "From pixels to patterns, AI-powered vision that detects, tracks, and optimizes with highest precision.",
  },
  {
    icon: Sparkles,
    title: "Generative Models",
    description:
      "AI that creates, innovates, and automates, because why settle for average when you can deliver excellence.",
  },
  {
    icon: Layers,
    title: "Deep Learning",
    description:
      "Neural networks that think deep so your business doesn't have to. Gain complex AI-driven intelligence.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description:
      "No more gut feel, reliable and accurate data-backed predictions that help you stay five steps ahead in the game.",
  },
];

/** "Our AI Services" — service capability grid. */
export default function AIServices() {
  return (
    <FeatureCardGrid
      sectionClassName="ai-services"
      gridClassName="ai-services-grid"
      cardClassName="ai-service-card"
      eyebrow="Our AI Services"
      heading="Let Your Creativity Flow"
      description="Our AI development service takes care of the rest"
      items={SERVICES}
    />
  );
}
