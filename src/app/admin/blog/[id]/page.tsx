import { redirect, notFound } from "next/navigation";
import mongoose from "mongoose";
import { isAdminAuthed } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogPost from "@/models/MaitriiBlogPost";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import BlogPostForm from "@/components/admin/BlogPostForm";

export default async function AdminEditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();

  await dbConnect();
  const post = await MaitriiBlogPost.findById(id).lean();
  if (!post) notFound();

  return (
    <AdminShell>
      <AdminPageHeader eyebrow="Content" title="Edit Post" />
      <BlogPostForm
        initialPost={{
          id: String(post._id),
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          coverImage: post.coverImage || "",
          status: post.status as "draft" | "published",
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
        }}
      />
    </AdminShell>
  );
}
