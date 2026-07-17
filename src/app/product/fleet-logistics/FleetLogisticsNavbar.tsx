"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Menu, X } from "lucide-react";
import { LOGO } from "@/data/media";
import ConsultButton from "@/components/ConsultButton";

/** Fleet & Logistics is a single-page scroll experience, so its navbar links
 * to in-page sections (with a scroll-spy active state) instead of other routes.
 * It runs this page's own red/cream scope and replaces the sitewide navy
 * <Navigation /> (hidden for this route in Navigation.tsx). */
const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "route", label: "The Route" },
  { id: "why", label: "Why Us" },
  { id: "faq", label: "FAQ" },
] as const;

export default function FleetLogisticsNavbar() {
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

    // The section whose top is nearest above the ~1/3 viewport line wins.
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
      <nav className="fl-nav">
        <Link href="/" aria-label="Maitrii Infotech home" className="shrink-0">
          <img src={LOGO} alt="Maitrii Infotech" className="h-8 w-auto md:h-9" />
        </Link>

        <div className="fl-nav-links">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              className={`fl-nav-link mn${active === s.id ? " fl-nav-link--active" : ""}`}
              aria-current={active === s.id ? "true" : undefined}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="fl-nav-right">
          <Link href="/product" className="fl-nav-back mn">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            All Products
          </Link>
          <ConsultButton variant="nav" label="Request Demo" href="/contact" />
        </div>

        <button
          type="button"
          className="fl-nav-hamburger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>

      <div className={`fl-mobile-menu${mobileOpen ? " fl-mobile-menu--open" : ""}`}>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollTo(s.id)}
            className={`fl-mobile-link mn${active === s.id ? " fl-nav-link--active" : ""}`}
            aria-current={active === s.id ? "true" : undefined}
          >
            {s.label}
          </button>
        ))}
        <Link href="/product" className="fl-mobile-link mn" onClick={() => setMobileOpen(false)}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          All Products
        </Link>
        <ConsultButton variant="nav" label="Request Demo" href="/contact" />
      </div>
    </>
  );
}
