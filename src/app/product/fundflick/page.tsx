import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FundflickNavbar from "./FundflickNavbar";
import { FEATURE_LINKS, FUNDFLICK_URL } from "./data";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductTestimonials from "@/components/ProductTestimonials";
import Faq from "@/components/Faq";
import "./fundflick.css";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const TITLE = "FUNDFLICK | Lending Operations Suite";
const DESCRIPTION =
  "FUNDFLICK is a full-stack lending operations suite — HRMS, collection, loan origination & management, smart reports, and bookkeeping in one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/product/fundflick" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/product/fundflick`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/maitrii-infotech-logo.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FUNDFLICK_REASONS = [
  {
    title: "Anywhere, Everywhere",
    desc: "Run your entire operation from anywhere — native Android and iOS apps plus a full web app, always in sync wherever your team works.",
  },
  {
    title: "Secure & Compliant",
    desc: "Bank-grade data isolation, encrypted channels, and built-in audit trails that satisfy enterprise compliance.",
  },
  {
    title: "Smart Analytics",
    desc: "Make decisions with accurate business performance metrics, data trends, and clear interactive dashboards.",
  },
  {
    title: "Collaborative",
    desc: "Work seamlessly across resources, assign tasks directly, and streamline standard team pipelines.",
  },
];

const FUNDFLICK_TESTIMONIALS = [
  {
    id: 1,
    name: "Basant Goyal",
    role: "MD, Mentor Finmart Private Limited",
    quote: "Fundflick cut our loan approval from days to minutes. Origination, verification and disbursal finally live in one place.",
  },
  {
    id: 2,
    name: "Arjun Singh",
    role: "CEO, Shree Krishna Associate Private Limited",
    quote: "Our recovery teams log every visit with PTP and proof. Broken commitments dropped the moment we switched to Fundflick.",
  },
  {
    id: 3,
    name: "Girrish Gupta",
    role: "Director, GreenFin Private Limited",
    quote: "Eight-step applications with OCR KYC and CIBIL checks built in. Our underwriting is faster and far more consistent.",
  },
  {
    id: 4,
    name: "Arjun Patel",
    role: "Credit Head",
    quote: "Reducing-balance schedules, auto penalties, rescheduling — the entire loan lifecycle is one clean ledger now.",
  },
  {
    id: 5,
    name: "Radhika Meenakar",
    role: "Company Secretary",
    quote: "Double-entry books that reconcile themselves. Month-end went from a week of spreadsheets to a single afternoon.",
  },
];

const FUNDFLICK_FAQ = [
  {
    id: 1,
    question: "How quickly can I process loan applications with Fundflick?",
    answer: "With our AI-powered automation, most loan applications can be processed within minutes. Simple applications may take as little as 4-5 minutes, while more complex cases typically complete within 25-30 minutes, compared to traditional methods that can take days.",
  },
  {
    id: 2,
    question: "Can Fundflick integrate with my existing banking systems?",
    answer: "Yes, Fundflick offers seamless integration with existing systems and third-party integrations through our robust API infrastructure. Our technical team provides full support during the integration process.",
  },
  {
    id: 3,
    question: "What types of loans can I manage with Fundflick?",
    answer: "Fundflick supports all major loan types including Mortgage loans, Home loans, vehicle loans, business loans, MSME loans, and gold loans. The platform is flexible and can be customized for specialized loan products as well.",
  },
  {
    id: 4,
    question: "What kind of support do you provide?",
    answer: "We provide 24/7 technical support for Professional and Enterprise plans, with dedicated account managers for Enterprise customers. Our support includes phone, email, live chat, and comprehensive documentation and training resources.",
  },
  {
    id: 5,
    question: "How does the AI-powered verification work?",
    answer: "Our AI system automatically verifies documents, performs KYC checks, assesses creditworthiness, and detects fraud patterns on basis of business logics provided by you. It uses machine learning algorithms trained on millions of loan applications to make accurate decisions while reducing manual intervention by up to 90%.",
  },
  {
    id: 6,
    question: "Can I customize the platform for my brand?",
    answer: "Absolutely! Our Enterprise plan includes white-label options where you can customize the platform with your branding, colors, logos, and even custom domain names. The interface can be tailored to match your organization's look and feel.",
  },
];

export default function FundflickPage() {
  return (
    <div className="ff-scope">
      <FundflickNavbar />

      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-white px-6 pt-20 pb-28 md:px-12 md:pt-28 md:pb-36">
        {/* Decorative SVG Backdrop (Clean Concentric Circles & Grid) */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden>
          <svg className="h-full w-full opacity-70" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="ff-hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0, 0, 0, 0.025)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ff-hero-grid)" />
            
            {/* Top Right Concentric Circles (Blue Theme) */}
            <circle cx="90%" cy="15%" r="220" fill="var(--ff-blue)" fillOpacity="0.04" />
            <circle cx="90%" cy="15%" r="220" stroke="var(--ff-blue)" strokeWidth="1.5" strokeOpacity="0.15" />
            <circle cx="90%" cy="15%" r="150" stroke="var(--ff-blue)" strokeWidth="1" strokeOpacity="0.1" strokeDasharray="5 5" />
            
            {/* Bottom Left Concentric Circles (Violet Theme) */}
            <circle cx="10%" cy="85%" r="180" fill="var(--ff-violet)" fillOpacity="0.04" />
            <circle cx="10%" cy="85%" r="180" stroke="var(--ff-violet)" strokeWidth="1.5" strokeOpacity="0.12" />
            <circle cx="10%" cy="85%" r="120" stroke="var(--ff-violet)" strokeWidth="1" strokeOpacity="0.08" strokeDasharray="5 5" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="mn inline-flex items-center gap-2 rounded-full border border-black/5 bg-(--ff-blue-tint) px-4 py-2 text-(--ff-blue)">
            <span className="h-2 w-2 rounded-full bg-(--ff-emerald) animate-pulse" />
            Lending Operations Suite
          </span>

          <h1 className="mt-6 font-rader text-4xl font-bold text-(--ff-navy) md:text-6xl">
            Run lending ops on <span className="ff-gradient-text">one platform</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-narrow text-lg text-(--ff-slate)">
            FUNDFLICK brings HRMS, collections, loan origination &amp; management,
            smart reports, and bookkeeping together — built for NBFCs and lenders
            who need visibility without the spreadsheet chaos.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={FUNDFLICK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-(--ff-blue) px-7 py-3.5 font-narrow font-semibold text-white transition-colors hover:bg-(--ff-navy)"
            >
              Visit Fundflick
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-7 py-3.5 font-narrow font-semibold text-(--ff-navy) transition-colors hover:bg-slate-50"
            >
              Talk to Maitrii Infotech
            </Link>
          </div>
        </div>

        {/* Product preview */}
        <div className="relative z-10 mx-auto mt-16 max-w-4xl">
          <div className="ff-card overflow-hidden rounded-2xl bg-white p-2">
            <video className="w-full rounded-xl" muted loop playsInline autoPlay preload="metadata">
              <source src="/products/fundflick.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mn inline-flex items-center rounded-full border border-black/5 bg-(--ff-blue-tint) px-4 py-2 text-(--ff-blue)">
            What&apos;s inside
          </span>
          <h2 className="mt-5 font-rader text-3xl font-bold text-(--ff-navy) md:text-4xl">
            Seven modules, one suite
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_LINKS.map((feature) => (
            <a
              key={feature.href}
              href={feature.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ff-card ff-card-hover group flex flex-col gap-4 bg-white p-6"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-lg transition-transform group-hover:scale-110 ${feature.tint}`}>
                <feature.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-rader text-lg font-semibold text-(--ff-navy)">{feature.label}</h3>
                <p className="mt-1 font-narrow text-sm text-(--ff-slate)">{feature.desc}</p>
              </div>
              <span className="mn mt-auto inline-flex items-center gap-1 text-xs text-(--ff-blue)">
                Learn more
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs
        eyebrow="( Why Fundflick )"
        title={
          <>
            Built for
            <br />
            lending
            <br />
            operations
          </>
        }
        subtitle="A complete, zero-friction suite designed to replace spreadsheet chaos and fragmented tools."
        reasons={FUNDFLICK_REASONS}
        theme={{
          bg: "var(--ff-canvas-light)",
          text: "var(--ff-navy)",
          accent: "var(--ff-blue)",
        }}
      />

      {/* Testimonials */}
      <ProductTestimonials
        items={FUNDFLICK_TESTIMONIALS}
        theme={{
          eyebrowText: "text-(--ff-blue)",
          eyebrowBg: "bg-(--ff-blue-tint)",
          titleText: "text-(--ff-navy)",
          cardBg: "bg-white",
          cardBorder: "border-black/5",
          nameText: "text-(--ff-navy)",
          roleText: "text-(--ff-slate)",
          quoteText: "text-(--ff-navy)/90",
        }}
      />

      {/* FAQ */}
      <Faq
        items={FUNDFLICK_FAQ}
        theme={{
          eyebrowText: "text-(--ff-blue)",
          eyebrowBg: "bg-(--ff-blue-tint)",
          titleText: "text-(--ff-navy)",
          questionText: "text-(--ff-navy)",
          answerText: "text-(--ff-slate)",
          border: "border-black/5",
          accentHover: "hover:text-(--ff-blue)",
        }}
      />

      {/* CTA */}
      <section className="px-6 pb-24 md:px-12">
        <div className="ff-card mx-auto max-w-4xl bg-(--ff-navy) px-8 py-14 text-center md:px-16">
          <h2 className="font-rader text-3xl font-bold text-white md:text-4xl">
            Ready to modernize your lending operations?
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-narrow text-white/70">
            See FUNDFLICK in action, or talk to Maitrii Infotech about building
            your own platform like it.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={FUNDFLICK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-(--ff-blue) px-7 py-3.5 font-narrow font-semibold text-white transition-colors hover:bg-white hover:text-(--ff-navy)"
            >
              Visit Fundflick
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-narrow font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Other Products
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/5 px-6 py-8 text-center">
        <p className="mn text-xs text-(--ff-slate)">
          © {new Date().getFullYear()} Fundflick · Lending Operations Suite ·{" "}
          <Link href="/product" className="text-(--ff-blue) hover:underline">
            Back to Maitrii Infotech
          </Link>
        </p>
      </footer>

      {/* Floating CTA Button */}
      <a
        href={FUNDFLICK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[998] flex items-center gap-2.5 rounded-full bg-(--ff-navy) px-5 py-3 font-narrow text-sm font-bold text-white shadow-2xl transition-all duration-300 hover:bg-(--ff-blue) hover:-translate-y-1 hover:scale-105 active:scale-95 group border border-white/10"
        title="Visit Live Website"
      >
        {/* Pulse indicator */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-(--ff-emerald) opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-(--ff-emerald)"></span>
        </span>
        <span>Visit Fundflick</span>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  );
}

