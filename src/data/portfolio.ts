// Real project data — ported from maitrii_portfolio_FINAL.md (July 2026, 21 projects).

const BANNER = "/maitriiinfotechmedia/projectbanner";
const SHOT = "/newporjectiamges";

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  results: string;
  /** Optional — cards without a screenshot fall back to a gradient tile (see ProjectShowcase). */
  image?: string;
  link?: string;
  /** Private-client project — shows a "Confidential" badge instead of the client identity. */
  confidential?: boolean;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: "FundFlick",
    category: "Fintech & Payments",
    description:
      "A full-stack SaaS platform covering loan origination, collection, bookkeeping, HRMS, task management, and smart reporting — built and owned by Maitrii Infotech.",
    technologies: ["Next.js", "PostgreSQL", "Multi-Tenant Architecture", "RBAC"],
    results: "Own product — end-to-end lending SaaS, live",
    image: `${SHOT}/fundlfick.png`,
    link: "https://fundflick.in",
  },
  {
    title: "Genie AI",
    category: "AI & Machine Learning",
    description:
      "A custom-trained YOLO + GPT-4o plant disease diagnosis app — live on Google Play Store. Not a wrapper. A real ML pipeline with species detection, structured pathology analysis, and treatment product matching.",
    technologies: ["YOLOv8 (custom)", "GPT-4o", "React Native", "FastAPI"],
    results: "Live on Google Play Store",
    image: `${SHOT}/genaai-garden.png`,
    link: "/product/gardengenai",
  },
  {
    title: "Chronicle",
    category: "Mobile Apps",
    description:
      'A subscription-based mobile app letting users build a personal profile — Q&A, photo albums, and legacy content — and grant trusted "Protectors" granular access. Live on both App Store and Google Play.',
    technologies: ["React Native", "Expo SDK 54", "Node.js", "MongoDB"],
    results: "Live on App Store & Google Play",
    image: `${SHOT}/Chronicle.png`,
    confidential: true,
  },
  {
    title: "WhatsApp AI Automation Platform",
    category: "AI & Machine Learning",
    description:
      "A full-stack WhatsApp automation platform that handles incoming customer conversations using a RAG knowledge base — with natural typing indicators, multi-agent orchestration, and always-available human override.",
    technologies: ["LangChain", "OpenAI API", "RAG Pipeline", "Socket.IO"],
    results: "24/7 automated customer coverage",
    image: `${SHOT}/whatsappapi.png`,
    confidential: true,
  },
  {
    title: "Fleet & Logistics TMS",
    category: "Logistics & Operations",
    description:
      "A complete Transportation Management System with live GPS fleet tracking, admin and client portals, end-to-end dispatch workflows, and full billing and ledger reconciliation — live in production.",
    technologies: ["Next.js", "GPS Telematics API", "Socket.IO", "PWA"],
    results: "Live in production, real-time fleet visibility",
    image: `${SHOT}/fleet.jpeg`,
    link: "/product/fleet-logistics",
    confidential: true,
  },
  {
    title: "HRMS & Payroll Platform",
    category: "HR Tech",
    description:
      "A multi-tenant HRMS with automated payroll, facial recognition attendance, an AI HR assistant, and PF/ESI/TDS statutory compliance — live and in use at Maitrii Infotech.",
    technologies: ["React.js", "Node.js", "OpenAI API", "Puppeteer"],
    results: "100% elimination of manual payroll, live internally",
    image: `${SHOT}/hrms.png`,
  },
  {
    title: "SparkServe DMS",
    category: "Logistics & Operations",
    description:
      "A complete DMS covering every stage of a vehicle service visit — digital intake, token queue, job cards, multi-technician assignment, inventory, TVS-standard invoicing, and gate pass clearance.",
    technologies: ["React.js", "AWS Rekognition OCR", "Redis", "MongoDB"],
    results: "Billing time cut from 10–15 min to under 60s",
    image: `${SHOT}/dbmssparkserv.png`,
  },
  {
    title: "Campaign Portal",
    category: "AI & Machine Learning",
    description:
      "A production-grade multi-channel campaign platform dispatching bulk Email, SMS, and IVR voice campaigns through a fully queue-driven, event-based pipeline.",
    technologies: ["Node.js", "AWS SQS/SES", "Redis", "React.js"],
    results: "35% throughput gain, 100K+ messages/day",
    image: `${SHOT}/campaignprottal.png`,
    confidential: true,
  },
  {
    title: "Aakhripal",
    category: "Mobile Apps",
    description:
      "A secure SaaS for individuals to record assets, digital accounts, nominees, and final wishes — with family access gated behind verified death-certificate release.",
    technologies: ["React 18", "Firebase", "Razorpay", "Framer Motion"],
    results: "Live SaaS, ₹5,100 lifetime pricing",
    image: `${SHOT}/akhirpal.png`,
    link: "https://aakhripal.com",
  },
  {
    title: "Lamsor Exports",
    category: "E-Commerce",
    description:
      "A full-stack B2B digital commerce portal for a premium natural stone exporter — enabling international trade buyers to discover, filter, wishlist, and inquire around the clock.",
    technologies: ["Next.js 16", "MongoDB", "Cloudinary", "GSAP"],
    results: "Live and indexed in international search",
    image: `${SHOT}/lamsorexport.png`,
    link: "https://www.lamsorexports.com/",
  },
  {
    title: "Pollstar",
    category: "Web Development",
    description:
      "Web platform development for Pollstar — the authoritative source for live entertainment industry data, concert tours, ticket information, and venue analytics serving the global music industry.",
    technologies: ["Web Development", "Frontend Engineering", "Performance Optimization"],
    results: "International production-standard delivery",
    image: `${SHOT}/pollstar.png`,
    link: "https://www.pollstar.com/",
  },
  {
    title: "Job Referral Marketplace",
    category: "HR Tech",
    description:
      "A multi-sided marketplace connecting job seekers with employees at verified companies — with payment escrow, automated refund protection via BullMQ, real-time chat, and 3D immersive UI.",
    technologies: ["React 19", "Three.js", "Node.js", "BullMQ"],
    results: "Built-in financial protection, own product",
    image: `${SHOT}/jobreffreal.png`,
  },
  {
    title: "Dr. Gunjan Mittal Clinic",
    category: "Healthcare",
    description:
      "A digital clinic and pharmacy management system for a gynaecology clinic in Agra — patient records, prescription management, batch-level pharmacy inventory, and multi-format PDF billing.",
    technologies: ["React", "Node.js", "MongoDB", "jsPDF"],
    results: "Faster intake, live at a 4.8★ Agra clinic",
    image: `${SHOT}/doctor.jpeg`,
    link: "/product/clinic",
  },
  {
    title: "PetalLoop",
    category: "E-Commerce",
    description:
      "A floral subscription platform with wallet-based checkout, recurring delivery scheduling, automated route planning, and a full customer support ticket system.",
    technologies: ["React", "Prisma ORM", "PostgreSQL", "Razorpay"],
    results: "Automated recurring revenue model",
    image: `${SHOT}/PetalLoop.png`,
    confidential: true,
  },
  {
    title: "Axis",
    category: "Mobile Apps",
    description:
      "A mobile dating application built around a proprietary compatibility matching algorithm — moving beyond swipe-based mechanics to deeper, intent-driven connections.",
    technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
    results: "Differentiated, matching-first platform",
    image: `${SHOT}/axis.png`,
    confidential: true,
  },
  {
    title: "Garden Genie Shopify Store",
    category: "E-Commerce",
    description:
      "A Shopify e-commerce store for Garden Genie — live on Amazon, Flipkart, Zepto, Swiggy Instamart, BigBasket, and DMart Ready simultaneously.",
    technologies: ["Shopify", "D2C E-Commerce"],
    results: "Live on 6 major Indian retail platforms",
    image: `${BANNER}/gennai.png`,
    link: "https://gardengenie.in",
  },
  {
    title: "BiteRun",
    category: "Logistics & Operations",
    description:
      "A full food delivery platform with real-time order tracking, restaurant management dashboard, and delivery partner coordination — across customer, restaurant, and driver interfaces.",
    technologies: ["React", "Node.js", "MongoDB", "Google Maps"],
    results: "Real-time visibility across all parties",
    confidential: true,
  },
  {
    title: "Lead Generation System",
    category: "AI & Machine Learning",
    description:
      "An internal outreach and lead capture system built by Maitrii for its own business development — automating prospect discovery, enrichment, and multi-touch email sequence management.",
    technologies: ["Node.js", "React", "MongoDB", "Email Automation"],
    results: "Powers Maitrii's own BD operations daily",
  },
  {
    title: "Invoicing System",
    category: "Fintech & Payments",
    description:
      "A digital invoicing platform replacing manual invoice creation with structured, trackable, exportable billing workflows for a growing business.",
    technologies: ["React", "Node.js", "MongoDB", "PDF Generation"],
    results: "Structured, fully digital billing",
  },
  {
    title: "The Way Advisor",
    category: "Fintech & Payments",
    description:
      "A clean, professional digital platform for a financial advisory firm — designed and delivered, awaiting client go-live.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    results: "Design complete, production-ready",
  },
  {
    title: "ANJ Enterprises",
    category: "Interior Design",
    description:
      "A premium digital presence for an interior design and architecture studio — portfolio showcase, project galleries, and client inquiry capture. Design delivered, awaiting launch.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    results: "Design complete, production-ready",
    image: `${BANNER}/ANJ.png`,
  },
];
