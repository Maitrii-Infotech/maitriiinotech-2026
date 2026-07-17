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
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-24">
      <section className="mx-auto mb-14 max-w-[40rem] text-center">
        <p className="mn mb-[0.656rem] text-maitrii-red">( Blog )</p>
        <h1 className="font-rader text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] text-maitrii-navy">
          Insights &amp; updates
        </h1>
        <p className="font-narrow mt-[1.05rem] text-[1.05rem] text-maitrii-navy/65">
          Notes on product, engineering, and everything we&apos;re building at Maitrii Infotech.
        </p>
      </section>

      {categories.length > 0 && (
        <div className="mx-auto mb-12 flex flex-wrap justify-center gap-[0.6rem]">
          <Link
            href="/blog"
            className={
              !activeCategory
                ? "mn rounded-full border border-transparent bg-gradient-coral px-[0.9625rem] py-[0.4375rem] text-white"
                : "mn rounded-full border border-maitrii-navy/[0.12] px-[0.9625rem] py-[0.4375rem] text-maitrii-navy/70 transition-colors duration-[250ms] hover:border-maitrii-red hover:text-maitrii-red"
            }
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/blog?category=${encodeURIComponent(cat)}`}
              className={
                activeCategory === cat
                  ? "mn rounded-full border border-transparent bg-gradient-coral px-[0.9625rem] py-[0.4375rem] text-white"
                  : "mn rounded-full border border-maitrii-navy/[0.12] px-[0.9625rem] py-[0.4375rem] text-maitrii-navy/70 transition-colors duration-[250ms] hover:border-maitrii-red hover:text-maitrii-red"
              }
            >
              {cat}
            </Link>
          ))}
        </div>
      )}

      {filteredPosts.length === 0 ? (
        <p className="font-narrow py-16 text-center text-maitrii-navy/50">
          {activeCategory ? `No posts in "${activeCategory}" yet.` : "No posts yet — check back soon."}
        </p>
      ) : (
        <div className="grid gap-8 [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))]">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex flex-col overflow-hidden rounded-3xl border border-maitrii-navy/[0.08] bg-bg2 transition-[transform,box-shadow] duration-[350ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(11,20,40,0.12)]"
            >
              {post.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.coverImage} alt={post.title} className="block aspect-video w-full object-cover" />
              ) : (
                <div className="aspect-video w-full bg-gradient-navy" aria-hidden />
              )}
              <div className="flex flex-col gap-2 p-6">
                <div className="flex items-center justify-between gap-2">
                  {post.publishedAt && (
                    <p className="mn text-maitrii-red">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  )}
                  {post.category && <span className="mn text-maitrii-navy/55">{post.category}</span>}
                </div>
                <h2 className="font-rader text-xl font-bold leading-tight text-maitrii-navy">{post.title}</h2>
                <p className="font-narrow text-[0.925rem] leading-normal text-maitrii-navy/65">{post.excerpt}</p>
                {post.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="mn rounded-full bg-maitrii-navy/[0.06] px-[0.525rem] py-[0.21rem] text-[0.7rem] text-maitrii-navy"
                      >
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
