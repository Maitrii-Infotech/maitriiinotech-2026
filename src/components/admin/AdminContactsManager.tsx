"use client";

import { useEffect, useState } from "react";

type Submission = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export default function AdminContactsManager() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    fetch("/api/admin/contacts")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) setSubmissions(data.submissions);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id: string, read: boolean) => {
    setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, read } : s)));
    await fetch(`/api/admin/contacts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this submission?")) return;
    const res = await fetch(`/api/admin/contacts/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.ok) setSubmissions((prev) => prev.filter((s) => s.id !== id));
  };

  if (loading) return <p className="font-narrow text-sm text-maitrii-navy/60">Loading...</p>;
  if (submissions.length === 0)
    return <p className="font-narrow text-sm text-maitrii-navy/60">No submissions yet.</p>;

  return (
    <div className="flex flex-col gap-3">
      {submissions.map((s) => (
        <div
          key={s.id}
          className={`rounded-2xl border p-5 shadow-sm ${
            s.read ? "border-maitrii-navy/10 bg-bg" : "border-maitrii-red/30 bg-maitrii-red/3"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-rader text-base text-maitrii-navy">
                {s.name} {!s.read && <span className="ml-2 align-middle text-xs text-maitrii-red">● new</span>}
              </h3>
              <p className="mt-0.5 font-narrow text-sm text-maitrii-navy/60">
                {s.email} {s.phone && `· ${s.phone}`} {s.company && `· ${s.company}`}
              </p>
              {s.subject && (
                <p className="mt-1 font-mono text-xs uppercase tracking-wide text-maitrii-red">
                  {s.subject}
                </p>
              )}
              <p className="mt-2 font-narrow text-sm whitespace-pre-wrap text-maitrii-navy/80">
                {s.message}
              </p>
              <p className="mt-2 font-mono text-xs text-maitrii-navy/40">
                {new Date(s.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => markRead(s.id, !s.read)}
                className="rounded-full border border-maitrii-navy/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-navy"
              >
                {s.read ? "Mark unread" : "Mark read"}
              </button>
              <button
                onClick={() => handleDelete(s.id)}
                className="rounded-full border border-maitrii-red/30 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-red-dark"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
