import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import { PRODUCTS, getProductBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "Clinic Management System | Maitrii Infotech",
  description:
    "A doctor, appointment, and patient management platform built to keep clinics and multi-branch practices running smoothly.",
};

export default function ClinicPage() {
  const product = getProductBySlug("clinic")!;
  const others = PRODUCTS.filter((p) => p.slug !== "clinic");

  return (
    <div className="page product-detail-page">
      <ProductDetail product={product} others={others} />
    </div>
  );
}
