import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminBlogManager from "@/components/admin/AdminBlogManager";

export default async function AdminBlogPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Content"
        title="Blog"
        description="Write, edit, and publish posts to the public blog."
      />
      <AdminBlogManager />
    </AdminShell>
  );
}
