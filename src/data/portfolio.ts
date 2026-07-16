// Real project data — ported from maitriiinfotech.com/portfolio.

const BANNER = "/maitriiinfotechmedia/projectbanner";

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  results: string;
  image: string;
  link?: string;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: "Lamsor Exports",
    category: "Web Development",
    description: "Premium international exporter platform for dehydrated products, spices, and agricultural goods.",
    technologies: ["Next.js", "AWS S3", "Tailwind CSS"],
    results: "Seamless global supply chain presence",
    image: `${BANNER}/lamsorexport.avif`,
    link: "https://www.lamsorexports.com/",
  },
  {
    title: "Aakhri Pal",
    category: "Web Platform",
    description: "Online end-of-life planning and legacy documentation platform helping families secure documents, assets, and wishes.",
    technologies: ["React JS", "Tailwind CSS", "Firebase"],
    results: "Secure digital legacy & planning for thousands of families",
    image: `${BANNER}/aakhripal.png`,
    link: "https://aakhripal.com/",
  },
  {
    title: "GardenGenAI",
    category: "AI & Web Development",
    description: "Plant Identifier, Leaf Snap, and Plant Care for Flora Information.",
    technologies: ["AI/ML", "Computer Vision", "React Native"],
    results: "Advanced plant recognition & care automation",
    image: `${BANNER}/gennai2-16x10.jpg`,
    link: "/product/gardengenai",
  },
  {
    title: "SkillLink",
    category: "AI Platform",
    description: "AI-powered talent matching for precision hiring.",
    technologies: ["AI/ML", "Next.js", "Matching Algorithm"],
    results: "Smarter hiring decisions",
    image: `${BANNER}/skilllink.png`,
  },
  {
    title: "HPCL",
    category: "Robotics & Automation",
    description:
      "AI automation with vision and robotics for autonomous heavy vehicle refueling.",
    technologies: ["Robotics", "Computer Vision", "IoT"],
    results: "Improved safety & automation efficiency",
    image: `${BANNER}/HPCL.png`,
  },
  {
    title: "LLM Fine-Tuning",
    category: "AI Solutions",
    description: "Fine-tuned compact LLMs outperform GPT models in domain-specific tasks.",
    technologies: ["AI/ML", "LLMs", "Python"],
    results: "Higher domain accuracy",
    image: `${BANNER}/LLm%20trunning.png`,
  },
  {
    title: "Pollstar",
    category: "Web Development",
    description:
      "Full-stack platform offering real-time insights and analytics for live entertainment.",
    technologies: ["React", "Node.js", "Real-time"],
    results: "Real-time analytics delivery",
    image: `${BANNER}/poll%20star.png`,
  },
  {
    title: "Genda Phool",
    category: "E-commerce",
    description: "Online flower marketplace for rituals, events, gifting, and celebrations.",
    technologies: ["E-commerce", "Next.js", "Stripe"],
    results: "Boosted online sales",
    image: `${BANNER}/gendaPhool%20(1).png`,
  },
  {
    title: "Meal Boy",
    category: "Food Delivery",
    description: "Food delivery platform with live order tracking and fast delivery.",
    technologies: ["React", "JavaScript", "HTML"],
    results: "Improved customer experience",
    image: `${BANNER}/MeealBoy.png`,
  },
  {
    title: "ANJ Enterprises",
    category: "Interior Design",
    description: "Creative interior design solutions blending style and functionality.",
    technologies: ["React", "JavaScript", "MongoDB"],
    results: "Enhanced brand presence",
    image: `${BANNER}/ANJ.png`,
  },
  {
    title: "Tareek.ca",
    category: "Social Platform",
    description: "Relationship platform helping people build meaningful connections.",
    technologies: ["React", "Node.js", "MongoDB"],
    results: "Higher user engagement",
    image: `${BANNER}/tareek.png`,
  },
  {
    title: "Customer Relationship Management",
    category: "Enterprise Software",
    description: "Centralized CRM to manage customer interactions and sales pipelines.",
    technologies: ["SalesForce", "Node.js", "MongoDB"],
    results: "Improved sales conversion",
    image: `${BANNER}/crm1.png`,
  },
  {
    title: "Haul Automation",
    category: "Industrial Automation",
    description: "Robotic haul automation for autonomous vehicle refueling.",
    technologies: ["Python", "Computer Vision", "IoT"],
    results: "Reduced human intervention",
    image: `${BANNER}/automation.jpeg`,
  },
  {
    title: "Lead Management",
    category: "Sales Automation",
    description: "Automated lead capture, tracking, and follow-ups.",
    technologies: ["Android", "Flutter", "Kotlin"],
    results: "Higher lead conversion rates",
    image: `${BANNER}/lead.jpg`,
  },
  {
    title: "Doctor Management",
    category: "Healthcare Software",
    description: "Doctor, appointment, and patient management system.",
    technologies: ["React", "Node.js", "MongoDB"],
    results: "Efficient clinic operations",
    image: `${BANNER}/doctorclinc.jpg`,
  },
];
