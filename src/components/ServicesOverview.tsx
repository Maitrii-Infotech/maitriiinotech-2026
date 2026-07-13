import {
  Rocket,
  Workflow,
  Brain,
  PencilRuler,
  Globe,
  Smartphone,
  BrainCircuit,
  ShoppingBag,
  Palette,
} from "lucide-react";

const OVERVIEW = [
  {
    icon: Rocket,
    title: "MVP Development",
    description:
      "Transform your idea into a market-ready minimum viable product with rapid development and agile methodologies, ensuring faster validation and real-user feedback for continuous improvement.",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    description:
      "Streamlining and optimizing business processes to accelerate growth, reduce manual effort, and improve overall efficiency through smart automation and digital transformation strategies.",
  },
  {
    icon: Brain,
    title: "AI and Machine Learning Solutions",
    description:
      "Pioneering transformative AI solutions including predictive analytics, computer vision, and intelligent automation across various domains to drive smarter business decisions and innovation.",
  },
  {
    icon: PencilRuler,
    title: "Software Design",
    description:
      "Crafting intuitive and functional software solutions with user-centric design principles that enhance usability, scalability, and maintainability for long-term product success.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom web applications built with modern frameworks like Next.js and React for optimal performance, scalability, and seamless integration with backend systems.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps using React Native that deliver seamless user experiences, robust performance, and visually engaging interfaces tailored for your audience.",
  },
  {
    icon: BrainCircuit,
    title: "LLM Fine-Tuning",
    description:
      "Providing specialized services in fine-tuning Large Language Models for specific industry applications, enhancing performance and contextual understanding to meet unique business needs.",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Development",
    description:
      "Custom Shopify stores with advanced features, themes, and third-party app integrations that help businesses build powerful online presences and boost sales effectively.",
  },
  {
    icon: Palette,
    title: "UI/UX Designing",
    description:
      "User-centered design solutions combining beautiful aesthetics with functional, intuitive interfaces to enhance user satisfaction, engagement, and brand identity across platforms.",
  },
];

/** Services page overview grid — reuses the .ai-service-card pattern from AIServices. */
export default function ServicesOverview() {
  return (
    <section className="ai-services">
      <div className="ai-section-header services-header-wide animate-fade-up">
        <span className="mn ai-section-badge">
          <span className="ai-section-dot animate-pulse" />
          What We Do
        </span>
        <h2>Transform Your Business Idea with our Custom Technology Solutions</h2>
        <p>
          At our company, development is more than just writing code. We offer a
          comprehensive range of technology development services tailored to your
          needs. We focus on the entire product with the end user in mind, ensuring
          a seamless experience. Our feature ownership approach means our
          programmers not only implement new features but also guarantee their
          stability throughout the delivery cycle.
        </p>
      </div>

      <div className="ai-services-grid">
        {OVERVIEW.map((service, index) => (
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
