import { NextRequest, NextResponse } from "next/server";
import { SITE_URL } from "@/lib/seo";
import { getPublishedPostBySlug } from "@/lib/blog";

export const runtime = "nodejs";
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
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Public JSON for one post — `content_text` is the field AI agents want
 * (plain text, no markup to strip themselves). Open CORS. */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  return NextResponse.json(
    {
      slug: post.slug,
      url: `${SITE_URL}/blog/${post.slug}`,
      title: post.title,
      excerpt: post.excerpt,
      content_html: post.content,
      content_text: stripHtml(post.content),
      category: post.category,
      tags: post.tags,
      keywords: post.keywords,
      author: {
        name: post.authorName,
        designation: post.authorDesignation,
        linkedin: post.authorLinkedin || undefined,
        x: post.authorX || undefined,
      },
      published_at: post.publishedAt,
      updated_at: post.updatedAt,
      seo: { canonical: `${SITE_URL}/blog/${post.slug}` },
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
