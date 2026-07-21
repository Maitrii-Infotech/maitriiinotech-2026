import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { SITE_URL } from "@/lib/seo";
import { getPublishedPosts } from "@/lib/blog";

const STATIC_ROUTES = [
  "",
  "/about",
  "/about/utkarsh-goyal",
  "/services",
  "/product",
  "/product/gardengenai",
  "/portfolio",
  "/team",
  "/careers",
  "/contact",
  "/do-i-need-ai",
  "/blog",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const now = new Date();

  const routes = [
    ...STATIC_ROUTES,
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PRODUCTS.map((p) => `/product/${p.slug}`),
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt ? new Date(post.updatedAt) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
