import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";
import MaitriiContactSubmission from "@/models/MaitriiContactSubmission";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";
import MaitriiBlogPost from "@/models/MaitriiBlogPost";
import MaitriiAdmin from "@/models/MaitriiAdmin";
import AdminNavBar from "./AdminNavBar";

/** Server wrapper: reads the badge counts, hands them to the client nav bar. */
export default async function AdminNav() {
  let stats = {
    jobs: 0,
    contacts: 0,
    unreadContacts: 0,
    applications: 0,
    unreadApplications: 0,
    blogPosts: 0,
    admins: 0,
  };

  try {
    await dbConnect();
    const [jobs, contacts, unreadContacts, applications, unreadApplications, blogPosts, admins] =
      await Promise.all([
        MaitriiJob.countDocuments(),
        MaitriiContactSubmission.countDocuments(),
        MaitriiContactSubmission.countDocuments({ read: false }),
        MaitriiJobApplication.countDocuments(),
        MaitriiJobApplication.countDocuments({ read: false }),
        MaitriiBlogPost.countDocuments(),
        MaitriiAdmin.countDocuments(),
      ]);
    stats = {
      jobs,
      contacts,
      unreadContacts,
      applications,
      unreadApplications,
      blogPosts,
      admins,
    };
  } catch (error) {
    console.error("AdminNav stats failed:", error);
  }

  return <AdminNavBar stats={stats} />;
}
