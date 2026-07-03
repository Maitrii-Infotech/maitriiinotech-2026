import Link from "next/link";
import { ArrowRight } from "lucide-react";

const JOBS = [
  {
    title: "Full Stack Developer",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "2-5 years",
    description: "Join our engineering team to build scalable web applications using MERN.",
  },
  {
    title: "Mobile App Developer",
    type: "Full-time",
    location: "Jaipur",
    experience: "2-5 years",
    description: "Develop cross-platform mobile applications using React Native, Flutter, Swift.",
  },
  {
    title: "DevOps Engineer",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "3-5 years",
    description: "Manage cloud infrastructure and implement CI/CD pipelines for our projects.",
  },
];

/** "Current Opportunities" job listing for the Careers page. */
export default function CareersPositions() {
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
        {JOBS.map((job, index) => (
          <div
            className="careers-job-card animate-fade-up"
            key={job.title}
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
            <Link className="ai-cta-btn careers-job-apply" href="/contact">
              Apply Now
              <ArrowRight className="ai-cta-btn-icon" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
