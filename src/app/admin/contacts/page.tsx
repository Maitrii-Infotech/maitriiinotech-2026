import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminNav from "@/components/admin/AdminNav";
import AdminContactsManager from "@/components/admin/AdminContactsManager";

export default async function AdminContactsPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <>
      <AdminNav />
      <h1 className="mb-6 font-rader text-2xl text-maitrii-navy">Contact Submissions</h1>
      <AdminContactsManager />
    </>
  );
}
