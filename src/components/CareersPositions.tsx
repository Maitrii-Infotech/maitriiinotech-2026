"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { JobPosting } from "@/data/careers";
import CareersApplyModal from "@/components/CareersApplyModal";

/** "Current Opportunities" job listing for the Careers page. */
export default function CareersPositions() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applyingTo, setApplyingTo] = useState<JobPosting | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/careers/jobs")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && data.ok) setJobs(data.jobs);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="careers-positions">
      <div className="ai-section-header animate-fade-up">
        <span className="mn ai-section-badge">
          <span className="ai-section-dot animate-pulse" />
          Open Positions
        </span>
        <h2>Current Opportunities</h2>
      </div>

      <div className="careers-jobs">
        {jobs.map((job, index) => (
          <div
            className="careers-job-card animate-fade-up"
            key={job.id}
            style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
          >
            <div className="careers-job-info">
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <div className="careers-job-tags">
                <span className="mn careers-job-tag">{job.type}</span>
                <span className="mn careers-job-tag">{job.location}</span>
                <span className="mn careers-job-tag">{job.experience}</span>
              </div>
            </div>
            <button
              className="ai-cta-btn careers-job-apply"
              onClick={() => setApplyingTo(job)}
            >
              Apply Now
              <ArrowRight className="ai-cta-btn-icon" />
            </button>
          </div>
        ))}
      </div>

      {applyingTo && (
        <CareersApplyModal job={applyingTo} onClose={() => setApplyingTo(null)} />
      )}
    </section>
  );
}
