import type { Metadata } from "next";
import ServicesHero from "@/components/ServicesHero";
import ServicesOverview from "@/components/ServicesOverview";
import ServicesStack from "@/components/ServicesStack";
import ProcessFlow from "@/components/ProcessFlow";
import ServicesCTA from "@/components/ServicesCTA";

export const metadata: Metadata = {
  title: "IT Services | Web, Mobile, AI Development | Maitrii Infotech",
  description:
    "Professional IT services including MVP development, business automation, AI & machine learning, web and mobile development, LLM fine-tuning, Shopify, and UI/UX design.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <div className="page services-page">
      <ServicesHero />
      <ServicesOverview />
      <ServicesStack />
      <ProcessFlow />
    
      <ServicesCTA />
    </div>
  );
}
