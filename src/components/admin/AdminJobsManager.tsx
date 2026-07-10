"use client";

import { useEffect, useState } from "react";
import type { JobPosting } from "@/data/careers";

const EMPTY_FORM = { title: "", type: "", location: "", experience: "", description: "" };

export default function AdminJobsManager() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadJobs = () => {
    fetch("/api/admin/jobs")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) setJobs(data.jobs);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const openCreateForm = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (job: JobPosting) => {
    setEditingId(job.id);
    setFormData({
      title: job.title,
      type: job.type,
      location: job.location,
      experience: job.experience,
      description: job.description,
    });
    setError("");
    setShowForm(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch(
        editingId ? `/api/admin/jobs/${editingId}` : "/api/admin/jobs",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to save job");

      setShowForm(false);
      loadJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save job");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this job posting?")) return;
    const res = await fetch(`/api/admin/jobs/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.ok) loadJobs();
  };

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={openCreateForm}
          className="rounded-full bg-gradient-coral px-4 py-2 font-mono text-xs uppercase tracking-wide text-white"
        >
          + Add Job Posting
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 rounded-2xl border border-maitrii-navy/10 bg-bg p-6 shadow-sm"
        >
          <h2 className="mb-4 font-rader text-lg text-maitrii-navy">
            {editingId ? "Edit Job Posting" : "New Job Posting"}
          </h2>

          <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Job title"
              className="rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2 font-narrow text-sm focus:border-maitrii-red focus:outline-none"
            />
            <input
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              placeholder="Type (e.g. Full-time)"
              className="rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2 font-narrow text-sm focus:border-maitrii-red focus:outline-none"
            />
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="Location"
              className="rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2 font-narrow text-sm focus:border-maitrii-red focus:outline-none"
            />
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              required
              placeholder="Experience (e.g. 2-5 years)"
              className="rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2 font-narrow text-sm focus:border-maitrii-red focus:outline-none"
            />
          </div>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            placeholder="Description"
            className="mb-3 w-full rounded-lg border-2 border-maitrii-navy/10 bg-bg px-3 py-2 font-narrow text-sm focus:border-maitrii-red focus:outline-none"
          />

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
      ) : jobs.length === 0 ? (
        <p className="font-narrow text-sm text-maitrii-navy/60">No job postings yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="flex flex-col gap-3 rounded-2xl border border-maitrii-navy/10 bg-bg p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-rader text-base text-maitrii-navy">{job.title}</h3>
                <p className="mt-1 font-narrow text-sm text-maitrii-navy/60">
                  {job.type} · {job.location} · {job.experience}
                </p>
                <p className="mt-1 font-narrow text-sm text-maitrii-navy/70">
                  {job.description}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => openEditForm(job)}
                  className="rounded-full border border-maitrii-navy/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-navy"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(job.id)}
                  className="rounded-full border border-maitrii-red/30 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-maitrii-red-dark"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
