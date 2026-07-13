"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const INFO_ITEMS = [
  {
    icon: Mail,
    title: "Email",
    value: "utkarsh@maitriiinfotech.com",
    href: "mailto:utkarsh@maitriiinfotech.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 77920 77777",
    href: "tel:+917792077777",
  },
];

const SUBJECTS = [
  "IT Services Inquiry",
  "Training Programs",
  "Partnership Opportunity",
  "Career Opportunity",
  "Other",
];

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
};

/** Contact info cards + message form. */
export default function ContactSection() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setFormData(EMPTY_FORM);
      setShowSuccess(true);
      window.setTimeout(() => setShowSuccess(false), 5000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-grid">
        {/* Contact info */}
        <div className="contact-info-col">
          <h2>Get in Touch</h2>
          <p className="contact-info-lead">
            Reach out to us for IT services, training inquiries, partnerships,
            or career opportunities. We typically respond within 24 hours.
          </p>

          <div className="contact-info-list">
            {INFO_ITEMS.map((item) => (
              <a className="contact-info-card" href={item.href} key={item.title}>
                <span className="contact-info-icon">
                  <item.icon />
                </span>
                <span className="contact-info-text">
                  <span className="contact-info-title">{item.title}</span>
                  <span className="contact-info-value">{item.value}</span>
                </span>
              </a>
            ))}

            <div className="contact-info-card">
              <span className="contact-info-icon">
                <MapPin />
              </span>
              <span className="contact-info-text">
                <span className="contact-info-title">Office</span>
                <span className="contact-info-value">
                  11/70 Madhyam Marg, Mansarovar,
                  <br />
                  Jaipur, Rajasthan, IN - 302020
                </span>
              </span>
            </div>
          </div>

          <div className="contact-info-decor" aria-hidden>
            <svg viewBox="0 0 400 320" fill="none">
              <defs>
                <radialGradient id="cdGlow1" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="#E63746" stopOpacity="0.22" />
                  <stop offset="1" stopColor="#E63746" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="cdGlow2" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="#0B1428" stopOpacity="0.15" />
                  <stop offset="1" stopColor="#0B1428" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="140" cy="120" r="150" fill="url(#cdGlow1)" />
              <circle cx="280" cy="220" r="130" fill="url(#cdGlow2)" />
              <circle cx="200" cy="160" r="90" stroke="#E63746" strokeOpacity="0.25" strokeDasharray="4 10" />
              <circle cx="200" cy="160" r="130" stroke="#0B1428" strokeOpacity="0.12" strokeDasharray="2 8" />
              <g stroke="#0B1428" strokeOpacity="0.15" strokeWidth="1.5">
                <line x1="90" y1="80" x2="200" y2="160" />
                <line x1="200" y1="160" x2="320" y2="100" />
                <line x1="200" y1="160" x2="260" y2="260" />
                <line x1="200" y1="160" x2="110" y2="230" />
              </g>
              <g fill="#E63746">
                <circle cx="90" cy="80" r="5" />
                <circle cx="320" cy="100" r="4" />
                <circle cx="260" cy="260" r="5" />
                <circle cx="110" cy="230" r="4" />
              </g>
              <circle cx="200" cy="160" r="7" fill="#0B1428" />
            </svg>
          </div>
        </div>

        {/* Contact form */}
        <div className="contact-form-col">
          <div className="contact-form-card">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form-fields">
              <div className="contact-form-row">
                <div className="contact-form-field">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-form-field">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 12345 67890"
                  />
                </div>
                <div className="contact-form-field">
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div className="contact-form-field">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  {SUBJECTS.map((s) => (
                    <option value={s} key={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-form-field">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project or inquiry..."
                  rows={5}
                />
              </div>

              <button className="contact-form-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send className="contact-form-submit-icon" />}
              </button>

              <div className={`contact-form-success${showSuccess ? " show" : ""}`}>
                Thanks! Your message has been sent. We&apos;ll get back to you within
                24 hours.
              </div>

              <div className={`contact-form-error${errorMsg ? " show" : ""}`}>
                {errorMsg}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
