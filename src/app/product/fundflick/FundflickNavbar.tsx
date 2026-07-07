"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { FEATURE_LINKS, FUNDFLICK_URL } from "./data";
import FundflickLogo from "./FundflickLogo";

/** Ported from fundflick.in's own Navbar.tsx — re-themed colors kept as
 * FUNDFLICK's own brand (see fundflick.css), fonts switched to the
 * project's rader/narrow/mono. Feature/About/Contact links point at the
 * live fundflick.in site since those sub-pages aren't part of this project. */

export default function FundflickNavbar() {
  const [open, setOpen] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileFeaturesOpen(false);
  };

  const toggleMobileMenu = () => {
    if (open) setMobileFeaturesOpen(false);
    setOpen((value) => !value);
  };

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      document.body.style.overflow = "hidden";
      gsap.set(menu, { display: "flex" });
      if (reduce) {
        gsap.set(menu, { clipPath: "inset(0 0 0% 0)" });
        gsap.set(".ff-mnav-item", { y: 0, opacity: 1 });
        return;
      }
      gsap
        .timeline()
        .fromTo(
          menu,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power4.inOut" }
        )
        .fromTo(
          ".ff-mnav-item",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" },
          "-=0.2"
        );
    } else {
      document.body.style.overflow = "";
      if (reduce) {
        gsap.set(menu, { display: "none" });
        return;
      }
      gsap.to(menu, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.5,
        ease: "power4.inOut",
        onComplete: () => gsap.set(menu, { display: "none" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
        setMobileFeaturesOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-[999] flex items-center justify-between px-6 py-4 md:px-12 md:py-6 bg-white/80 backdrop-blur-sm border-b border-slate-100/60">
        <div className="flex items-center gap-3">
          <Link href="/product/fundflick" className="flex items-center text-(--ff-navy)">
            <FundflickLogo className="h-10 md:h-12 w-auto" />
          </Link>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12 font-narrow font-semibold tracking-tight text-slate-800">
          <div className="relative group">
            <button
              type="button"
              aria-haspopup="menu"
              className="flex items-center gap-1 text-sm transition-colors hover:text-(--ff-blue)"
            >
              Features
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="h-3.5 w-3.5 transition-transform group-hover:rotate-180">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="grid grid-flow-col grid-rows-4 auto-cols-[minmax(220px,1fr)] gap-x-1 rounded-2xl border border-slate-200/80 bg-white px-1 py-2 shadow-xl">
                {FEATURE_LINKS.map((feature) => (
                  <a
                    key={feature.href}
                    href={feature.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/item flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-slate-50"
                  >
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg transition-transform group-hover/item:scale-110 ${feature.tint}`}>
                      <feature.icon className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-900">{feature.label}</span>
                      <span className="text-[10px] font-medium text-slate-400">{feature.desc}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <a href={`${FUNDFLICK_URL}/about`} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-(--ff-blue)">
            About
          </a>
          <a href={`${FUNDFLICK_URL}/contactus`} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-(--ff-blue)">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={FUNDFLICK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center rounded-full bg-(--ff-blue) px-5 py-2.5 font-narrow text-sm font-semibold text-white transition-colors hover:bg-(--ff-navy)"
          >
            Visit Fundflick ↗
          </a>

          <button
            onClick={toggleMobileMenu}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-[1000] flex h-10 w-10 items-center justify-center text-slate-900 md:hidden"
          >
            <span className="relative block h-4 w-6">
              <span className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 block h-0.5 w-6 bg-current transition-all duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-[990] hidden flex-col bg-(--ff-canvas-dark) md:!hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <div className="relative flex-1 flex flex-col justify-center overflow-y-auto px-8 pt-24 pb-6">
          <Link
            href="/product"
            onClick={closeMobileMenu}
            className="ff-mnav-item flex items-baseline gap-5 border-b border-white/5 py-3.5"
          >
            <span className="mn text-xs text-(--ff-blue)">01</span>
            <span className="font-rader text-2xl font-extrabold tracking-tight text-white">
              ← Maitrii Infotech
            </span>
          </Link>

          <div className="ff-mnav-item border-b border-white/5 py-3.5">
            <button
              type="button"
              aria-expanded={mobileFeaturesOpen}
              aria-controls="ff-mobile-features"
              onClick={() => setMobileFeaturesOpen((v) => !v)}
              className="flex w-full items-baseline justify-between gap-5 text-left"
            >
              <span className="flex items-baseline gap-5">
                <span className="mn text-xs text-(--ff-blue)">02</span>
                <span className="font-rader text-3xl font-extrabold tracking-tight text-white">
                  Features
                </span>
              </span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className={`mt-2 h-5 w-5 shrink-0 text-(--ff-blue) transition-transform duration-300 ${mobileFeaturesOpen ? "rotate-180" : ""}`}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {mobileFeaturesOpen && (
              <div id="ff-mobile-features" className="mt-4 ml-12 flex flex-col gap-3">
                {FEATURE_LINKS.map((feature) => (
                  <a
                    key={feature.href}
                    href={feature.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-narrow text-base font-semibold text-slate-300 transition-colors hover:text-(--ff-blue)"
                  >
                    {feature.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {[
            { label: "About", href: `${FUNDFLICK_URL}/about` },
            { label: "Contact", href: `${FUNDFLICK_URL}/contactus` },
          ].map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ff-mnav-item flex items-baseline gap-5 border-b border-white/5 py-3.5"
            >
              <span className="mn text-xs text-(--ff-blue)">0{i + 3}</span>
              <span className="font-rader text-3xl font-extrabold tracking-tight text-white">
                {l.label}
              </span>
            </a>
          ))}
        </div>

        <div className="ff-mnav-item relative px-8 pb-12">
          <a
            href={FUNDFLICK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-full bg-(--ff-blue) py-4 font-narrow text-base font-semibold text-white"
          >
            Visit Fundflick ↗
          </a>
          <p className="mn mt-5 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Fundflick · Lending Operations Suite
          </p>
        </div>
      </div>
    </>
  );
}
