// Services data — ported from maitriiinfotech.com/services.
import type { LucideIcon } from "lucide-react";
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

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "mvp-development",
    icon: Rocket,
    title: "MVP Development",
    description:
      "Transform your idea into a market-ready MVP with rapid development and agile validation.",
    features: [
      "Idea Validation",
      "Rapid Prototyping",
      "Agile Development",
      "User Feedback Integration",
      "Scalable Architecture",
      "Go-to-Market Support",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "PostgreSQL"],
  },
  {
    slug: "business-automation",
    icon: Workflow,
    title: "Business Automation",
    description:
      "Streamlining and optimizing business processes through smart automation and digital workflows.",
    features: [
      "Workflow Automation",
      "Process Optimization",
      "CRM & ERP Automation",
      "API Integrations",
      "Reporting & Dashboards",
      "Operational Analytics",
    ],
    technologies: ["Node.js", "Python", "Zapier", "Power Automate", "PostgreSQL", "MongoDB"],
  },
  {
    slug: "ai-machine-learning",
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Transformative AI solutions including predictive analytics, computer vision, and intelligent automation.",
    features: [
      "Predictive Analytics",
      "Machine Learning Models",
      "Computer Vision",
      "Natural Language Processing",
      "AI Automation",
      "Data Modeling",
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "OpenAI", "Scikit-learn", "AWS"],
  },
  {
    slug: "software-design",
    icon: PencilRuler,
    title: "Software Design",
    description:
      "Crafting scalable, intuitive software solutions with strong architectural foundations.",
    features: [
      "System Architecture Design",
      "Requirement Analysis",
      "Scalable Design Patterns",
      "Technical Documentation",
      "Performance Optimization",
      "Security Planning",
    ],
    technologies: ["UML", "Microservices", "REST APIs", "GraphQL", "Docker"],
  },
  {
    slug: "web-development",
    icon: Globe,
    title: "Web Application Development",
    description:
      "Custom web applications built with modern frameworks for performance and scalability.",
    features: [
      "Custom Web Applications",
      "E-commerce Platforms",
      "Progressive Web Apps (PWA)",
      "API Development & Integration",
      "CMS Development",
      "Maintenance & Support",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB"],
  },
  {
    slug: "mobile-app-development",
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps delivering seamless iOS and Android experiences.",
    features: [
      "Native iOS Development",
      "Native Android Development",
      "Cross-platform Apps",
      "Mobile UI/UX Design",
      "App Store Deployment",
      "Maintenance & Support",
    ],
    technologies: ["React Native", "Flutter", "Kotlin", "Swift", "Firebase"],
  },
  {
    slug: "llm-fine-tuning",
    icon: BrainCircuit,
    title: "LLM Fine-Tuning",
    description:
      "Fine-tuning Large Language Models for domain-specific and enterprise use cases.",
    features: [
      "Custom LLM Training",
      "Prompt Engineering",
      "Domain Adaptation",
      "Model Evaluation",
      "Performance Optimization",
      "Secure AI Deployment",
    ],
    technologies: ["OpenAI", "LangChain", "Hugging Face", "Python", "Vector Databases"],
  },
  {
    slug: "shopify-development",
    icon: ShoppingBag,
    title: "Shopify Development",
    description:
      "Custom Shopify stores with advanced features and third-party integrations.",
    features: [
      "Custom Shopify Stores",
      "Theme Customization",
      "Shopify App Integration",
      "Payment Gateway Setup",
      "Performance Optimization",
      "Store Maintenance",
    ],
    technologies: ["Shopify", "Liquid", "JavaScript", "React", "Shopify APIs"],
  },
  {
    slug: "ui-ux-design",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that creates engaging and intuitive digital experiences.",
    features: [
      "User Research",
      "Wireframing & Prototyping",
      "Visual Design",
      "Design Systems",
      "Usability Testing",
      "Brand Identity",
    ],
    technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Zeplin"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
