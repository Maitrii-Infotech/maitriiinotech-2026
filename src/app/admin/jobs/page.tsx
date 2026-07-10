import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminNav from "@/components/admin/AdminNav";
import AdminJobsManager from "@/components/admin/AdminJobsManager";

export default async function AdminJobsPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <>
      <AdminNav />
      <h1 className="mb-6 font-rader text-2xl text-maitrii-navy">Job Postings</h1>
      <AdminJobsManager />
    </>
  );
}
