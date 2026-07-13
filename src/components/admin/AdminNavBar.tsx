"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  LayoutGrid,
  LogOut,
  Mail,
  type LucideIcon,
} from "lucide-react";

export type AdminStats = {
  jobs: number;
  contacts: number;
  unreadContacts: number;
  applications: number;
  unreadApplications: number;
};

type NavLink = {
  label: string;
  href: string;
  Icon: LucideIcon;
  /** Count shown next to the label; `unread` turns it coral. */
  badge?: (s: AdminStats) => { value: number; unread: boolean };
};

const LINKS: NavLink[] = [
  { label: "Dashboard", href: "/admin", Icon: LayoutGrid },
  {
    label: "Jobs",
    href: "/admin/jobs",
    Icon: Briefcase,
    badge: (s) => ({ value: s.jobs, unread: false }),
  },
  {
    label: "Contacts",
    href: "/admin/contacts",
    Icon: Mail,
    badge: (s) => ({
      value: s.unreadContacts || s.contacts,
      unread: s.unreadContacts > 0,
    }),
  },
  {
    label: "Applications",
    href: "/admin/applications",
    Icon: FileText,
    badge: (s) => ({
      value: s.unreadApplications || s.applications,
      unread: s.unreadApplications > 0,
    }),
  },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

export default function AdminNavBar({ stats }: { stats: AdminStats }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-maitrii-navy/10 pb-0">
      {/* NOTE: intentionally a <div role="navigation">, not <nav> — the site-wide
          `nav { position: absolute; ... }` rule in portfolio.css hijacks a bare <nav>. */}
      <div
        role="navigation"
        aria-label="Admin sections"
        className="admin-nav-scroll -mb-px flex gap-6 overflow-x-auto"
      >
        {LINKS.map(({ label, href, Icon, badge }) => {
          const active = isActive(pathname, href);
          const count = badge?.(stats);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2 border-b-2 pb-3 font-mono text-xs uppercase tracking-wide transition-colors ${
                active
                  ? "border-maitrii-red text-maitrii-navy"
                  : "border-transparent text-maitrii-navy/45 hover:border-maitrii-navy/20 hover:text-maitrii-navy"
              }`}
            >
              <Icon
                size={15}
                strokeWidth={2}
                className={active ? "text-maitrii-red" : "text-current"}
              />
              {label}
              {count && count.value > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    count.unread
                      ? "bg-maitrii-red text-white"
                      : "bg-maitrii-navy/10 text-maitrii-navy/50"
                  }`}
                  title={count.unread ? `${count.value} unread` : `${count.value} total`}
                >
                  {count.value > 99 ? "99+" : count.value}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      <div className="mb-2 flex shrink-0 items-center gap-4">
        <Link
          href="/"
          target="_blank"
          className="hidden items-center gap-1 font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/50 transition-colors hover:text-maitrii-navy sm:inline-flex"
        >
          View site
          <ArrowUpRight size={13} strokeWidth={2} />
        </Link>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-maitrii-red transition-colors hover:text-maitrii-red-dark disabled:opacity-50"
        >
          <LogOut size={13} strokeWidth={2} />
          {loggingOut ? "Signing out" : "Log out"}
        </button>
      </div>
    </header>
  );
}
