"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { label: "Dashboard", href: "/admin" },
  { label: "Job Postings", href: "/admin/jobs" },
  { label: "Contact Submissions", href: "/admin/contacts" },
  { label: "Applications", href: "/admin/applications" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-maitrii-navy/10 pb-4">
      <nav className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-wide">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-full px-3.5 py-2 transition-colors ${
              pathname === link.href
                ? "bg-maitrii-navy text-bg"
                : "text-maitrii-navy/70 hover:bg-maitrii-navy/10"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="font-mono text-xs uppercase tracking-wide text-maitrii-red hover:text-maitrii-red-dark"
      >
        Log out
      </button>
    </div>
  );
}
