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
    <article className="blog-article">
      {/* Inline (not next/script) so JS-less crawlers still see it. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="blog-article-header">
        {post.tags.length > 0 && (
          <div className="blog-card-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="mn blog-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        <h1 className="font-rader">{post.title}</h1>
        <p className="mn blog-article-meta">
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
          <p className="mn blog-article-author-links">
            {post.authorLinkedin && (
              <a href={post.authorLinkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {post.authorX && (
              <a href={post.authorX} target="_blank" rel="noopener noreferrer">
                X
              </a>
            )}
          </p>
        )}
      </header>

      {post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverImage} alt={post.title} className="blog-article-cover" />
      )}

      <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>

    {relatedPosts.length > 0 && (
      <section className="blog-related">
        <h2 className="mn blog-related-heading">Related posts</h2>
        <div className="blog-grid">
          {relatedPosts.map((related) => (
            <Link key={related.slug} href={`/blog/${related.slug}`} className="blog-card">
              {related.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={related.coverImage} alt={related.title} className="blog-card-img" />
              ) : (
                <div className="blog-card-img blog-card-img--empty" aria-hidden />
              )}
              <div className="blog-card-body">
                {related.publishedAt && (
                  <p className="mn blog-card-date">
                    {new Date(related.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                )}
                <h3 className="font-rader">{related.title}</h3>
                <p className="blog-card-excerpt font-narrow">{related.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    )}
    </>
  );
}
