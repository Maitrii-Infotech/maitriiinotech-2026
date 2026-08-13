"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus } from "lucide-react";
import { slugify } from "@/lib/slugify";
import { uploadBlogImage } from "@/lib/uploadBlogImage";
import TiptapEditor from "./TiptapEditor";

export type BlogPostInitial = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  status: "draft" | "published";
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
};

const inputClass =
  "w-full rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2 font-narrow text-sm focus:border-maitrii-red focus:outline-none";

// Posts longer than this get split into pieces before saving — see handleSubmit.
const CHUNK_THRESHOLD = 1.5 * 1024 * 1024;
const CHUNK_SIZE = 1.5 * 1024 * 1024;

export default function BlogPostForm({ initialPost }: { initialPost?: BlogPostInitial }) {
  const router = useRouter();
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [slugTouched, setSlugTouched] = useState(!!initialPost);
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [content, setContent] = useState(initialPost?.content || "");
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage || "");
  const [coverUploading, setCoverUploading] = useState(false);
  const [coverProgress, setCoverProgress] = useState("");
  const [category, setCategory] = useState(initialPost?.category || "");
  const [tagsInput, setTagsInput] = useState((initialPost?.tags || []).join(", "));
  const [keywordsInput, setKeywordsInput] = useState((initialPost?.keywords || []).join(", "));
  const [seoTitle, setSeoTitle] = useState(initialPost?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initialPost?.seoDescription || "");
  const [status, setStatus] = useState<"draft" | "published">(initialPost?.status || "draft");
  const [authorName, setAuthorName] = useState(initialPost?.authorName || "Maitrii Infotech");
  const [authorEmail, setAuthorEmail] = useState(initialPost?.authorEmail || "");
  const [authorDesignation, setAuthorDesignation] = useState(initialPost?.authorDesignation || "");
  const [authorLinkedin, setAuthorLinkedin] = useState(initialPost?.authorLinkedin || "");
  const [authorX, setAuthorX] = useState(initialPost?.authorX || "");
  const [submitting, setSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState("");
  const [error, setError] = useState("");

  // New posts only — pre-fill the byline from the signed-in admin's profile
  // so it doesn't have to be retyped on every post (still fully editable below).
  useEffect(() => {
    if (initialPost) return;
    fetch("/api/admin/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.ok) return;
        setAuthorName(data.admin.name);
        setAuthorEmail(data.admin.email);
        setAuthorDesignation(data.admin.designation);
        setAuthorLinkedin(data.admin.linkedinUrl);
        setAuthorX(data.admin.xUrl);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  };

  const handleCoverUpload = async (file: File) => {
    setCoverUploading(true);
    setCoverProgress("");
    setError("");
    try {
      const result = await uploadBlogImage(file, {
        type: "cover",
        onProgress: setCoverProgress,
      });
      if (result.ok) setCoverImage(result.url);
      else setError(result.error);
    } finally {
      setCoverUploading(false);
      setCoverProgress("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitProgress("");
    setError("");

    const basePayload = {
      title,
      slug,
      excerpt,
      coverImage,
      status,
      seoTitle,
      seoDescription,
      category,
      authorName,
      authorEmail,
      authorDesignation,
      authorLinkedin,
      authorX,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      keywords: keywordsInput
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean),
    };

    try {
      // Very long posts get split into ~1.5MB pieces before the real save —
      // Vercel's Hobby plan rejects request bodies over ~4.5MB, and a single
      // giant JSON payload (content + everything else) can get close to that.
      let payload: Record<string, unknown>;
      if (content.length > CHUNK_THRESHOLD) {
        const uploadId = crypto.randomUUID();
        const totalChunks = Math.ceil(content.length / CHUNK_SIZE);
        for (let i = 0; i < totalChunks; i++) {
          setSubmitProgress(`Uploading part ${i + 1}/${totalChunks}…`);
          const chunk = content.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
          const res = await fetch("/api/admin/blog/content-chunk", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ uploadId, index: i, chunk }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            throw new Error(data.error || `Failed to upload part ${i + 1}/${totalChunks}`);
          }
        }
        payload = { ...basePayload, contentUploadId: uploadId };
      } else {
        payload = { ...basePayload, content };
      }

      setSubmitProgress("Saving…");
      const res = await fetch(
        initialPost ? `/api/admin/blog/${initialPost.id}` : "/api/admin/blog",
        {
          method: initialPost ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to save post");

      router.push("/admin/blog");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post");
      setSubmitProgress("");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        {/* main column */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              required
              placeholder="Post title"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Slug
            </label>
            <input
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugify(e.target.value));
              }}
              required
              placeholder="post-slug"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Excerpt
            </label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              required
              rows={2}
              placeholder="One or two sentences shown on the blog listing card"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Content
            </label>
            <TiptapEditor value={content} onChange={setContent} />
          </div>
        </div>

        {/* sidebar column */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-maitrii-navy/10 bg-bg p-4">
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "draft" | "published")}
              className={inputClass}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          <div className="rounded-2xl border border-maitrii-navy/10 bg-bg p-4">
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Cover image
            </label>
            {coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={coverImage}
                alt="Cover preview"
                className="mb-2 aspect-video w-full rounded-lg object-cover"
              />
            ) : null}
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              disabled={coverUploading}
              className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-maitrii-navy/20 px-3 py-2.5 font-mono text-xs uppercase tracking-wide text-maitrii-navy/60 transition-colors hover:border-maitrii-red hover:text-maitrii-red disabled:opacity-50"
            >
              <ImagePlus size={14} strokeWidth={2} />
              {coverUploading
                ? coverProgress || "Uploading…"
                : coverImage
                  ? "Replace image"
                  : "Upload image"}
            </button>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleCoverUpload(file);
                e.target.value = "";
              }}
            />
          </div>

          <div className="rounded-2xl border border-maitrii-navy/10 bg-bg p-4">
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Category
            </label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Engineering"
              className={inputClass}
            />
            <p className="mt-1.5 font-narrow text-xs text-maitrii-navy/40">
              Used to surface related posts on the article page.
            </p>
          </div>

          <div className="rounded-2xl border border-maitrii-navy/10 bg-bg p-4">
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Tags (comma-separated)
            </label>
            <input
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="design, engineering"
              className={inputClass}
            />
          </div>

          <div className="rounded-2xl border border-maitrii-navy/10 bg-bg p-4">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              Author
            </p>
            <div className="flex flex-col gap-3">
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">Name</label>
                <input
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">
                  Email (optional)
                </label>
                <input
                  type="email"
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">
                  Designation
                </label>
                <input
                  value={authorDesignation}
                  onChange={(e) => setAuthorDesignation(e.target.value)}
                  placeholder="e.g. Founder"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">
                  LinkedIn URL (optional)
                </label>
                <input
                  value={authorLinkedin}
                  onChange={(e) => setAuthorLinkedin(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">
                  X (Twitter) URL (optional)
                </label>
                <input
                  value={authorX}
                  onChange={(e) => setAuthorX(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-maitrii-navy/10 bg-bg p-4">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/60">
              SEO
            </p>
            <div className="flex flex-col gap-3">
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">
                  SEO title (defaults to title)
                </label>
                <input
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  maxLength={70}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">
                  Meta description (defaults to excerpt)
                </label>
                <textarea
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  maxLength={160}
                  rows={2}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-narrow text-xs text-maitrii-navy/50">
                  Meta keywords (comma-separated)
                </label>
                <input
                  value={keywordsInput}
                  onChange={(e) => setKeywordsInput(e.target.value)}
                  placeholder="lending software, fleet tracking"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={submitting || coverUploading}
          className="rounded-full bg-gradient-coral px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-white disabled:opacity-60"
        >
          {coverUploading
            ? coverProgress || "Uploading cover…"
            : submitting
              ? submitProgress || "Saving…"
              : status === "published"
                ? "Publish"
                : "Save Draft"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/blog")}
          className="font-mono text-xs uppercase tracking-wide text-maitrii-navy/60"
        >
          Cancel
        </button>
        {error && <p className="font-narrow text-sm text-maitrii-red-dark">{error}</p>}
      </div>
    </form>
  );
}
