import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import SimpleHero from "@/components/SimpleHero";

export const metadata: Metadata = {
  title: "Our Products | Maitrii Infotech",
  description:
    "Explore FUNDFLICK, our Clinic Management System, and Fleet & Logistics platform — software products built and run by Maitrii Infotech.",
  alternates: { canonical: "/product" },
};

export default function ProductsPage() {
  return (
    <div className="page products-page">
      <SimpleHero
        badge="Our Products"
        heading="Software We Build & Run"
        subtext="Beyond client work, we design, build, and operate our own products — from fintech to healthcare to logistics."
      />

      <section className="prod-grid-section">
        <div className="prod-grid">
          {/* LeafSense AI is a confidential-client case study (reachable from
              its portfolio card), not one of "our products" — excluded here,
              matching the metadata description above which never lists it. */}
          {PRODUCTS.filter((product) => product.slug !== "leafsense").map((product) => (
            <Link
              href={`/product/${product.slug}`}
              className="prod-card"
              key={product.slug}
            >
              <span className="prod-card-icon">
                <product.icon aria-hidden />
              </span>
              <h2 className="font-rader">{product.name}</h2>
              <p className="font-narrow">{product.heroDescription}</p>
              <span className="mn prod-card-link">
                Explore
                <ArrowRight aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ai-cta">
        <div className="ai-cta-card animate-fade-up">
          <h2>Have a Product Idea?</h2>
          <p>
            We build, launch, and scale software products end-to-end —
            let&apos;s talk about yours.
          </p>
          <Link className="ai-cta-btn" href="/contact">
            Start a Conversation
            <ArrowRight className="ai-cta-btn-icon" />
          </Link>
        </div>
      </section>
    </div>
  );
}
