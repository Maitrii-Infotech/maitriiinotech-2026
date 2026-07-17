"use client";

import { useEffect, useState } from "react";

type Admin = {
  id: string;
  name: string;
  email: string;
  designation: string;
  linkedinUrl: string;
  xUrl: string;
};

const EMPTY_FORM = { name: "", email: "", password: "", designation: "", linkedinUrl: "", xUrl: "" };

const inputClass =
  "rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2 font-narrow text-sm focus:border-maitrii-red focus:outline-none";

export default function AdminUsersManager() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadAdmins = () => {
    fetch("/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) setAdmins(data.admins);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const openCreateForm = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (admin: Admin) => {
    setEditingId(admin.id);
    setFormData({
      name: admin.name,
      email: admin.email,
      password: "",
      designation: admin.designation,
      linkedinUrl: admin.linkedinUrl,
      xUrl: admin.xUrl,
    });
    setError("");
    setShowForm(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch(editingId ? `/api/admin/users/${editingId}` : "/api/admin/users", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to save admin");

      setShowForm(false);
      loadAdmins();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save admin");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this admin's access?")) return;
    const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.ok) loadAdmins();
    else if (data.error) alert(data.error);
  };

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={openCreateForm}
          className="rounded-full bg-gradient-coral px-4 py-2 font-mono text-xs uppercase tracking-wide text-white"
        >
          + Add Admin
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 rounded-2xl border border-maitrii-navy/10 bg-bg p-6 shadow-sm"
        >
          <h2 className="mb-4 font-rader text-lg text-maitrii-navy">
            {editingId ? "Edit Admin" : "New Admin"}
          </h2>

          <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Full name"
              className={inputClass}
            />
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email"
              className={inputClass}
            />
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required={!editingId}
              placeholder={editingId ? "New password (leave blank to keep)" : "Password"}
              className={inputClass}
            />
            <input
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Designation (optional)"
              className={inputClass}
            />
            <input
              name="linkedinUrl"
              value={formData.linkedinUrl}
              onChange={handleChange}
              placeholder="LinkedIn URL (optional)"
              className={inputClass}
            />
            <input
              name="xUrl"
              value={formData.xUrl}
              onChange={handleChange}
              placeholder="X (Twitter) URL (optional)"
              className={inputClass}
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-maitrii-navy px-4 py-2 font-mono text-xs uppercase tracking-wide text-bg disabled:opacity-60"
            >
              {isSubmitting ? "Saving..." : editingId ? "Save Changes" : "Create"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="font-mono text-xs uppercase tracking-wide text-maitrii-navy/60"
            >
              Cancel
            </button>
          </div>

          {error && <p className="mt-3 font-narrow text-sm text-maitrii-red-dark">{error}</p>}
        </form>
      )}

      {loading ? (
        <p className="font-narrow text-sm text-maitrii-navy/60">Loading...</p>
      ) : admins.length === 0 ? (
        <p className="font-narrow text-sm text-maitrii-navy/60">No admins yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {admins.map((admin) => (
            <div
              key={admin.id}
              className="flex flex-col gap-3 rounded-2xl border border-maitrii-navy/10 bg-bg p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-rader text-base text-maitrii-navy">{admin.name}</h3>
                <p className="mt-1 font-narrow text-sm text-maitrii-navy/60">
                  {admin.email}
                  {admin.designation ? ` · ${admin.designation}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => openEditForm(admin)}
                  className="rounded-full border border-maitrii-navy/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-navy"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(admin.id)}
                  className="rounded-full border border-maitrii-red/30 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-red-dark"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
