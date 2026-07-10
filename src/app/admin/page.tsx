import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";
import MaitriiContactSubmission from "@/models/MaitriiContactSubmission";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";
import AdminNav from "@/components/admin/AdminNav";

export default async function AdminDashboardPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  await dbConnect();
  const [jobCount, contactCount, unreadContactCount, applicationCount, unreadApplicationCount] =
    await Promise.all([
      MaitriiJob.countDocuments(),
      MaitriiContactSubmission.countDocuments(),
      MaitriiContactSubmission.countDocuments({ read: false }),
      MaitriiJobApplication.countDocuments(),
      MaitriiJobApplication.countDocuments({ read: false }),
    ]);

  const cards = [
    { label: "Open Job Postings", count: jobCount, href: "/admin/jobs" },
    {
      label: "Contact Submissions",
      count: contactCount,
      sub: unreadContactCount ? `${unreadContactCount} unread` : undefined,
      href: "/admin/contacts",
    },
    {
      label: "Job Applications",
      count: applicationCount,
      sub: unreadApplicationCount ? `${unreadApplicationCount} unread` : undefined,
      href: "/admin/applications",
    },
  ];

  return (
    <>
      <AdminNav />
      <h1 className="mb-6 font-rader text-2xl text-maitrii-navy">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-maitrii-navy/10 bg-bg p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="font-mono text-xs uppercase tracking-wide text-maitrii-navy/60">
              {card.label}
            </p>
            <p className="mt-2 font-rader text-3xl text-maitrii-navy">{card.count}</p>
            {card.sub && (
              <p className="mt-1 font-narrow text-sm text-maitrii-red">{card.sub}</p>
            )}
          </Link>
        ))}
      </div>
    </>
  );
}
