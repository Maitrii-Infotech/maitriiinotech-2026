import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";
import MaitriiContactSubmission from "@/models/MaitriiContactSubmission";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";
import MaitriiBlogPost from "@/models/MaitriiBlogPost";
import MaitriiAdmin from "@/models/MaitriiAdmin";
import AdminShell from "@/components/admin/AdminShell";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default async function AdminDashboardPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  let jobCount = 0;
  let contactCount = 0;
  let unreadContactCount = 0;
  let applicationCount = 0;
  let unreadApplicationCount = 0;
  let blogPostCount = 0;
  let adminCount = 0;
  let dbError = "";

  try {
    await dbConnect();
    [
      jobCount,
      contactCount,
      unreadContactCount,
      applicationCount,
      unreadApplicationCount,
      blogPostCount,
      adminCount,
    ] = await Promise.all([
      MaitriiJob.countDocuments(),
      MaitriiContactSubmission.countDocuments(),
      MaitriiContactSubmission.countDocuments({ read: false }),
      MaitriiJobApplication.countDocuments(),
      MaitriiJobApplication.countDocuments({ read: false }),
      MaitriiBlogPost.countDocuments(),
      MaitriiAdmin.countDocuments(),
    ]);
  } catch (error) {
    console.error("Admin dashboard counts failed:", error);
    dbError =
      error instanceof Error
        ? error.message
        : "Database unavailable — check MONGODB_URI / network";
  }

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
    { label: "Blog Posts", count: blogPostCount, href: "/admin/blog" },
    { label: "Admins", count: adminCount, href: "/admin/users" },
  ];

  return (
    <AdminShell>
      <AdminPageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Live counts across job postings, contact enquiries, and candidate applications."
      />

      {dbError && (
        <div className="mb-4 rounded-xl border border-maitrii-red/30 bg-maitrii-red/5 px-4 py-3 font-narrow text-sm text-maitrii-red-dark">
          Database error: {dbError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group relative overflow-hidden rounded-2xl border border-maitrii-navy/10 bg-bg p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-maitrii-navy/20 hover:shadow-lg"
          >
            <span className="absolute inset-x-0 top-0 h-1 scale-x-0 bg-gradient-coral transition-transform duration-300 group-hover:scale-x-100" />
            <p className="font-mono text-xs uppercase tracking-wide text-maitrii-navy/60">
              {card.label}
            </p>
            <p className="mt-2 font-rader text-3xl text-maitrii-navy">{card.count}</p>
            <div className="mt-1 flex items-center justify-between">
              {card.sub ? (
                <span className="inline-flex items-center gap-1.5 font-narrow text-sm text-maitrii-red">
                  <span className="size-1.5 rounded-full bg-maitrii-red" />
                  {card.sub}
                </span>
              ) : (
                <span className="font-narrow text-sm text-maitrii-navy/40">All caught up</span>
              )}
              <span className="font-mono text-xs text-maitrii-navy/30 transition-all group-hover:translate-x-0.5 group-hover:text-maitrii-red">
                &#8594;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
