import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import ConsultButton from "@/components/ConsultButton";
import SimpleHero from "@/components/SimpleHero";
import Faq, { type FaqItem } from "@/components/Faq";
import WhyChooseUs, { type Reason } from "@/components/WhyChooseUs";

/**
 * Shared "our products" detail template — server-rendered, no scroll
 * animation. Reused by every /product/[name]/page.tsx with per-product data.
 */
export default function ProductDetail({
  product,
  others,
  faq,
  reasons,
  whyEyebrow,
  whyTitle,
  whySubtitle,
  afterFeatures,
}: {
  product: Product;
  others: Product[];
  faq?: FaqItem[];
  reasons?: Reason[];
  whyEyebrow?: string;
  whyTitle?: React.ReactNode;
  whySubtitle?: string;
  afterFeatures?: React.ReactNode;
}) {
  return (
    <>
      <SimpleHero badge={product.badge} heading={product.name} subtext={product.heroDescription}>
        <div className="prod-hero-actions">
          <ConsultButton variant="hero" label="Request Demo ↗" />
          {product.externalUrl ? (
            <a
              href={product.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="prod-outline-btn"
            >
              {product.externalLabel}
              <ArrowUpRight aria-hidden />
            </a>
          ) : (
            <Link href="/product" className="prod-outline-btn">
              Explore Other Products
            </Link>
          )}
        </div>
      </SimpleHero>

      <section className="prod-showcase">
        <div className="prod-showcase-card">
          <div className="prod-showcase-grid">
            <div>
              <p className="prod-showcase-summary font-narrow">{product.summary}</p>
              <div className="svcd-tags">
                {product.tags.map((tag) => (
                  <span className="mn svcd-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="prod-visual">
              {product.media?.type === "video" ? (
                <video
                  className="prod-visual-media"
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                >
                  <source src={product.media.src} type="video/mp4" />
                </video>
              ) : product.media?.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="prod-visual-media prod-visual-media--image"
                  src={product.media.src}
                  alt={product.media.alt}
                />
              ) : (
                <div className="prod-visual-fallback" aria-hidden>
                  <product.icon />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="prod-features">
        <div className="prod-features-head">
          <h2 className="font-rader">Everything You Need to Succeed</h2>
          <p className="font-narrow">
            {product.name} comes packed with powerful features designed to
            streamline your operations.
          </p>
        </div>

        <div className="ai-services-grid">
          {product.features.map((feature) => (
            <div className="ai-service-card" key={feature.title}>
              <span className="ai-card-icon">
                <feature.icon aria-hidden />
              </span>
              <h3 className="font-rader">{feature.title}</h3>
              <p className="font-narrow">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {afterFeatures}

      {/* Why Choose Us Section */}
      {reasons && (
        <WhyChooseUs
          eyebrow={whyEyebrow}
          title={whyTitle}
          subtitle={whySubtitle}
          reasons={reasons}
        />
      )}

      {/* FAQ Section */}
      {faq && (
        <Faq
          items={faq}
          theme={{
            eyebrowText: "text-maitrii-red",
            eyebrowBg: "bg-maitrii-red/10",
            titleText: "text-maitrii-navy",
            questionText: "text-maitrii-navy",
            answerText: "text-maitrii-navy/80",
            border: "border-black/5",
            accentHover: "hover:text-maitrii-red",
          }}
        />
      )}

      <section className="svcd-related">
        <h2 className="mn svcd-related-label">Explore other products</h2>
        <div className="prod-related-list">
          {others.map((o) => (
            <Link href={`/product/${o.slug}`} className="svcd-related-item" key={o.slug}>
              <o.icon aria-hidden />
              <span>{o.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ai-cta">
        <div className="ai-cta-card animate-fade-up">
          <h2>{product.ctaTitle}</h2>
          <p>{product.ctaDescription}</p>
          <Link className="ai-cta-btn" href="/contact">
            Get Started Today
            <ArrowRight className="ai-cta-btn-icon" />
          </Link>
        </div>
      </section>
    </>
  );
}

