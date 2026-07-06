import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import { PRODUCTS, getProductBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "FUNDFLICK | Smart Financial Management | Maitrii Infotech",
  description:
    "FUNDFLICK is our cutting-edge financial management platform — smart fund management, real-time analytics, and bank-grade security for modern businesses.",
};

export default function FundflickPage() {
  const product = getProductBySlug("fundflick")!;
  const others = PRODUCTS.filter((p) => p.slug !== "fundflick");

  return (
    <div className="page product-detail-page">
      <ProductDetail product={product} others={others} />
    </div>
  );
}
