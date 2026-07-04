"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

/**
 * The brand "Free Consult" CTA — the ONE reusable consult/contact button.
 * Coral pill with a navy fill-rise + label-roll on hover and a magnetic
 * pointer pull. Used by the nav and the home hero (and anywhere a primary
 * consult CTA is needed). Do NOT hand-roll another .hero-cta / .nav-cta —
 * use this component so the button stays consistent everywhere.
 *
 * variant only changes the size ("hero" = larger, "nav" = compact); the
 * hover device + magnetic behavior are shared.
 */
export default function ConsultButton({
  href = "/contact",
  label = "Free Consult ↗",
  variant = "nav",
  className = "",
}: {
  href?: string;
  label?: string;
  variant?: "hero" | "nav";
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    const max = variant === "hero" ? 12 : 8;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo(gsap.utils.clamp(-max, max, (e.clientX - (r.left + r.width / 2)) * 0.35));
      yTo(gsap.utils.clamp(-max, max, (e.clientY - (r.top + r.height / 2)) * 0.35));
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [variant]);

  return (
    <Link
      href={href}
      ref={ref}
      className={`cta-consult cta-consult--${variant}${className ? ` ${className}` : ""}`}
    >
      <span className="cta-consult-roll">
        <span>{label}</span>
        <span aria-hidden>{label}</span>
      </span>
    </Link>
  );
}
