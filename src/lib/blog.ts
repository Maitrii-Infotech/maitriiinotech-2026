import { unstable_cache } from "next/cache";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogPost from "@/models/MaitriiBlogPost";

/** Bust with revalidateTag(BLOG_CACHE_TAG) from the admin create/update/delete routes. */
export const BLOG_CACHE_TAG = "blog-posts";

export type PublicBlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  tags: string[];
  keywords: string[];
  authorName: string;
  authorEmail: string;
  authorDesignation: string;
  authorLinkedin: string;
  authorX: string;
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
    category: post.category || "",
    tags: post.tags || [],
    keywords: post.keywords || [],
    authorName: post.authorName || "Maitrii Infotech",
    authorEmail: post.authorEmail || "",
    authorDesignation: post.authorDesignation || "",
    authorLinkedin: post.authorLinkedin || "",
    authorX: post.authorX || "",
    publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString() : null,
    updatedAt: post.updatedAt ? new Date(post.updatedAt).toISOString() : null,
  };
}

const SELECT_FIELDS =
  "title slug excerpt content coverImage seoTitle seoDescription category tags keywords authorName authorEmail authorDesignation authorLinkedin authorX publishedAt updatedAt";

export const getPublishedPosts = unstable_cache(
  async (): Promise<PublicBlogPost[]> => {
    try {
      await dbConnect();
      const posts = await MaitriiBlogPost.find({ status: "published" })
        .sort({ publishedAt: -1 })
        .select(SELECT_FIELDS)
        .lean();
      return posts.map(toPublicPost);
    } catch (error) {
      console.error("Error fetching published posts:", error);
      return [];
    }
  },
  ["blog-published-posts"],
  { tags: [BLOG_CACHE_TAG] }
);

export const getPublishedPostBySlug = unstable_cache(
  async (slug: string): Promise<PublicBlogPost | null> => {
    try {
      await dbConnect();
      const post = await MaitriiBlogPost.findOne({ slug, status: "published" }).lean();
      return post ? toPublicPost(post) : null;
    } catch (error) {
      console.error("Error fetching published post by slug:", error);
      return null;
    }
  },
  ["blog-published-post-by-slug"],
  { tags: [BLOG_CACHE_TAG] }
);

/** Same category first, then shared tags, then just-recent — always tries to fill up to `limit`. */
export const getRelatedPosts = unstable_cache(
  async (currentSlug: string, category: string, tags: string[], limit = 3): Promise<PublicBlogPost[]> => {
    try {
      await dbConnect();
      const picked = new Map<string, PublicBlogPost>();

      if (category) {
        const byCategory = await MaitriiBlogPost.find({
          status: "published",
          slug: { $ne: currentSlug },
          category,
        })
          .sort({ publishedAt: -1 })
          .limit(limit)
          .select(SELECT_FIELDS)
          .lean();
        byCategory.forEach((p) => picked.set(p.slug, toPublicPost(p)));
      }

      if (picked.size < limit && tags.length > 0) {
        const byTags = await MaitriiBlogPost.find({
          status: "published",
          slug: { $ne: currentSlug, $nin: [...picked.keys()] },
          tags: { $in: tags },
        })
          .sort({ publishedAt: -1 })
          .limit(limit - picked.size)
          .select(SELECT_FIELDS)
          .lean();
        byTags.forEach((p) => picked.set(p.slug, toPublicPost(p)));
      }

      if (picked.size < limit) {
        const recent = await MaitriiBlogPost.find({
          status: "published",
          slug: { $ne: currentSlug, $nin: [...picked.keys()] },
        })
          .sort({ publishedAt: -1 })
          .limit(limit - picked.size)
          .select(SELECT_FIELDS)
          .lean();
        recent.forEach((p) => picked.set(p.slug, toPublicPost(p)));
      }

      return [...picked.values()];
    } catch (error) {
      console.error("Error fetching related posts:", error);
      return [];
    }
  },
  ["blog-related-posts"],
  { tags: [BLOG_CACHE_TAG] }
);
