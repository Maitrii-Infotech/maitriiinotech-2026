import { Zap, BarChart3, MessageSquare, Rocket } from "lucide-react";
import FeatureCardGrid from "@/components/FeatureCardGrid";

const BENEFITS = [
  {
    icon: Zap,
    title: "Automate & Accelerate",
    description:
      "Streamline workflows and free up valuable time. Automate repetitive tasks so your team can focus on innovation.",
  },
  {
    icon: BarChart3,
    title: "Decide Smarter",
    description:
      "Turn data into powerful, real-time insights. Empower every decision with AI-driven analytics that never sleep.",
  },
  {
    icon: MessageSquare,
    title: "Delight Customers",
    description:
      "Personalize experiences like never before. Engage customers instantly with intelligent, human-like interactions.",
  },
  {
    icon: Rocket,
    title: "Scale Without Limits",
    description:
      "Grow faster while reducing costs and errors. Build systems that adapt and expand effortlessly as you do.",
  },
];

/** "Transform Your Business with AI" benefits grid. */
export default function AIBenefits() {
  return (
    <FeatureCardGrid
      sectionClassName="ai-benefits"
      gridClassName="ai-benefits-grid"
      cardClassName="ai-benefit-card"
      eyebrow="Why AI?"
      heading="Transform Your Business with AI"
      items={BENEFITS}
    />
  );
}
