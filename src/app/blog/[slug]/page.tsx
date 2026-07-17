import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug, getRelatedPosts } from "@/lib/blog";
import { SITE_URL, buildBlogPostingJsonLd } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = post.coverImage ? `${SITE_URL}${post.coverImage}` : undefined;

  return {
    title,
    description,
    keywords: post.keywords.length > 0 ? post.keywords : undefined,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: image ? [{ url: image }] : undefined,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt || undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = buildBlogPostingJsonLd(post);
  const relatedPosts = await getRelatedPosts(post.slug, post.category, post.tags);

  return (
    <>
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-24">
      {/* Inline (not next/script) so JS-less crawlers still see it. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="mn rounded-full bg-maitrii-navy/[0.06] px-[0.525rem] py-[0.21rem] text-[0.7rem] text-maitrii-navy"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <h1 className="font-rader mt-[0.5em] text-[clamp(2rem,4vw,2.75rem)] font-bold leading-[1.15] text-maitrii-navy">
          {post.title}
        </h1>
        <p className="mn mt-3.5 text-maitrii-navy/55">
          {post.authorName}
          {post.authorDesignation && ` · ${post.authorDesignation}`}
          {post.publishedAt &&
            ` · ${new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}`}
        </p>
        {(post.authorLinkedin || post.authorX) && (
          <p className="mn mt-[0.4375rem] flex gap-3.5">
            {post.authorLinkedin && (
              <a href={post.authorLinkedin} target="_blank" rel="noopener noreferrer" className="text-maitrii-red">
                LinkedIn
              </a>
            )}
            {post.authorX && (
              <a href={post.authorX} target="_blank" rel="noopener noreferrer" className="text-maitrii-red">
                X
              </a>
            )}
          </p>
        )}
      </header>

      {post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverImage} alt={post.title} className="my-10 w-full rounded-3xl object-cover" />
      )}

      {/* raw Tiptap HTML — nested tags can't carry Tailwind classes, styled via .blog-content in portfolio.css (shared with the admin editor) */}
      <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>

    {relatedPosts.length > 0 && (
      <section className="mx-auto max-w-6xl px-6 pb-32">
        <h2 className="mn mb-[1.3125rem] text-maitrii-red">Related posts</h2>
        <div className="grid gap-8 [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))]">
          {relatedPosts.map((related) => (
            <Link
              key={related.slug}
              href={`/blog/${related.slug}`}
              className="flex flex-col overflow-hidden rounded-3xl border border-maitrii-navy/[0.08] bg-bg2 transition-[transform,box-shadow] duration-[350ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(11,20,40,0.12)]"
            >
              {related.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={related.coverImage} alt={related.title} className="block aspect-video w-full object-cover" />
              ) : (
                <div className="aspect-video w-full bg-gradient-navy" aria-hidden />
              )}
              <div className="flex flex-col gap-2 p-6">
                {related.publishedAt && (
                  <p className="mn text-maitrii-red">
                    {new Date(related.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                )}
                <h3 className="font-rader text-xl font-bold leading-tight text-maitrii-navy">{related.title}</h3>
                <p className="font-narrow text-[0.925rem] leading-normal text-maitrii-navy/65">{related.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    )}
    </>
  );
}
