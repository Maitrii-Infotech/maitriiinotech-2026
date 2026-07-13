import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";
import MaitriiContactSubmission from "@/models/MaitriiContactSubmission";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";
import AdminNavBar from "./AdminNavBar";

/** Server wrapper: reads the badge counts, hands them to the client nav bar. */
export default async function AdminNav() {
  await dbConnect();
  const [jobs, contacts, unreadContacts, applications, unreadApplications] = await Promise.all([
    MaitriiJob.countDocuments(),
    MaitriiContactSubmission.countDocuments(),
    MaitriiContactSubmission.countDocuments({ read: false }),
    MaitriiJobApplication.countDocuments(),
    MaitriiJobApplication.countDocuments({ read: false }),
  ]);

  return (
    <AdminNavBar stats={{ jobs, contacts, unreadContacts, applications, unreadApplications }} />
  );
}
