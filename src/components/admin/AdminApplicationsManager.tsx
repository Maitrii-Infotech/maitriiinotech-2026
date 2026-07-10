"use client";

import { useEffect, useState } from "react";

type Status = "pending" | "accepted" | "rejected";

type Application = {
  id: string;
  positionTitle: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  resumeFilename: string;
  read: boolean;
  status: Status;
  createdAt: string;
};

const STATUS_BADGE: Record<Status, string> = {
  pending: "bg-maitrii-navy/10 text-maitrii-navy/70",
  accepted: "bg-maitrii-navy text-bg",
  rejected: "bg-maitrii-red-dark text-white",
};

const STATUS_LABEL: Record<Status, string> = {
  pending: "Pending",
  accepted: "Accepted",
  rejected: "Rejected",
};

export default function AdminApplicationsManager() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    fetch("/api/admin/applications")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) setApplications(data.applications);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id: string, read: boolean) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, read } : a)));
    await fetch(`/api/admin/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
  };

  const setStatus = async (id: string, status: Status) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    await fetch(`/api/admin/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this application?")) return;
    const res = await fetch(`/api/admin/applications/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.ok) setApplications((prev) => prev.filter((a) => a.id !== id));
  };

  if (loading) return <p className="font-narrow text-sm text-maitrii-navy/60">Loading...</p>;
  if (applications.length === 0)
    return <p className="font-narrow text-sm text-maitrii-navy/60">No applications yet.</p>;

  return (
    <div className="flex flex-col gap-3">
      {applications.map((a) => (
        <div
          key={a.id}
          className={`rounded-2xl border p-5 shadow-sm ${
            a.read ? "border-maitrii-navy/10 bg-bg" : "border-maitrii-red/30 bg-maitrii-red/3"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-rader text-base text-maitrii-navy">{a.name}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${STATUS_BADGE[a.status]}`}
                >
                  {STATUS_LABEL[a.status]}
                </span>
                {!a.read && (
                  <span className="text-xs text-maitrii-red">● new</span>
                )}
              </div>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-wide text-maitrii-red">
                {a.positionTitle}
              </p>
              <p className="mt-1 font-narrow text-sm text-maitrii-navy/60">
                {a.email} {a.phone && `· ${a.phone}`}
              </p>
              {a.message && (
                <p className="mt-2 font-narrow text-sm whitespace-pre-wrap text-maitrii-navy/80">
                  {a.message}
                </p>
              )}
              <a
                href={`/api/admin/applications/${a.id}/resume`}
                className="mt-2 inline-block font-mono text-xs uppercase tracking-wide text-maitrii-navy underline"
              >
                Download Resume ({a.resumeFilename})
              </a>
              <p className="mt-2 font-mono text-xs text-maitrii-navy/40">
                {new Date(a.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setStatus(a.id, "accepted")}
                  disabled={a.status === "accepted"}
                  className="rounded-full bg-maitrii-navy px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-bg disabled:opacity-40"
                >
                  Accept
                </button>
                <button
                  onClick={() => setStatus(a.id, "rejected")}
                  disabled={a.status === "rejected"}
                  className="rounded-full bg-maitrii-red-dark px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-white disabled:opacity-40"
                >
                  Reject
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => markRead(a.id, !a.read)}
                  className="rounded-full border border-maitrii-navy/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-navy"
                >
                  {a.read ? "Mark unread" : "Mark read"}
                </button>
                <button
                  onClick={() => handleDelete(a.id)}
                  className="rounded-full border border-maitrii-red/30 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-red-dark"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
