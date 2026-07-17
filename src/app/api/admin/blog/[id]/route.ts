import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { revalidateTag, revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogPost from "@/models/MaitriiBlogPost";
import { slugify } from "@/lib/slugify";
import { resolveChunkedContent } from "@/lib/blogContentChunks";
import { BLOG_CACHE_TAG } from "@/lib/blog";

export const runtime = "nodejs";

const MAX_LINE = 300;
const MAX_TEXT = 2000;
// Large posts arrive pre-assembled from chunked uploads (see content-chunk
// route) — stay well under Mongo's 16MB document cap with room for other fields.
const MAX_CONTENT = 10 * 1024 * 1024;

function sanitizeLine(value: unknown, maxLen = MAX_LINE): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function sanitizeText(value: unknown, maxLen = MAX_TEXT): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((t): t is string => typeof t === "string")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 20);
}

function toPostJson(post: {
  _id: unknown;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  status: string;
  seoTitle?: string;
  seoDescription?: string;
  category?: string;
  tags?: string[];
  keywords?: string[];
  authorName?: string;
  authorEmail?: string;
  authorDesignation?: string;
  authorLinkedin?: string;
  authorX?: string;
  publishedAt?: Date | null;
  updatedAt?: Date;
  createdAt?: Date;
}) {
  return {
    id: String(post._id),
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage || "",
    status: post.status,
    seoTitle: post.seoTitle || "",
    seoDescription: post.seoDescription || "",
    category: post.category || "",
    tags: post.tags || [],
    keywords: post.keywords || [],
    authorName: post.authorName || "",
    authorEmail: post.authorEmail || "",
    authorDesignation: post.authorDesignation || "",
    authorLinkedin: post.authorLinkedin || "",
    authorX: post.authorX || "",
    publishedAt: post.publishedAt ? post.publishedAt.toISOString() : null,
    updatedAt: post.updatedAt ? post.updatedAt.toISOString() : null,
    createdAt: post.createdAt ? post.createdAt.toISOString() : null,
  };
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid post id" }, { status: 400 });
  }

  await dbConnect();
  const post = await MaitriiBlogPost.findById(id).lean();
  if (!post) {
    return NextResponse.json({ ok: false, error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, post: toPostJson(post) });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid post id" }, { status: 400 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  let rawContent: string;
  if (typeof body.contentUploadId === "string" && body.contentUploadId) {
    const assembled = await resolveChunkedContent(body.contentUploadId);
    if (assembled === null) {
      return NextResponse.json(
        { ok: false, error: "Content upload not found or expired — please try saving again" },
        { status: 400 }
      );
    }
    rawContent = assembled;
  } else {
    rawContent = typeof body.content === "string" ? body.content : "";
  }

  const title = sanitizeLine(body.title);
  const excerpt = sanitizeText(body.excerpt, 500);
  const content = sanitizeText(rawContent, MAX_CONTENT);
  const coverImage = sanitizeLine(body.coverImage, 300);
  const seoTitle = sanitizeLine(body.seoTitle, 70);
  const seoDescription = sanitizeText(body.seoDescription, 160);
  const category = sanitizeLine(body.category, 100);
  const authorName = sanitizeLine(body.authorName, 100) || "Maitrii Infotech";
  const authorEmail = sanitizeLine(body.authorEmail, 200);
  const authorDesignation = sanitizeLine(body.authorDesignation, 100);
  const authorLinkedin = sanitizeLine(body.authorLinkedin, 300);
  const authorX = sanitizeLine(body.authorX, 300);
  const tags = sanitizeTags(body.tags);
  const keywords = sanitizeTags(body.keywords);
  const status = body.status === "published" ? "published" : "draft";

  if (!title || !excerpt || !content) {
    return NextResponse.json(
      { ok: false, error: "Title, excerpt, and content are required" },
      { status: 400 }
    );
  }

  const slugInput = sanitizeLine(body.slug, 100);
  const slug = slugify(slugInput || title);
  if (!slug) {
    return NextResponse.json({ ok: false, error: "Could not derive a slug from the title" }, { status: 400 });
  }

  await dbConnect();

  const existing = await MaitriiBlogPost.findById(id).lean();
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Post not found" }, { status: 404 });
  }

  if (slug !== existing.slug) {
    const slugTaken = await MaitriiBlogPost.findOne({ slug, _id: { $ne: id } }).lean();
    if (slugTaken) {
      return NextResponse.json({ ok: false, error: "That slug is already in use" }, { status: 409 });
    }
  }

  const publishedAt =
    status === "published" ? existing.publishedAt || new Date() : existing.publishedAt || null;

  const post = await MaitriiBlogPost.findByIdAndUpdate(
    id,
    {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      status,
      seoTitle,
      seoDescription,
      category,
      tags,
      keywords,
      authorName,
      authorEmail,
      authorDesignation,
      authorLinkedin,
      authorX,
      publishedAt,
    },
    { new: true }
  ).lean();

  if (!post) {
    return NextResponse.json({ ok: false, error: "Post not found" }, { status: 404 });
  }

  revalidateTag(BLOG_CACHE_TAG, { expire: 0 });
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  if (existing.slug !== slug) revalidatePath(`/blog/${existing.slug}`);

  return NextResponse.json({ ok: true, post: toPostJson(post) });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid post id" }, { status: 400 });
  }

  await dbConnect();
  const post = await MaitriiBlogPost.findByIdAndDelete(id).lean();
  if (!post) {
    return NextResponse.json({ ok: false, error: "Post not found" }, { status: 404 });
  }

  revalidateTag(BLOG_CACHE_TAG, { expire: 0 });
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);

  return NextResponse.json({ ok: true });
}
