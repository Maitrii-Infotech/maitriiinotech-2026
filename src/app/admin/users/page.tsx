import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminUsersManager from "@/components/admin/AdminUsersManager";

export default async function AdminUsersPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Access"
        title="Admins"
        description="Manage who can sign in to this dashboard."
      />
      <AdminUsersManager />
    </AdminShell>
  );
}
