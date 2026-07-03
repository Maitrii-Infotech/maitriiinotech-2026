import { Coffee, GraduationCap, Heart, Zap, Users, Briefcase } from "lucide-react";

const BENEFITS = [
  {
    icon: Coffee,
    title: "Flexible Work",
    description: "Remote-friendly with flexible hours that fit your life.",
  },
  {
    icon: GraduationCap,
    title: "Learning Budget",
    description: "Annual budget for courses & certifications to grow your skills.",
  },
  {
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive coverage for you and your family.",
  },
  {
    icon: Zap,
    title: "Fast Growth",
    description: "Clear career progression paths as you level up.",
  },
  {
    icon: Users,
    title: "Great Team",
    description: "Collaborate with talented, supportive peers every day.",
  },
  {
    icon: Briefcase,
    title: "Exciting Projects",
    description: "Work on diverse, high-impact projects that matter.",
  },
];

/** "Benefits & Perks" grid for the Careers page. */
export default function CareersBenefits() {
  return (
    <section className="ai-services">
      <div className="ai-section-header animate-fade-up">
        <span className="mn ai-section-badge">
          <span className="ai-section-dot animate-pulse" />
          Why Join Us
        </span>
        <h2>Benefits &amp; Perks</h2>
      </div>

      <div className="ai-services-grid">
        {BENEFITS.map((benefit, index) => (
          <div
            className="ai-service-card animate-fade-up"
            key={benefit.title}
            style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
          >
            <div className="ai-card-icon">
              <benefit.icon />
            </div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
