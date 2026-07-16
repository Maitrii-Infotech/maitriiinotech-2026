"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  ClipboardList,
  Stethoscope,
  HeartPulse,
  FileLock2,
  Building2,
  ShieldCheck,
  Activity,
  LineChart,
  ArrowLeft,
  ArrowUpRight,
  Plus,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import ConsultButton from "@/components/ConsultButton";

/* ------------------------------------------------------------------ *
 * Bespoke Clinic Management experience — dark, clinical "Clinic OS"
 * with an ECG heartbeat pulse as the connective motif (deliberately the
 * opposite of the fleet page's light/warm truck-route). Navy/blue theme
 * (.cl-scope in clinic.css). Content is local + icons imported here so no
 * data crosses the Server→Client prop boundary.
 * ------------------------------------------------------------------ */

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  span: "wide" | "std";
};

const FEATURES: Feature[] = [
  {
    icon: CalendarCheck,
    title: "Appointment Scheduling",
    description:
      "Online booking with auto doctor allocation, SMS/email reminders and a live queue — no more front-desk phone chaos.",
    span: "wide",
  },
  {
    icon: ClipboardList,
    title: "Patient Records",
    description: "Centralized digital charts with instant search across visit and treatment history.",
    span: "std",
  },
  {
    icon: Stethoscope,
    title: "Doctor Management",
    description: "Rosters, availability and consultation queues, all in one control room.",
    span: "std",
  },
  {
    icon: HeartPulse,
    title: "Treatment History",
    description: "Prescriptions, diagnoses and follow-ups tracked across every patient visit.",
    span: "std",
  },
  {
    icon: FileLock2,
    title: "Secure Health Data",
    description: "Role-based access and encryption keep sensitive patient data protected.",
    span: "std",
  },
  {
    icon: Building2,
    title: "Multi-Clinic Support",
    description:
      "Run every branch from a single dashboard — branch-specific rosters, centralized billing and reporting.",
    span: "wide",
  },
];

const STATS = [
  { to: 40, suffix: "k+", label: "Patient records managed" },
  { to: 60, suffix: "%", label: "Less front-desk paperwork" },
  { to: 99, suffix: ".9%", label: "Secure cloud uptime" },
];

const REASONS: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: HeartPulse,
    title: "Patient-First Care",
    desc: "Smooth online booking, automated reminders and hassle-free prescription templates.",
  },
  {
    icon: Building2,
    title: "Multi-Branch Control",
    desc: "Manage schedules, doctor rosters and centralized billing across every location.",
  },
  {
    icon: ShieldCheck,
    title: "Robust Security",
    desc: "Medical histories and patient profiles protected with encrypted data vaulting.",
  },
  {
    icon: LineChart,
    title: "Audit & Insights",
    desc: "Monitor revenue streams, appointment traffic and medical stock logs instantly.",
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Can I manage patient records and histories securely?",
    a: "Yes — encrypted patient profiles, medical histories, prescription logs and secure storage that follows standard data-security practices.",
  },
  {
    q: "Does the platform support multi-branch clinic operations?",
    a: "Yes. Track multiple locations, configure branch-specific doctor schedules and manage centralized billing from one dashboard.",
  },
  {
    q: "How does appointment scheduling work for patients?",
    a: "Patients book slots through a customizable portal. The system auto-allocates doctors by availability, sends reminders and manages queue status in real-time.",
  },
  {
    q: "Can I generate billing reports and track inventory?",
    a: "Absolutely. Track medical inventory, get low-stock alerts and auto-generate billing, tax and revenue reports.",
  },
];

// A repeating ECG/heartbeat waveform — the page's signature line.
const ECG_D =
  "M0 60 H150 l14 -40 l10 78 l14 -92 l12 54 H360 l14 -40 l10 78 l14 -92 l12 54 H720 l14 -40 l10 78 l14 -92 l12 54 H1080 l14 -40 l10 78 l14 -92 l12 54 H1440";

