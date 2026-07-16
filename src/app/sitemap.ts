import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";

const SITE_URL = "https://maitrii.vercel.app";

const STATIC_ROUTES = [
  "",
  "/about",
  "/services",
  "/product",
  "/portfolio",
  "/team",
  "/careers",
  "/contact",
  "/do-i-need-ai",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...STATIC_ROUTES,
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PRODUCTS.map((p) => `/product/${p.slug}`),
  ];

  const now = new Date();

  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
