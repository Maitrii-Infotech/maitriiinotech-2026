import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminNav from "@/components/admin/AdminNav";
import AdminApplicationsManager from "@/components/admin/AdminApplicationsManager";

export default async function AdminApplicationsPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <>
      <AdminNav />
      <h1 className="mb-6 font-rader text-2xl text-maitrii-navy">Job Applications</h1>
      <AdminApplicationsManager />
    </>
  );
}
