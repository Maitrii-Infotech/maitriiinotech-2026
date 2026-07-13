import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type FeatureCardItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type FeatureCardGridProps = {
  eyebrow: string;
  heading: ReactNode;
  description?: ReactNode;
  items: FeatureCardItem[];
  /** "ai-services" | "ai-benefits" — controls section background/spacing. */
  sectionClassName: string;
  /** "ai-services-grid" (3-col) | "ai-benefits-grid" (4-col). */
  gridClassName: string;
  /** "ai-service-card" | "ai-benefit-card". */
  cardClassName: string;
  /** Extra modifier appended to .ai-section-header, e.g. a width override. */
  headerClassName?: string;
};

/** Shared icon-card grid — powers the AI services/benefits, "What We Do", and careers-benefits sections. */
export default function FeatureCardGrid({
  eyebrow,
  heading,
  description,
  items,
  sectionClassName,
  gridClassName,
  cardClassName,
  headerClassName,
}: FeatureCardGridProps) {
  return (
    <section className={sectionClassName}>
      <div className={`ai-section-header${headerClassName ? ` ${headerClassName}` : ""} animate-fade-up`}>
        <span className="mn ai-section-badge">
          <span className="ai-section-dot animate-pulse" />
          {eyebrow}
        </span>
        <h2>{heading}</h2>
        {description && <p>{description}</p>}
      </div>

      <div className={gridClassName}>
        {items.map((item, index) => (
          <div
            className={`${cardClassName} animate-fade-up`}
            key={item.title}
            style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
          >
            <div className="ai-card-icon">
              <item.icon />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
