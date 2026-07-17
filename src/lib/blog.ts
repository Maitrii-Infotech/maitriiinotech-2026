import { cache } from "react";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogPost from "@/models/MaitriiBlogPost";

export type PublicBlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
  keywords: string[];
  author: string;
  publishedAt: string | null;
  updatedAt: string | null;
};

type LeanBlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  tags?: string[];
  keywords?: string[];
  author?: string;
  publishedAt?: Date | null;
  updatedAt?: Date;
};

function toPublicPost(post: LeanBlogPost): PublicBlogPost {
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage || "",
    seoTitle: post.seoTitle || "",
    seoDescription: post.seoDescription || "",
    tags: post.tags || [],
    keywords: post.keywords || [],
    author: post.author || "Maitrii Infotech",
    publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString() : null,
    updatedAt: post.updatedAt ? new Date(post.updatedAt).toISOString() : null,
  };
}

/** Cached per-request so generateMetadata + the page body don't double-query Mongo. */
export const getPublishedPosts = cache(async (): Promise<PublicBlogPost[]> => {
  await dbConnect();
  const posts = await MaitriiBlogPost.find({ status: "published" })
    .sort({ publishedAt: -1 })
    .select(
      "title slug excerpt content coverImage seoTitle seoDescription tags keywords author publishedAt updatedAt"
    )
    .lean();
  return posts.map(toPublicPost);
});

export const getPublishedPostBySlug = cache(
  async (slug: string): Promise<PublicBlogPost | null> => {
    await dbConnect();
    const post = await MaitriiBlogPost.findOne({ slug, status: "published" }).lean();
    return post ? toPublicPost(post) : null;
  }
);
