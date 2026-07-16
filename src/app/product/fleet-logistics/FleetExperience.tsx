"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Route,
  Truck,
  Fuel,
  PackageCheck,
  Radar,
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
 * Bespoke Fleet & Logistics experience — a single scroll journey where
 * a delivery truck drives a dashed route down the whole page and each
 * "waypoint" (feature / milestone) reveals as it passes. Fleet-only:
 * lives in the /product/fleet-logistics route, styled by fleet-logistics.css
 * under `.fl-scope` (red + cream). Content is kept local (plain data +
 * icons imported here) so nothing crosses a Server→Client prop boundary.
 * ------------------------------------------------------------------ */

type Waypoint = { icon: LucideIcon; title: string; description: string; tag: string };

const WAYPOINTS: Waypoint[] = [
  {
    icon: MapPin,
    title: "Live GPS Tracking",
    description:
      "Monitor every vehicle's real-time location and status on one live map — no radio calls, no guesswork.",
    tag: "Location",
  },
  {
    icon: Route,
    title: "Route Optimization",
    description:
      "Cut fuel costs and delivery times with routes recalculated on live traffic, distance and priority.",
    tag: "Routing",
  },
  {
    icon: Truck,
    title: "Fleet Management",
    description:
      "Manage vehicles, drivers and assignments across your entire fleet from a single control room.",
    tag: "Fleet",
  },
  {
    icon: Fuel,
    title: "Fuel & Maintenance",
    description:
      "Log fuel usage and get ahead of servicing with automated, mileage-based maintenance alerts.",
    tag: "Upkeep",
  },
  {
    icon: PackageCheck,
    title: "Delivery Management",
    description:
      "Track consignments end-to-end with proof-of-delivery, geofence alerts and live status updates.",
    tag: "Delivery",
  },
  {
    icon: Radar,
    title: "Driver Monitoring",
    description:
      "Keep tabs on driver behaviour, trip history and performance with a full audit trail per route.",
    tag: "Drivers",
  },
];

const STATS: { to: number; suffix: string; label: string }[] = [
  { to: 24, suffix: "/7", label: "Live fleet visibility" },
  { to: 30, suffix: "%", label: "Lower fuel spend" },
  { to: 99, suffix: ".9%", label: "Tracking uptime" },
];

const REASONS: { n: string; title: string; desc: string }[] = [
  {
    n: "01",
    title: "Live GPS Tracking",
    desc: "Know where every shipment and truck is at any moment with real-time location mapping.",
  },
  {
    n: "02",
    title: "Smart Optimization",
    desc: "Reduce travel duration and fuel burn by calculating optimized routes on live traffic.",
  },
  {
    n: "03",
    title: "Maintenance Alerts",
    desc: "Prevent costly breakdowns with automated service scheduling, logs and alerts.",
  },
  {
    n: "04",
    title: "Instant Billing",
    desc: "Generate itemized trip manifests, driver allowances and invoices automatically.",
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Can we track vehicles and consignments in real-time?",
    a: "Yes — the system integrates with GPS devices and mobile apps for real-time location, ETAs and geofencing alerts.",
  },
  {
    q: "How does route optimization work?",
    a: "Our routing engine calculates the most efficient paths from live traffic, distance and delivery priority, saving fuel and time.",
  },
  {
    q: "Can we manage driver schedules and maintenance logs?",
    a: "Absolutely. Schedule driver shifts, track service records, set automated maintenance alerts and log fuel expenses.",
  },
  {
    q: "Does it support automated invoice generation?",
    a: "Yes. The billing module auto-calculates cost by distance, weight or custom tables and generates GST-compliant invoices instantly.",
  },
];

/* Serpentine road that snakes down the whole waypoints section. Weaves far
   left ↔ far right so the side-view truck stays roughly horizontal and each
   waypoint card sits in the pocket opposite the road. Drawn into a
   preserveAspectRatio="none" SVG, so it stretches to the section height while
   GSAP MotionPath still aligns the truck via the SVG's screen matrix. */
const ROAD_D =
  "M 600 -60 C 600 140, 220 160, 220 320 S 980 520, 980 720 S 220 920, 220 1120 S 980 1320, 980 1520 S 220 1720, 220 1920 S 980 2120, 980 2320 S 600 2520, 600 2680";

