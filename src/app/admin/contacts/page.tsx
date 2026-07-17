import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminContactsManager from "@/components/admin/AdminContactsManager";

export default async function AdminContactsPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Inbox"
        title="Contact Submissions"
        description="Enquiries sent from the website contact form. Unread ones are flagged in the nav."
      />
      <AdminContactsManager />
    </AdminShell>
  );
}
