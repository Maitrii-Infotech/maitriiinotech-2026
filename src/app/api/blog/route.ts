import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/seo";
import { getPublishedPosts } from "@/lib/blog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 3600;

/** Public JSON list of published posts — AI agents prefer this over scraping
 * blog HTML. Open CORS since browser-based agents fetch it directly. */
export async function GET() {
  const posts = await getPublishedPosts();

  return NextResponse.json(
    {
      site: SITE_URL,
      count: posts.length,
      posts: posts.map((p) => ({
        slug: p.slug,
        url: `${SITE_URL}/blog/${p.slug}`,
        title: p.title,
        excerpt: p.excerpt,
        category: p.category,
        tags: p.tags,
        author: p.authorName,
        published_at: p.publishedAt,
        updated_at: p.updatedAt,
      })),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
