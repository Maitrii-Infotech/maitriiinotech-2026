import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/seo";
import UtkarshTimeline from "./UtkarshTimeline";
import "./utkarsh.css";

const PROFILE_URL = `${SITE_URL}/about/utkarsh-goyal`;
const PHOTO = "/maitriiinfotechmedia/team/utkarsh-goyal.png";

export const metadata: Metadata = {
  title: "Utkarsh Goyal — CTO & Whole-time Director | Maitrii Infotech",
  description:
    "Utkarsh Goyal is the Chief Technology Officer & Whole-time Director of Maitrii Infotech Solutions and Promoter of Mentor Finmart — an engineer bridging financial domain expertise with modern fintech engineering.",
  alternates: { canonical: PROFILE_URL },
  openGraph: {
    title: "Utkarsh Goyal — CTO & Whole-time Director | Maitrii Infotech",
    description:
      "Technology leadership rooted in finance — driving Maitrii Infotech's engineering and Mentor Finmart's digital lending strategy.",
    url: PROFILE_URL,
    type: "profile",
    images: [{ url: `${SITE_URL}${PHOTO}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Utkarsh Goyal — CTO & Whole-time Director | Maitrii Infotech",
    description:
      "Technology leadership rooted in finance — driving Maitrii Infotech's engineering and Mentor Finmart's digital lending strategy.",
    images: [`${SITE_URL}${PHOTO}`],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${PROFILE_URL}#person`,
  name: "Utkarsh Goyal",
  jobTitle: "Chief Technology Officer & Whole-time Director",
  description:
    "Engineer and technology leader bridging financial domain expertise with modern fintech engineering. CTO & Whole-time Director of Maitrii Infotech Solutions and Promoter of Mentor Finmart.",
  url: PROFILE_URL,
  image: `${SITE_URL}${PHOTO}`,
  email: "utkarsh@maitriiinfotech.com",
  worksFor: { "@id": `${SITE_URL}/#organization` },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Manipal University" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  sameAs: ["https://www.linkedin.com/in/utkarshgoyal25"],
};

export default function UtkarshGoyalProfile() {
  return (
    <div className="page ug-page">
      {/* Inline (not next/script) so JS-less crawlers still see the schema. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
      />

      {/* Breadcrumb — a <div>, not <nav>: the sitewide `nav { position: fixed }`
          rule in portfolio.css targets any <nav> tag, which was making this
          breadcrumb float fixed over the page content while scrolling. */}
      <div className="ug-breadcrumb" role="navigation" aria-label="breadcrumb">
        <div className="ug-breadcrumb-inner">
          <Link href="/">Home</Link>
          <span aria-hidden>›</span>
          <Link href="/about">About Us</Link>
          <span aria-hidden>›</span>
          <span className="ug-current">Leadership — Utkarsh Goyal</span>
        </div>
      </div>

      {/* Hero */}
      <section className="ug-hero">
        <div className="ug-hero-inner">
          <div>
            <div className="ug-hero-tag">Technology Leadership · CTO</div>
            <h1 className="ug-hero-name">Utkarsh Goyal</h1>
            <p className="ug-hero-role">Chief Technology Officer &amp; Whole-time Director</p>
            <p className="ug-hero-company">
              Mentor Finmart Pvt. Ltd. &nbsp;·&nbsp; Maitrii Infotech Solutions Pvt. Ltd.
            </p>
            <div className="ug-hero-divider" />
            <p className="ug-hero-tagline">
              &ldquo;Bridging decades of financial expertise with modern technology — building the
              digital infrastructure that drives Maitrii&apos;s next chapter of growth.&rdquo;
            </p>
          </div>
          <div className="ug-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTO} alt="Utkarsh Goyal" />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="ug-stats-strip" role="region" aria-label="Key statistics">
        <div className="ug-stats-inner">
          <div className="ug-stat-item">
            <div className="ug-stat-num">4+</div>
            <div className="ug-stat-label">Years Experience</div>
          </div>
          <div className="ug-stat-item">
            <div className="ug-stat-num">20+</div>
            <div className="ug-stat-label">Products Shipped</div>
          </div>
          <div className="ug-stat-item">
            <div className="ug-stat-num">30</div>
            <div className="ug-stat-label">Person Tech Team</div>
          </div>
          <div className="ug-stat-item">
            <div className="ug-stat-num">5+</div>
            <div className="ug-stat-label">Global Clients</div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="ug-main-wrap">
        <main>
          {/* Bio */}
          <section className="ug-bio-section">
            <div className="ug-eyebrow">About</div>
            <h2 className="ug-section-title">
              A Technology Leader Built on Financial Foundations
            </h2>
            <p className="ug-bio-text">
              An engineer from <strong>Manipal University</strong> with 4+ years spanning the Finance
              and Information Technology sectors, Mr. Utkarsh Goyal serves as{" "}
              <strong>Promoter of Mentor Finmart Private Limited</strong> and{" "}
              <strong>Whole-time Director of Maitrii Infotech Solutions Private Limited</strong> — a
              30-person custom software development studio headquartered in Jaipur.
            </p>
            <p className="ug-bio-text">
              What sets Mr. Goyal apart is the rare combination of deep financial domain knowledge
              and hands-on engineering leadership. His career began at the intersection of credit
              analytics and operations — as a{" "}
              <strong>Credit Analyst at Dar Credit &amp; Capital</strong> and subsequently as{" "}
              <strong>Finance &amp; Operations Lead at Maitrii Finmart</strong> — before he
              channelled that experience into building the technology layer that modern financial
              services demand.
            </p>
            <p className="ug-bio-text">
              At Mentor Finmart, he has been{" "}
              <strong>instrumental in driving the Company&apos;s technology strategy</strong>,
              leveraging innovative digital solutions to enhance operational efficiency, strengthen
              information security, and accelerate digital transformation across the lending
              lifecycle — from borrower onboarding and KYC automation to EMI scheduling, loan
              management, and compliance reporting.
            </p>
            <p className="ug-bio-text">
              With expertise in{" "}
              <strong>
                software development, IT governance, enterprise technology, and process automation
              </strong>
              , Mr. Goyal leads all technology initiatives, ensuring that every system deployed is
              scalable, secure, and directly aligned to the business outcomes that matter for an
              RBI-licensed NBFC. His forward-looking vision has been central to modernising the
              Company&apos;s digital infrastructure and building a robust digital foundation for
              long-term growth.
            </p>
          </section>

          {/* Expertise */}
          <section className="ug-expertise-section">
            <div className="ug-eyebrow">Expertise</div>
            <h2 className="ug-section-title">Technology Leadership, Applied to Fintech</h2>
            <div className="ug-expertise-grid">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M9 9h6M9 12h6M9 15h4" />
                    </svg>
                  ),
                  title: "Digital Transformation",
                  desc: "Converting paper-based and spreadsheet-driven lending workflows into structured, auditable digital platforms — reducing errors and accelerating loan processing.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  ),
                  title: "IT Governance & Security",
                  desc: "Designing and implementing security architectures, access-control frameworks, and data isolation policies that meet RBI regulatory standards for NBFCs.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 8v4l3 3" />
                    </svg>
                  ),
                  title: "Process Automation",
                  desc: "Building automated EMI schedulers, KYC pipelines, payslip engines, and background job queues that remove repetitive manual coordination from operational workflows.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    </svg>
                  ),
                  title: "Fintech Product Architecture",
                  desc: "Architecting multi-tenant SaaS lending platforms with granular RBAC, Aadhaar/GST KYC integration, and plan-tiered feature gating — from LOS to collection management.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  ),
                  title: "Engineering Team Leadership",
                  desc: "Leading a 30-person cross-functional engineering team delivering web, mobile, and AI products across fintech, logistics, healthcare, and HR technology verticals.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  ),
                  title: "AI & Intelligent Automation",
                  desc: "Delivering role-aware AI assistants, LLM integrations, and Computer Vision applications — including LeafSense AI (custom YOLO + vision-LLM plant diagnosis) — that automate real business workflows.",
                },
              ].map((item) => (
                <div className="ug-expertise-card" key={item.title}>
                  <div className="ug-expertise-icon">{item.icon}</div>
                  <div className="ug-expertise-title">{item.title}</div>
                  <div className="ug-expertise-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Career timeline */}
          <section className="ug-timeline-section">
            <div className="ug-eyebrow">Career</div>
            <h2 className="ug-section-title">From Finance to Technology — The Leadership Arc</h2>
            <UtkarshTimeline />
          </section>

          {/* Tech stack */}
          <section>
            <div className="ug-eyebrow">Technology</div>
            <h2 className="ug-section-title">The Stack Behind the Vision</h2>
            <div className="ug-tech-grid">
              {[
                { label: "TypeScript" },
                { label: "Node.js" },
                { label: "React.js" },
                { label: "Next.js" },
                { label: "MongoDB" },
                { label: "PostgreSQL" },
                { label: "AWS EC2 / S3" },
                { label: "Docker" },
                { label: "CI/CD Pipelines" },
                { label: "OpenAI API" },
                { label: "LangChain RAG" },
                { label: "Computer Vision" },
                { label: "React Native" },
                { label: "Firebase" },
                { label: "Redis / BullMQ" },
                { label: "JWT / RBAC" },
                { label: "Razorpay" },
                { label: "Aadhaar / GST KYC" },
                { label: "Socket.IO" },
                { label: "PM2 / Nginx" },
                { label: "Python" },
                { label: "GitHub Actions" },
              ].map((t) => (
                <span className="ug-tech-pill" key={t.label}>
                  {t.label}
                </span>
              ))}
            </div>
          </section>
        </main>

        {/* Sidebar */}
        <aside className="ug-sidebar">
          {/* Quick facts */}
          <div className="ug-card">
            <div className="ug-card-header">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              At a Glance
            </div>
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                ),
                label: "Full Name",
                value: <>Mr. Utkarsh Goyal</>,
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                ),
                label: "Designation",
                value: (
                  <>
                    CTO &amp; Whole-time Director
                    <br />
                    Promoter, Mentor Finmart
                  </>
                ),
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                ),
                label: "Education",
                value: <>B.E., Manipal University</>,
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                label: "Location",
                value: <>Jaipur, Rajasthan, India</>,
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
                label: "Contact",
                value: <>utkarsh@maitriiinfotech.com</>,
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                ),
                label: "LinkedIn",
                value: <>linkedin.com/in/utkarshgoyal25</>,
              },
            ].map((fact) => (
              <div className="ug-fact-row" key={fact.label}>
                <div className="ug-fact-icon">{fact.icon}</div>
                <div>
                  <div className="ug-fact-label">{fact.label}</div>
                  <div className="ug-fact-value">{fact.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="ug-card">
            <div className="ug-card-header">
              <svg viewBox="0 0 24 24">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              Education
            </div>
            <div className="ug-edu-body">
              <div className="ug-edu-degree">Bachelor of Engineering</div>
              <div className="ug-edu-school">Manipal University</div>
              <div className="ug-edu-detail">
                Engineering foundations in computer science and systems design, supplemented by
                hands-on specialization in full-stack web technologies, cloud infrastructure, and
                applied AI.
              </div>
            </div>
          </div>

          {/* Compliance */}
          <div className="ug-card ug-compliance-card">
            <div className="ug-card-header">
              <svg viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Regulatory &amp; Compliance Focus
            </div>
            {[
              "RBI NBFC Technology Guidelines",
              "Aadhaar & KYC Compliance Workflows",
              "IT Security & Data Protection",
              "Granular RBAC (100+ Permissions)",
              "GST & Statutory Deduction Engines",
              "Audit Trails & Loan Lifecycle Logging",
            ].map((text) => (
              <div className="ug-compliance-item" key={text}>
                <div className="ug-compliance-check">
                  <svg viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="ug-compliance-text">{text}</div>
              </div>
            ))}
          </div>

          {/* Digital portfolio */}
          <div className="ug-card">
            <div className="ug-card-header">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
              Digital Portfolio
            </div>
            {[
              { name: "FundFlick LOS", tag: "Fintech · Own IP" },
              { name: "LeafSense AI", tag: "CV · Production ML" },
              { name: "Fleet Logistics Platform", tag: "Client · Delivered" },
              { name: "Enterprise HRMS", tag: "Multi-Tenant SaaS" },
              { name: "Clinic Management System", tag: "Healthcare · Live" },
              { name: "Job Referral Marketplace", tag: "HR-Tech · Own IP" },
            ].map((p) => (
              <div className="ug-platform-row" key={p.name}>
                <div className="ug-platform-name">{p.name}</div>
                <div className="ug-platform-tag">{p.tag}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Philosophy */}
      <section className="ug-philosophy-strip" aria-label="Leadership philosophy">
        <div className="ug-philosophy-inner">
          <div className="ug-philosophy-label">Leadership Philosophy</div>
          <blockquote className="ug-philosophy-quote">
            &ldquo;Good ideas die in bad software. My job is to make sure that never happens — by
            building technology that is as rigorous in its engineering as the financial products it
            serves.&rdquo;
          </blockquote>
          <div className="ug-philosophy-attribution">
            — Utkarsh Goyal, CTO &amp; Whole-time Director, Maitrii Infotech Solutions Pvt. Ltd.
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="ug-initiatives-section" aria-label="Key technology initiatives">
        <div className="ug-initiatives-inner">
          <div className="ug-initiatives-header">
            <div className="ug-eyebrow">Strategic Initiatives</div>
            <h2 className="ug-section-title">Technology Driving Maitrii&apos;s Growth</h2>
          </div>
          <div className="ug-initiatives-grid">
            <div className="ug-initiative-card">
              <div className="ug-initiative-num">01 / LENDING DIGITISATION</div>
              <div className="ug-initiative-title">End-to-End Digital Loan Journey</div>
              <div className="ug-initiative-desc">
                Replacing physical application forms with a fully digital borrower onboarding flow —
                from eligibility check and Aadhaar KYC verification through credit appraisal,
                sanction, disbursement, and repayment — reducing loan processing time and
                documentation errors.
              </div>
              <span className="ug-badge">In Deployment</span>
            </div>
            <div className="ug-initiative-card">
              <div className="ug-initiative-num">02 / INFRASTRUCTURE</div>
              <div className="ug-initiative-title">Secure Cloud Migration &amp; Scalability</div>
              <div className="ug-initiative-desc">
                Migrating critical operational systems to AWS-managed cloud infrastructure with
                automated CI/CD pipelines, zero-downtime deployments, and proactive monitoring —
                ensuring high uptime across all customer-facing platforms.
              </div>
              <span className="ug-badge">Ongoing</span>
            </div>
            <div className="ug-initiative-card">
              <div className="ug-initiative-num">03 / AI INTEGRATION</div>
              <div className="ug-initiative-title">Intelligent Automation for Lending Operations</div>
              <div className="ug-initiative-desc">
                Embedding AI-assisted decisioning tools, automated EMI calculation engines, and
                intelligent document processing workflows that reduce manual underwriting effort and
                improve processing accuracy across Maitrii&apos;s loan portfolio.
              </div>
              <span className="ug-badge">In Research</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="ug-footer-cta">
        <div className="ug-footer-cta-label">Get in Touch</div>
        <h2 className="ug-footer-cta-headline">Technology Enquiries &amp; Partnerships</h2>
        <p className="ug-footer-cta-sub">
          For technology collaboration, fintech partnerships, or enterprise software enquiries —
          reach out directly.
        </p>
        <div className="ug-cta-buttons">
          <a href="mailto:utkarsh@maitriiinfotech.com" className="ug-btn ug-btn-primary">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Send an Email
          </a>
          <a
            href="https://www.linkedin.com/in/utkarshgoyal25"
            target="_blank"
            rel="noopener noreferrer"
            className="ug-btn ug-btn-ghost"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            Connect on LinkedIn
          </a>
          <Link href="/about" className="ug-btn ug-btn-ghost">
            ← Back to About
          </Link>
        </div>
      </section>
    </div>
  );
}
