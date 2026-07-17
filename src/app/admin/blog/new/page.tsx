import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import BlogPostForm from "@/components/admin/BlogPostForm";

export default async function AdminNewBlogPostPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <AdminShell>
      <AdminPageHeader eyebrow="Content" title="New Post" />
      <BlogPostForm />
    </AdminShell>
  );
}
