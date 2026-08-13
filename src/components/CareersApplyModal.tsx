"use client";

import { useState } from "react";
import { X, Send } from "lucide-react";
import type { JobPosting } from "@/data/careers";

const EMPTY_FORM = { name: "", email: "", phone: "", message: "" };

/** "Apply Now" modal for a single job posting — submits to /api/careers/apply. */
export default function CareersApplyModal({
  job,
  onClose,
}: {
  job: JobPosting;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [resume, setResume] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resume) {
      setErrorMsg("Please attach your resume");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const body = new FormData();
      body.set("name", formData.name);
      body.set("email", formData.email);
      body.set("phone", formData.phone);
      body.set("message", formData.message);
      body.set("position", job.id);
      body.set("resume", resume);

      const res = await fetch("/api/careers/apply", { method: "POST", body });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to send application");
      }

      setFormData(EMPTY_FORM);
      setResume(null);
      setShowSuccess(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to send application");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="apply-modal-overlay" onClick={onClose}>
      <div className="apply-modal" onClick={(e) => e.stopPropagation()}>
        <button className="apply-modal-close" onClick={onClose} aria-label="Close">
          <X />
        </button>

        {showSuccess ? (
          <div className="apply-modal-success">
            <h3>Application sent!</h3>
            <p>
              Thanks for applying to <strong>{job.title}</strong>. We&apos;ll get
              back to you within a few days.
            </p>
            <button
              className="cta-consult cta-consult--hero contact-form-submit"
              onClick={onClose}
            >
              <span className="cta-consult-roll">
                <span>Close</span>
                <span aria-hidden>Close</span>
              </span>
            </button>
          </div>
        ) : (
          <>
            <h2>Apply for {job.title}</h2>
            <p className="apply-modal-subtitle">
              {job.type} · {job.location} · {job.experience}
            </p>

            <form onSubmit={handleSubmit} className="contact-form-fields">
              <div className="contact-form-row">
                <div className="contact-form-field">
                  <label htmlFor="apply-name">Full Name *</label>
                  <input
                    id="apply-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="apply-email">Email Address *</label>
                  <input
                    id="apply-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="contact-form-field">
                <label htmlFor="apply-phone">Phone Number</label>
                <input
                  id="apply-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 12345 67890"
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="apply-resume">Resume (PDF/DOC, max 4MB) *</label>
                <input
                  id="apply-resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  onChange={(e) => setResume(e.target.files?.[0] ?? null)}
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="apply-message">Message</label>
                <textarea
                  id="apply-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us why you're a great fit..."
                  rows={4}
                />
              </div>

              <button
                className="cta-consult cta-consult--hero contact-form-submit"
                type="submit"
                disabled={isSubmitting}
              >
                <span className="cta-consult-roll">
                  <span>{isSubmitting ? "Sending..." : "Submit Application"}</span>
                  <span aria-hidden>{isSubmitting ? "Sending..." : "Submit Application"}</span>
                </span>
                {!isSubmitting && <Send className="contact-form-submit-icon" />}
              </button>

              <div className={`contact-form-error${errorMsg ? " show" : ""}`}>
                {errorMsg}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
