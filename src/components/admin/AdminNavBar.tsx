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
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";

export type AdminStats = {
  jobs: number;
  contacts: number;
  unreadContacts: number;
  applications: number;
  unreadApplications: number;
  blogPosts: number;
  admins: number;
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
  {
    label: "Blog",
    href: "/admin/blog",
    Icon: Newspaper,
    badge: (s) => ({ value: s.blogPosts, unread: false }),
  },
  {
    label: "Admins",
    href: "/admin/users",
    Icon: Users,
    badge: (s) => ({ value: s.admins, unread: false }),
  },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

/** Left sidebar on desktop, horizontal scroller on mobile. */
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
    <aside className="w-full shrink-0 lg:w-56">
      {/* NOTE: intentionally a <div role="navigation">, not <nav> — the site-wide
          `nav { position: absolute; ... }` rule in portfolio.css hijacks a bare <nav>. */}
      <div className="flex flex-col gap-1 lg:sticky lg:top-10">
        <div className="mb-2 hidden lg:block">
          <p className="font-rader text-lg text-maitrii-navy">Maitrii</p>
          <p className="font-mono text-[10px] uppercase tracking-wide text-maitrii-navy/40">
            Admin
          </p>
        </div>

        <div
          role="navigation"
          aria-label="Admin sections"
          className="admin-nav-scroll flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
        >
          {LINKS.map(({ label, href, Icon, badge }) => {
            const active = isActive(pathname, href);
            const count = badge?.(stats);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                  active
                    ? "bg-maitrii-navy text-white"
                    : "text-maitrii-navy/60 hover:bg-maitrii-navy/5 hover:text-maitrii-navy"
                }`}
              >
                <Icon
                  size={15}
                  strokeWidth={2}
                  className={active ? "text-maitrii-red" : "text-current"}
                />
                <span className="flex-1">{label}</span>
                {count && count.value > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                      count.unread
                        ? "bg-maitrii-red text-white"
                        : active
                          ? "bg-white/15 text-white"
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

        <div className="mt-4 flex flex-col gap-1 border-t border-maitrii-navy/10 pt-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wide text-maitrii-navy/50 transition-colors hover:bg-maitrii-navy/5 hover:text-maitrii-navy"
          >
            <ArrowUpRight size={14} strokeWidth={2} />
            View site
          </Link>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wide text-maitrii-red transition-colors hover:bg-maitrii-red/5 hover:text-maitrii-red-dark disabled:opacity-50"
          >
            <LogOut size={14} strokeWidth={2} />
            {loggingOut ? "Signing out" : "Log out"}
          </button>
        </div>
      </div>
    </aside>
  );
}
