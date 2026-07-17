import AdminNav from "./AdminNav";

/** Sidebar + content shell used by every authenticated /admin/* page. */
export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
      <AdminNav />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
