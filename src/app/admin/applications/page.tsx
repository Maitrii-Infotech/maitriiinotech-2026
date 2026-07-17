import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminApplicationsManager from "@/components/admin/AdminApplicationsManager";

export default async function AdminApplicationsPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Careers"
        title="Job Applications"
        description="Every candidate who applied through the careers page, with their resume attached."
      />
      <AdminApplicationsManager />
    </AdminShell>
  );
}
