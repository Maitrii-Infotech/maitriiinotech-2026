import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";
import MaitriiContactSubmission from "@/models/MaitriiContactSubmission";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";
import MaitriiBlogPost from "@/models/MaitriiBlogPost";
import AdminNavBar from "./AdminNavBar";

/** Server wrapper: reads the badge counts, hands them to the client nav bar. */
export default async function AdminNav() {
  await dbConnect();
  const [jobs, contacts, unreadContacts, applications, unreadApplications, blogPosts] =
    await Promise.all([
      MaitriiJob.countDocuments(),
      MaitriiContactSubmission.countDocuments(),
      MaitriiContactSubmission.countDocuments({ read: false }),
      MaitriiJobApplication.countDocuments(),
      MaitriiJobApplication.countDocuments({ read: false }),
      MaitriiBlogPost.countDocuments(),
    ]);

  return (
    <AdminNavBar
      stats={{ jobs, contacts, unreadContacts, applications, unreadApplications, blogPosts }}
    />
  );
}
