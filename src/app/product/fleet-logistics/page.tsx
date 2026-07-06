import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import { PRODUCTS, getProductBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "Fleet & Logistics | Maitrii Infotech",
  description:
    "Real-time fleet intelligence — live GPS tracking, route optimization, and maintenance management for fleet operators.",
};

export default function FleetLogisticsPage() {
  const product = getProductBySlug("fleet-logistics")!;
  const others = PRODUCTS.filter((p) => p.slug !== "fleet-logistics");

  return (
    <div className="page product-detail-page">
      <ProductDetail product={product} others={others} />
    </div>
  );
}
