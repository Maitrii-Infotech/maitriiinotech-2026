import { ABOUT_VALUES } from "@/data/about";
import FeatureCardGrid from "@/components/FeatureCardGrid";

/** "Principles That Guide Us" — 4-card value grid, using the reusable FeatureCardGrid. */
export default function AboutValues() {
  return (
    <FeatureCardGrid
      sectionClassName="ai-services"
      gridClassName="ai-services-grid"
      cardClassName="ai-service-card"
      eyebrow="Our Values"
      heading="Principles That Guide Us"
      items={ABOUT_VALUES}
    />
  );
}
