import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminNav from "@/components/admin/AdminNav";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminApplicationsManager from "@/components/admin/AdminApplicationsManager";

export default async function AdminApplicationsPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <>
      <AdminNav />
      <AdminPageHeader
        eyebrow="Careers"
        title="Job Applications"
        description="Every candidate who applied through the careers page, with their resume attached."
      />
      <AdminApplicationsManager />
    </>
  );
}