export default function ClinicExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 1000px)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const q = <T extends Element = HTMLElement>(sel: string) =>
      Array.from(root.querySelectorAll<T>(sel));

    const ctx = gsap.context(() => {
      // ---- Static fallback ----
      if (reduce || isMobile) {
        gsap.set(
          q(
            ".cl-hero-line span, .cl-hero-badge, .cl-hero-sub, .cl-hero-cta, .cl-lead .cl-word, .cl-chip, .cl-stat, .cl-bento-card, .cl-why-row, .cl-faq-item, .cl-cta-inner > *"
          ),
          { opacity: 1, y: 0, clearProps: "transform" }
        );
        root.querySelectorAll<HTMLElement>(".cl-stat-num").forEach((el) => {
          el.textContent = String(el.dataset.to ?? "");
        });
        return;
      }

      // ---- Cursor spotlight on the hero ----
      // NB: this raw listener must be torn down by hand — ctx.revert() only
      // reverts GSAP tweens, not addEventListener.
      let cleanupGlow: (() => void) | undefined;
      const glow = root.querySelector<HTMLElement>(".cl-hero-glow");
      const hero = root.querySelector<HTMLElement>(".cl-hero");
      if (glow && hero && fine) {
        const xTo = gsap.quickTo(glow, "--mx", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(glow, "--my", { duration: 0.5, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
        };
        hero.addEventListener("pointermove", onMove);
        cleanupGlow = () => hero.removeEventListener("pointermove", onMove);
        gsap.to(glow, { opacity: 1, duration: 0.6 });
      }

      // ---- Hero entrance ----
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(".cl-hero-line span", { yPercent: 120, duration: 1.1, stagger: 0.12 })
        .from(".cl-hero-badge", { y: 20, opacity: 0, duration: 0.7 }, "-=0.7")
        .from(".cl-hero-sub", { y: 24, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".cl-hero-cta", { y: 24, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".cl-hero-ecg", { opacity: 0, duration: 0.8 }, "-=0.4");

      gsap.to(".cl-hero-media", {
        yPercent: 16,
        ease: "none",
        scrollTrigger: { trigger: ".cl-hero", start: "top top", end: "bottom top", scrub: true },
      });

      // ---- Hero ECG: draw once, then a glowing pulse dot runs the line ----
      const heroLine = root.querySelector<SVGPathElement>(".cl-hero-ecg-path");
      const heroDot = root.querySelector<HTMLElement>(".cl-hero-ecg-dot");
      if (heroLine) {
        gsap.fromTo(
          heroLine,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut", delay: 0.6 }
        );
      }
      if (heroDot) {
        gsap.to(heroDot, {
          motionPath: { path: ".cl-hero-ecg-path", align: ".cl-hero-ecg-path", alignOrigin: [0.5, 0.5] },
          duration: 4,
          ease: "none",
          repeat: -1,
          delay: 1.4,
        });
      }

      // ---- Lead words + chips + stat counters ----
      gsap.from(".cl-lead .cl-word", {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cl-intro", start: "top 75%", once: true },
      });
      gsap.from(".cl-chip", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ".cl-chips", start: "top 88%", once: true },
      });
      q<HTMLElement>(".cl-stat-num").forEach((el) => {
        const to = Number(el.dataset.to ?? 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });
      gsap.from(".cl-stat", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cl-stats", start: "top 85%", once: true },
      });

      // ---- Divider ECG draws on scroll ----
      q<SVGPathElement>(".cl-divider-path").forEach((p) => {
        gsap.fromTo(
          p,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: p, start: "top 90%", end: "top 40%", scrub: 1 },
          }
        );
      });

      // ---- Bento feature cards ----
      ScrollTrigger.batch(root.querySelectorAll(".cl-bento-card"), {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 46,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
          }),
      });

      // ---- Why rows (light section) ----
      q<HTMLElement>(".cl-why-row").forEach((row) => {
        gsap.from(row, {
          x: -50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });
      });

      // ---- FAQ + CTA ----
      gsap.from(".cl-faq-item", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cl-faq", start: "top 80%", once: true },
      });
      gsap.from(".cl-cta-inner > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cl-cta", start: "top 80%", once: true },
      });

      const refresh = () => ScrollTrigger.refresh();
      const t = window.setTimeout(refresh, 400);
      window.addEventListener("load", refresh);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener("load", refresh);
        cleanupGlow?.();
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="cl-experience" ref={rootRef}>
      {/* ===================== HERO ===================== */}
      <section className="cl-hero" id="overview">
        <video
          className="cl-hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/video/clinic-hero.mp4" type="video/mp4" />
        </video>
        <div className="cl-hero-scrim" aria-hidden />
        <div className="cl-hero-grid" aria-hidden />
        <div className="cl-hero-glow" aria-hidden />

        <div className="cl-hero-inner">
          <span className="cl-hero-badge mn">
            <span className="cl-hero-badge-pulse" aria-hidden />
            Healthcare Software
          </span>

          <h1 className="cl-hero-title font-rader">
            <span className="cl-hero-line">
              <span>Clinic</span>
            </span>
            <span className="cl-hero-line">
              <span>Management</span>
            </span>
          </h1>

          <p className="cl-hero-sub font-narrow">
            One system from the front desk to the doctor&apos;s cabin —
            appointments, patient records and billing, always in sync.
          </p>

          <div className="cl-hero-cta">
            <ConsultButton variant="hero" label="Request Demo ↗" href="/contact" />
            <Link href="/product" className="cl-outline-btn mn">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All Products
            </Link>
          </div>
        </div>

        {/* signature heartbeat line */}
        <svg className="cl-hero-ecg" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" aria-hidden>
          <path
            className="cl-hero-ecg-path"
            d={ECG_D}
            pathLength={1}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>
        <span className="cl-hero-ecg-dot" aria-hidden />
      </section>

      {/* ===================== INTRO + STATS ===================== */}
      <section className="cl-intro">
        <p className="cl-eyebrow mn">( Patient Records / Live )</p>
        <p className="cl-lead font-rader">
          {"Cut the paperwork and the front-desk chaos so your team can focus on care."
            .split(" ")
            .map((w, i) => (
              <span className="cl-word-wrap" key={`${w}-${i}`}>
                <span className="cl-word">{w}</span>
              </span>
            ))}
        </p>

        <div className="cl-chips">
          {["Healthcare", "SaaS", "Multi-Clinic"].map((t) => (
            <span className="cl-chip mn" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="cl-stats">
          {STATS.map((s) => (
            <div className="cl-stat" key={s.label}>
              <p className="cl-stat-value font-rader">
                <span className="cl-stat-num" data-to={s.to}>
                  0
                </span>
                <span className="cl-stat-suffix">{s.suffix}</span>
              </p>
              <p className="cl-stat-label font-narrow">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* divider */}
      <div className="cl-divider" aria-hidden>
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path
            className="cl-divider-path"
            d="M0 40 H520 l12 -26 l9 52 l12 -60 l10 34 H920 l12 -26 l9 52 l12 -60 l10 34 H1440"
            pathLength={1}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>
      </div>

      {/* ===================== CAPABILITIES (bento) ===================== */}
      <section className="cl-cap" id="capabilities">
        <div className="cl-cap-head">
          <p className="cl-eyebrow mn">( Capabilities )</p>
          <h2 className="cl-cap-title font-rader">Everything the clinic runs on</h2>
        </div>

        <div className="cl-bento">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <article className={`cl-bento-card cl-bento-card--${f.span}`} key={f.title}>
                <span className="cl-bento-icon" aria-hidden>
                  <Icon />
                </span>
                <h3 className="cl-bento-title font-rader">{f.title}</h3>
                <p className="cl-bento-desc font-narrow">{f.description}</p>
                <Activity className="cl-bento-mark" aria-hidden />
              </article>
            );
          })}
        </div>
      </section>

      {/* ===================== WHY (light contrast band) ===================== */}
      <section className="cl-why" id="why">
        <div className="cl-why-head">
          <p className="cl-eyebrow cl-eyebrow--ink mn">( Why Clinic Suite )</p>
          <h2 className="cl-why-title font-rader">
            Built for
            <br />
            modern practices
          </h2>
          <p className="cl-why-sub font-narrow">
            A secure, comprehensive platform for appointments, patient files and
            branch billing — designed around how clinics actually run.
          </p>
        </div>

        <div className="cl-why-list">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <div className="cl-why-row" key={r.title}>
                <span className="cl-why-num mn">0{i + 1}</span>
                <span className="cl-why-icon" aria-hidden>
                  <Icon />
                </span>
                <div className="cl-why-body">
                  <h3 className="cl-why-row-title font-rader">{r.title}</h3>
                  <p className="cl-why-row-desc font-narrow">{r.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="cl-faq" id="faq">
        <p className="cl-eyebrow mn">( FAQ )</p>
        <h2 className="cl-faq-title font-rader">Questions from the front desk</h2>
        <div className="cl-faq-list">
          {FAQ.map((f, i) => {
            const open = openFaq === i;
            return (
              <div className={`cl-faq-item${open ? " cl-faq-item--open" : ""}`} key={f.q}>
                <button
                  type="button"
                  className="cl-faq-q"
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  aria-expanded={open}
                >
                  <span className="font-rader">{f.q}</span>
                  <span className="cl-faq-icon" aria-hidden>
                    <Plus />
                  </span>
                </button>
                <div className="cl-faq-a-wrap">
                  <p className="cl-faq-a font-narrow">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="cl-cta">
        <div className="cl-cta-inner">
          <span className="cl-cta-pulse" aria-hidden>
            <HeartPulse />
          </span>
          <h2 className="cl-cta-title font-rader">Ready to modernize your clinic?</h2>
          <p className="cl-cta-sub font-narrow">
            Join clinics that run appointments, records and billing without the
            paperwork — from a single, secure dashboard.
          </p>
          <div className="cl-cta-actions">
            <ConsultButton variant="hero" label="Get Started ↗" href="/contact" />
            <Link href="/product" className="cl-outline-btn cl-outline-btn--light mn">
              Explore Other Products
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
