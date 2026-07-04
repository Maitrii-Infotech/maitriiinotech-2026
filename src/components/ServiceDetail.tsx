import Link from "next/link";
import { Check, ArrowLeft } from "lucide-react";
import type { Service } from "@/data/services";
import { techIconMap } from "@/components/TechIcons";

export default function ServiceDetail({
  service,
  others,
}: {
  service: Service;
  others: Service[];
}) {
  return (
    <>
      <section className="svcd-hero">
        <Link href="/services" className="svcd-back">
          <ArrowLeft />
          All Services
        </Link>
        <span className="svcd-icon">
          <service.icon />
        </span>
        <h1>{service.title}</h1>
        <p>{service.description}</p>
      </section>

      <section className="svcd-body">
        <div className="svcd-grid">
          <div className="svcd-block">
            <h2 className="mn svcd-block-label">What&apos;s included</h2>
            <div className="svcd-feature-list">
              {service.features.map((feature) => (
                <div className="svcd-feature" key={feature}>
                  <Check aria-hidden />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="svcd-block">
            <h2 className="mn svcd-block-label">Tech we use</h2>
            <div className="svcd-tags">
              {service.technologies.map((tech) => {
                const TechIcon = techIconMap[tech];
                return (
                  <span className="mn svcd-tag" key={tech}>
                    {TechIcon && <TechIcon className="svcd-tag-icon" aria-hidden />}
                    {tech}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="svcd-related">
        <h2 className="mn svcd-related-label">Explore other services</h2>
        <div className="svcd-related-list">
          {others.map((o) => (
            <Link href={`/services/${o.slug}`} className="svcd-related-item" key={o.slug}>
              <o.icon aria-hidden />
              <span>{o.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
