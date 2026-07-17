import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/blog";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description: `Insights, updates, and engineering notes from ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: activeCategory } = await searchParams;
  const posts = await getPublishedPosts();

  const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))].sort();
  const filteredPosts = activeCategory
    ? posts.filter((p) => p.category === activeCategory)
    : posts;

  return (
    <div className="blog-page">
      <section className="blog-hero">
        <p className="mn blog-eyebrow">( Blog )</p>
        <h1 className="font-rader">Insights &amp; updates</h1>
        <p className="blog-hero-sub font-narrow">
          Notes on product, engineering, and everything we&apos;re building at Maitrii Infotech.
        </p>
      </section>

      {categories.length > 0 && (
        <div className="blog-filter-bar">
          <Link
            href="/blog"
            className={`mn blog-filter-pill${!activeCategory ? " blog-filter-pill--active" : ""}`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/blog?category=${encodeURIComponent(cat)}`}
              className={`mn blog-filter-pill${activeCategory === cat ? " blog-filter-pill--active" : ""}`}
            >
              {cat}
            </Link>
          ))}
        </div>
      )}

      {filteredPosts.length === 0 ? (
        <p className="blog-empty font-narrow">
          {activeCategory ? `No posts in "${activeCategory}" yet.` : "No posts yet — check back soon."}
        </p>
      ) : (
        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
              {post.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.coverImage} alt={post.title} className="blog-card-img" />
              ) : (
                <div className="blog-card-img blog-card-img--empty" aria-hidden />
              )}
              <div className="blog-card-body">
                <div className="blog-card-meta-row">
                  {post.publishedAt && (
                    <p className="mn blog-card-date">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  )}
                  {post.category && <span className="mn blog-card-category">{post.category}</span>}
                </div>
                <h2 className="font-rader">{post.title}</h2>
                <p className="blog-card-excerpt font-narrow">{post.excerpt}</p>
                {post.tags.length > 0 && (
                  <div className="blog-card-tags">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="mn blog-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
