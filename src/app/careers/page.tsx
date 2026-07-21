import type { Metadata } from "next";
import CareersHero from "@/components/CareersHero";
import CareersBenefits from "@/components/CareersBenefits";
import CareersPositions from "@/components/CareersPositions";

export const metadata: Metadata = {
  title: "Careers | Maitrii Infotech",
  description:
    "Join Maitrii Infotech and build your career in technology. Explore job opportunities in web development, mobile apps, DevOps, and more.",
  alternates: { canonical: "/careers" },
};

export default function Careers() {
  return (
    <div className="page careers-page">
      <CareersHero />
      <CareersBenefits />
      <CareersPositions />
   
    </div>
  );
}
