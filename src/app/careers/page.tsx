import type { Metadata } from "next";
import CareersHero from "@/components/CareersHero";
import CareersBenefits from "@/components/CareersBenefits";
import CareersPositions from "@/components/CareersPositions";
import CareersCTA from "@/components/CareersCTA";

export const metadata: Metadata = {
  title: "Careers | Maitrii Infotech",
  description:
    "Join Maitrii Infotech and build your career in technology. Explore job opportunities in web development, mobile apps, DevOps, and more.",
};

export default function Careers() {
  return (
    <div className="page careers-page">
      <CareersHero />
      <CareersBenefits />
      <CareersPositions />
      <CareersCTA />
    </div>
  );
}