export default function FleetExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 1000px)").matches;

    const q = <T extends Element = HTMLElement>(sel: string) =>
      Array.from(root.querySelectorAll<T>(sel));

    const runCounters = () => {
      root.querySelectorAll<HTMLElement>(".fl-stat-num").forEach((el) => {
        el.textContent = String(el.dataset.to ?? "");
      });
    };

    const ctx = gsap.context(() => {
      // ---- Static fallback: everything visible, no motion ----
      if (reduce || isMobile) {
        gsap.set(
          q(
            ".fl-hero-line, .fl-hero-sub, .fl-hero-cta, .fl-manifest-lead, .fl-chip, .fl-stat, .fl-waypoint, .fl-why-row, .fl-faq-item, .fl-dest-inner"
          ),
          { opacity: 1, y: 0, clearProps: "transform" }
        );
        runCounters();
        return;
      }

      // ---- Hero entrance ----
      const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      heroTl
        .from(".fl-hero-line span", {
          yPercent: 120,
          duration: 1.1,
          stagger: 0.12,
        })
        .from(".fl-hero-badge", { y: 20, opacity: 0, duration: 0.7 }, "-=0.7")
        .from(".fl-hero-sub", { y: 24, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".fl-hero-cta", { y: 24, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".fl-hero-scroll", { opacity: 0, duration: 0.6 }, "-=0.3");

      gsap.to(".fl-hero-media", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".fl-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // ---- Manifest lead + chips + stat counters ----
      gsap.from(".fl-manifest-lead .fl-word", {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".fl-manifest", start: "top 75%", once: true },
      });

      gsap.from(".fl-chip", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ".fl-chips", start: "top 85%", once: true },
      });

      q<HTMLElement>(".fl-stat-num").forEach((el) => {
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

      gsap.from(".fl-stat", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".fl-stats", start: "top 85%", once: true },
      });

      // ---- The route: truck drives the road, trail draws behind it ----
      const truck = root.querySelector<HTMLElement>(".fl-truck");
      const trail = root.querySelector<SVGPathElement>(".fl-road-trail");

      if (truck) {
        gsap.to(truck, {
          opacity: 1,
          duration: 0.4,
          scrollTrigger: { trigger: ".fl-route", start: "top 78%", once: true },
        });
        gsap.to(truck, {
          motionPath: {
            path: "#fl-road-path",
            align: "#fl-road-path",
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
          },
          ease: "none",
          scrollTrigger: {
            trigger: ".fl-route",
            start: "top 60%",
            end: "bottom 75%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      if (trail) {
        gsap.to(trail, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".fl-route",
            start: "top 60%",
            end: "bottom 75%",
            scrub: 1,
          },
        });
      }

      // ---- Waypoint cards reveal from their road side ----
      q<HTMLElement>(".fl-waypoint").forEach((wp) => {
        const fromLeft = wp.classList.contains("fl-waypoint--left");
        gsap.from(wp, {
          x: fromLeft ? -70 : 70,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: wp, start: "top 82%", once: true },
        });
        const node = wp.querySelector(".fl-node");
        if (node) {
          gsap.from(node, {
            scale: 0,
            duration: 0.5,
            ease: "back.out(2.4)",
            scrollTrigger: { trigger: wp, start: "top 82%", once: true },
          });
        }
      });

      // ---- Why milestones ----
      q<HTMLElement>(".fl-why-row").forEach((row) => {
        const line = row.querySelector(".fl-why-line");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });
        if (line) tl.from(line, { scaleX: 0, duration: 0.7, ease: "power3.inOut" });
        tl.from(
          row.querySelector(".fl-why-body"),
          { y: 36, opacity: 0, duration: 0.7, ease: "power3.out" },
          "-=0.45"
        );
      });

      // ---- FAQ + destination ----
      gsap.from(".fl-faq-item", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".fl-faq", start: "top 80%", once: true },
      });

      gsap.from(".fl-dest-inner > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".fl-dest", start: "top 78%", once: true },
      });

      // Positions depend on images/fonts; recompute once settled.
      const refresh = () => ScrollTrigger.refresh();
      const t = window.setTimeout(refresh, 400);
      window.addEventListener("load", refresh);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener("load", refresh);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="fl-experience" ref={rootRef}>
      {/* ===================== HERO ===================== */}
      <section className="fl-hero">
        <video
          className="fl-hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/plan/truck_preview.png"
        >
          <source src="/video/truckhero.mp4" type="video/mp4" />
        </video>
        <div className="fl-hero-scrim" aria-hidden />

        <div className="fl-hero-inner">
          <span className="fl-hero-badge mn">
            <span className="fl-hero-badge-dot" aria-hidden />
            Logistics Software
          </span>

          <h1 className="fl-hero-title font-rader">
            <span className="fl-hero-line">
              <span>Fleet &amp;</span>
            </span>
            <span className="fl-hero-line">
              <span>Logistics</span>
            </span>
          </h1>

          <p className="fl-hero-sub font-narrow">
            Real-time fleet intelligence for businesses that move goods and
            people — track, route and manage your entire fleet from one
            dashboard.
          </p>

          <div className="fl-hero-cta">
            <ConsultButton variant="hero" label="Request Demo ↗" href="/contact" />
            <Link href="/product" className="fl-outline-btn mn">
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All Products
            </Link>
          </div>
        </div>

        <div className="fl-hero-scroll mn" aria-hidden>
          <span>Scroll the route</span>
          <span className="fl-hero-scroll-track">
            <span className="fl-hero-scroll-dot" />
          </span>
        </div>
      </section>

      {/* =================== MANIFEST + STATS =================== */}
      <section className="fl-manifest" id="overview">
        <p className="fl-manifest-eyebrow mn">( Cargo Manifest )</p>
        <p className="fl-manifest-lead font-rader">
          {"A logistics cockpit built for dispatchers who need visibility — not guesswork."
            .split(" ")
            .map((w, i) => (
              <span className="fl-word-wrap" key={`${w}-${i}`}>
                <span className="fl-word">{w}</span>
              </span>
            ))}
        </p>

        <div className="fl-chips">
          {["Logistics", "SaaS", "Real-Time Tracking"].map((t) => (
            <span className="fl-chip mn" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="fl-stats">
          {STATS.map((s) => (
            <div className="fl-stat" key={s.label}>
              <p className="fl-stat-value font-rader">
                <span className="fl-stat-num" data-to={s.to}>
                  0
                </span>
                <span className="fl-stat-suffix">{s.suffix}</span>
              </p>
              <p className="fl-stat-label font-narrow">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== THE ROUTE ===================== */}
      <section className="fl-route" id="route">
        <div className="fl-route-head">
          <p className="fl-route-eyebrow mn">( The Route )</p>
          <h2 className="fl-route-title font-rader">
            Every capability, one journey
          </h2>
        </div>

        <svg
          className="fl-road"
          viewBox="0 0 1200 2640"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            id="fl-road-path"
            d={ROAD_D}
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 22"
            opacity="0.35"
          />
          <path
            className="fl-road-trail"
            d={ROAD_D}
            pathLength={1}
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>

        {/* the truck */}
        <div className="fl-truck" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/plan/truck%20(1).svg" alt="" className="fl-truck-img" />
        </div>

        <div className="fl-waypoints">
          {WAYPOINTS.map((w, i) => {
            const side = i % 2 === 0 ? "right" : "left";
            const Icon = w.icon;
            return (
              <div
                className={`fl-waypoint fl-waypoint--${side}`}
                key={w.title}
              >
                <div className="fl-waypoint-card">
                  <span className="fl-node" aria-hidden />
                  <span className="fl-waypoint-index mn">
                    0{i + 1} / {w.tag}
                  </span>
                  <span className="fl-waypoint-icon" aria-hidden>
                    <Icon />
                  </span>
                  <h3 className="fl-waypoint-title font-rader">{w.title}</h3>
                  <p className="fl-waypoint-desc font-narrow">{w.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== WHY ===================== */}
      <section className="fl-why" id="why">
        <div className="fl-why-left">
          <p className="fl-why-eyebrow mn">( Why Fleet Intelligence )</p>
          <h2 className="fl-why-heading font-rader">
            Built for
            <br />
            fleet
            <br />
            operators
          </h2>
          <p className="fl-why-sub font-narrow">
            An intelligent logistics cockpit designed to optimize routing, fuel
            spend and driver operations.
          </p>
        </div>

        <div className="fl-why-right">
          {REASONS.map((r) => (
            <div className="fl-why-row" key={r.n}>
              <span className="fl-why-line" aria-hidden />
              <div className="fl-why-body">
                <span className="fl-why-num mn">{r.n}</span>
                <div className="fl-why-content">
                  <h3 className="fl-why-row-title font-rader">{r.title}</h3>
                  <p className="fl-why-row-desc font-narrow">{r.desc}</p>
                </div>
                <span className="fl-why-arrow" aria-hidden>
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="fl-faq" id="faq">
        <p className="fl-faq-eyebrow mn">( FAQ )</p>
        <h2 className="fl-faq-title font-rader">Questions from the depot</h2>
        <div className="fl-faq-list">
          {FAQ.map((f, i) => {
            const open = openFaq === i;
            return (
              <div
                className={`fl-faq-item${open ? " fl-faq-item--open" : ""}`}
                key={f.q}
              >
                <button
                  type="button"
                  className="fl-faq-q"
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  aria-expanded={open}
                >
                  <span className="font-rader">{f.q}</span>
                  <span className="fl-faq-icon" aria-hidden>
                    <Plus />
                  </span>
                </button>
                <div className="fl-faq-a-wrap">
                  <p className="fl-faq-a font-narrow">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== DESTINATION / CTA ===================== */}
      <section className="fl-dest">
        <div className="fl-dest-inner">
          <span className="fl-dest-pin" aria-hidden>
            <MapPin />
          </span>
          <h2 className="fl-dest-title font-rader">
            Ready to take control of your fleet?
          </h2>
          <p className="fl-dest-sub font-narrow">
            Join fleet operators who trust our platform for real-time tracking,
            routing and maintenance management.
          </p>
          <div className="fl-dest-cta">
            <ConsultButton variant="hero" label="Get Started ↗" href="/contact" />
            <Link href="/product" className="fl-outline-btn fl-outline-btn--dark mn">
              Explore Other Products
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
