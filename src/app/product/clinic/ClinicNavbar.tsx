"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Menu, X } from "lucide-react";
import { LOGO } from "@/data/media";
import ConsultButton from "@/components/ConsultButton";

/** Clinic is a single-page scroll experience on its own dark navy scope, so
 * its navbar links to in-page sections (scroll-spy active state) and replaces
 * the sitewide <Navigation /> (hidden for this route in Navigation.tsx). */
const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "why", label: "Why Us" },
  { id: "faq", label: "FAQ" },
] as const;

export default function ClinicNavbar() {
  const [active, setActive] = useState<string>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    setMobileOpen(false);
    if (!el) return;
    const lenis = (window as unknown as {
      __lenis?: { scrollTo: (t: HTMLElement, o?: { offset?: number }) => void };
    }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -84 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className="cl-nav">
        <Link href="/" aria-label="Maitrii Infotech home" className="shrink-0">
          {/* white logo treatment via CSS filter (dark navbar) */}
          <img src={LOGO} alt="Maitrii Infotech" className="cl-nav-logo h-8 w-auto md:h-9" />
        </Link>

        <div className="cl-nav-links">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              className={`cl-nav-link mn${active === s.id ? " cl-nav-link--active" : ""}`}
              aria-current={active === s.id ? "true" : undefined}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="cl-nav-right">
          <Link href="/product" className="cl-nav-back mn">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            All Products
          </Link>
          <ConsultButton variant="nav" label="Request Demo" href="/contact" />
        </div>

        <button
          type="button"
          className="cl-nav-hamburger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>

      <div className={`cl-mobile-menu${mobileOpen ? " cl-mobile-menu--open" : ""}`}>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollTo(s.id)}
            className={`cl-mobile-link mn${active === s.id ? " cl-nav-link--active" : ""}`}
            aria-current={active === s.id ? "true" : undefined}
          >
            {s.label}
          </button>
        ))}
        <Link href="/product" className="cl-mobile-link mn" onClick={() => setMobileOpen(false)}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          All Products
        </Link>
        <ConsultButton variant="nav" label="Request Demo" href="/contact" />
      </div>
    </>
  );
}
