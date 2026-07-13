import { Coffee, GraduationCap, Heart, Zap, Users, Briefcase } from "lucide-react";
import FeatureCardGrid from "@/components/FeatureCardGrid";

const BENEFITS = [
  {
    icon: Coffee,
    title: "Flexible Work",
    description: "Remote-friendly with flexible hours that fit your life.",
  },
  {
    icon: GraduationCap,
    title: "Learning Budget",
    description: "Annual budget for courses & certifications to grow your skills.",
  },
  {
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive coverage for you and your family.",
  },
  {
    icon: Zap,
    title: "Fast Growth",
    description: "Clear career progression paths as you level up.",
  },
  {
    icon: Users,
    title: "Great Team",
    description: "Collaborate with talented, supportive peers every day.",
  },
  {
    icon: Briefcase,
    title: "Exciting Projects",
    description: "Work on diverse, high-impact projects that matter.",
  },
];

/** "Benefits & Perks" grid for the Careers page. */
export default function CareersBenefits() {
  return (
    <FeatureCardGrid
      sectionClassName="ai-services"
      gridClassName="ai-services-grid"
      cardClassName="ai-service-card"
      eyebrow="Why Join Us"
      heading="Benefits & Perks"
      items={BENEFITS}
    />
  );
}
