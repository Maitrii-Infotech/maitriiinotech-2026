import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminJobsManager from "@/components/admin/AdminJobsManager";

export default async function AdminJobsPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Careers"
        title="Job Postings"
        description="Create, edit, and retire the roles listed on the public careers page."
      />
      <AdminJobsManager />
    </AdminShell>
  );
}
