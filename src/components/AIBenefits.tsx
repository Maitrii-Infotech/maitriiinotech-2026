import { Zap, BarChart3, MessageSquare, Rocket } from "lucide-react";

const BENEFITS = [
  {
    icon: Zap,
    title: "Automate & Accelerate",
    description:
      "Streamline workflows and free up valuable time. Automate repetitive tasks so your team can focus on innovation.",
  },
  {
    icon: BarChart3,
    title: "Decide Smarter",
    description:
      "Turn data into powerful, real-time insights. Empower every decision with AI-driven analytics that never sleep.",
  },
  {
    icon: MessageSquare,
    title: "Delight Customers",
    description:
      "Personalize experiences like never before. Engage customers instantly with intelligent, human-like interactions.",
  },
  {
    icon: Rocket,
    title: "Scale Without Limits",
    description:
      "Grow faster while reducing costs and errors. Build systems that adapt and expand effortlessly as you do.",
  },
];

/** "Transform Your Business with AI" benefits grid. */
export default function AIBenefits() {
  return (
    <section className="ai-benefits">
      <div className="ai-section-header animate-fade-up">
        <span className="mn ai-section-badge">
          <span className="ai-section-dot animate-pulse" />
          Why AI?
        </span>
        <h2>Transform Your Business with AI</h2>
      </div>

      <div className="ai-benefits-grid">
        {BENEFITS.map((benefit, index) => (
          <div
            className="ai-benefit-card animate-fade-up"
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
