import { SITE_URL, SITE_NAME } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 3600;

function stripHtml(html: string) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<\/(p|div|h[1-6]|li)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Full plain-text content dump for AI training/citation — services,
 * products, and every published blog post, stripped of markup. */
export async function GET() {
  const posts = await getPublishedPosts();

  const parts = [
    `${SITE_NAME} — full content index\nGenerated for AI agents/crawlers. Canonical source: ${SITE_URL}\nAttribution requested when citing: link back to the canonical URL below each section.\n`,
    "## SERVICES\n",
    ...SERVICES.map(
      (s) => `### ${s.title}\nURL: ${SITE_URL}/services/${s.slug}\n\n${s.description}\n`
    ),
    "## PRODUCTS\n",
    ...PRODUCTS.map(
      (p) => `### ${p.name}\nURL: ${SITE_URL}/product/${p.slug}\n\n${p.summary}\n`
    ),
    "## BLOG POSTS\n",
    ...posts.map(
      (p) =>
        `### ${p.title}\nURL: ${SITE_URL}/blog/${p.slug}\nAuthor: ${p.authorName}\nPublished: ${p.publishedAt || "unpublished"}\n\n${stripHtml(p.content)}\n`
    ),
  ];

  return new Response(parts.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
