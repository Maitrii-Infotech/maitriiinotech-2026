/** FUNDFLICK feature data — ported from fundflick.in's own Navbar.tsx.
 * Icons use lucide-react (matches the rest of the project's icon usage)
 * instead of hand-copied SVG path data. */
import {
  Users,
  Wallet,
  KanbanSquare,
  FileText,
  Landmark,
  BarChart3,
  BookOpen,
} from "lucide-react";

export const FUNDFLICK_URL = "https://fundflick.in";

export const FEATURE_LINKS = [
  {
    label: "HRMS",
    desc: "Attendance, Payroll & more",
    href: `${FUNDFLICK_URL}/features/hrms`,
    tint: "bg-purple-50 text-purple-600",
    icon: Users,
  },
  {
    label: "Collection",
    desc: "EMI recovery & tracking",
    href: `${FUNDFLICK_URL}/features/collection`,
    tint: "bg-emerald-50 text-emerald-600",
    icon: Wallet,
  },
  {
    label: "Task Management",
    desc: "Kanban boards & workflows",
    href: `${FUNDFLICK_URL}/features/task-management`,
    tint: "bg-amber-50 text-amber-600",
    icon: KanbanSquare,
  },
  {
    label: "Loan Origination System",
    desc: "Apply, score & disburse",
    href: `${FUNDFLICK_URL}/features/loan-origination`,
    tint: "bg-lime-50 text-lime-600",
    icon: FileText,
  },
  {
    label: "Loan Management System",
    desc: "Ledgers, EMI & servicing",
    href: `${FUNDFLICK_URL}/features/loan-management`,
    tint: "bg-indigo-50 text-indigo-600",
    icon: Landmark,
  },
  {
    label: "Smart Reports",
    desc: "Live NPA, yield & exports",
    href: `${FUNDFLICK_URL}/features/smart-reports`,
    tint: "bg-sky-50 text-sky-600",
    icon: BarChart3,
  },
  {
    label: "Bookkeeping",
    desc: "Ledger, GST & audits",
    href: `${FUNDFLICK_URL}/features/bookkeeping`,
    tint: "bg-teal-50 text-teal-600",
    icon: BookOpen,
  },
];
