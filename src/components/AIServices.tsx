import { Brain, FileText, Eye, Sparkles, Layers, TrendingUp } from "lucide-react";

const SERVICES = [
  {
    icon: Brain,
    title: "Machine Learning",
    description:
      "Smarter algorithms, sharper insights. ML solutions that give your business an edge in decision-making and automation.",
  },
  {
    icon: FileText,
    title: "Natural Language Processing",
    description:
      "Turn raw text into business gold, with advanced NLP models that understand, process, and respond like a pro.",
  },
  {
    icon: Eye,
    title: "Computer Vision Models",
    description:
      "From pixels to patterns, AI-powered vision that detects, tracks, and optimizes with highest precision.",
  },
  {
    icon: Sparkles,
    title: "Generative Models",
    description:
      "AI that creates, innovates, and automates, because why settle for average when you can deliver excellence.",
  },
  {
    icon: Layers,
    title: "Deep Learning",
    description:
      "Neural networks that think deep so your business doesn't have to. Gain complex AI-driven intelligence.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description:
      "No more gut feel, reliable and accurate data-backed predictions that help you stay five steps ahead in the game.",
  },
];

/** "Our AI Services" — service capability grid. */
export default function AIServices() {
  return (
    <section className="ai-services">
      <div className="ai-section-header animate-fade-up">
        <span className="mn ai-section-badge">
          <span className="ai-section-dot animate-pulse" />
          Our AI Services
        </span>
        <h2>Let Your Creativity Flow</h2>
        <p>Our AI development service takes care of the rest</p>
      </div>

      <div className="ai-services-grid">
        {SERVICES.map((service, index) => (
          <div
            className="ai-service-card animate-fade-up"
            key={service.title}
            style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
          >
            <div className="ai-card-icon">
              <service.icon />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
