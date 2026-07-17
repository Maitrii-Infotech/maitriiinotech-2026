"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type BlogPostSummary = {
  id: string;
  title: string;
  slug: string;
  status: "draft" | "published";
  updatedAt: string | null;
};

export default function AdminBlogManager() {
  const [posts, setPosts] = useState<BlogPostSummary[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPosts = () => {
    fetch("/api/admin/blog")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) setPosts(data.posts);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.ok) loadPosts();
  };

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/blog/new"
          className="rounded-full bg-gradient-coral px-4 py-2 font-mono text-xs uppercase tracking-wide text-white"
        >
          + New Post
        </Link>
      </div>

      {loading ? (
        <p className="font-narrow text-sm text-maitrii-navy/60">Loading...</p>
      ) : posts.length === 0 ? (
        <p className="font-narrow text-sm text-maitrii-navy/60">No blog posts yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col gap-3 rounded-2xl border border-maitrii-navy/10 bg-bg p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-rader text-base text-maitrii-navy">{post.title}</h3>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                      post.status === "published"
                        ? "bg-maitrii-navy/10 text-maitrii-navy"
                        : "bg-maitrii-red/10 text-maitrii-red-dark"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
                <p className="mt-1 font-narrow text-sm text-maitrii-navy/50">
                  /blog/{post.slug}
                  {post.updatedAt ? ` · updated ${new Date(post.updatedAt).toLocaleDateString()}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                {post.status === "published" && (
                  <a
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-maitrii-navy/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-navy"
                  >
                    View
                  </a>
                )}
                <Link
                  href={`/admin/blog/${post.id}`}
                  className="rounded-full border border-maitrii-navy/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-navy"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="rounded-full border border-maitrii-red/30 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-red-dark"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
