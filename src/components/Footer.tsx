"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOGO } from "@/data/media";
import { PRODUCTS } from "@/data/products";
import { SOCIAL_LINKS } from "@/components/SocialIcons";

const CONTACT_ITEMS = [
  {
    heading: "Email",
    label: "utkarsh@maitriiinfotech.com",
    href: "mailto:utkarsh@maitriiinfotech.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    heading: "Phone",
    label: "+91 77920 77777",
    href: "tel:+917792077777",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path
          d="M6.5 3h2l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L16 13l4 1.5v2c0 1.1-.9 2-2 2C10.6 18.5 5.5 13.4 5.5 7c0-.1 0-.2 0-2 0-1.1.9-2 1-2Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    heading: "Address",
    label: "11/70 Madhyam Marg, Mansarovar, Jaipur - 302020",
    href: undefined,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path
          d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.25" />
      </svg>
    ),
  },
];

const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Do I Need AI", href: "/do-i-need-ai" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Services", href: "/services" },
    ],
  },
  {
    title: "Products",
    // LeafSense AI is a confidential-client case study, not a shipped
    // product — kept out of every "our products" listing (nav, /product, footer).
    links: PRODUCTS.filter((p) => p.slug !== "leafsense").map((p) => ({
      label: p.name,
      href: `/product/${p.slug}`,
    })),
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

/** Site footer. */
export default function Footer() {
  const pathname = usePathname();
  // Link columns collapse to an accordion on mobile (footer was too tall
  // with all 4 columns stacked open); md+ always shows them expanded.
  const [openCols, setOpenCols] = useState<Record<string, boolean>>({});
  const toggleCol = (title: string) =>
    setOpenCols((prev) => ({ ...prev, [title]: !prev[title] }));

  // FUNDFLICK has its own standalone footer — don't stack the site footer on it.
  if (pathname === "/product/fundflick") return null;

  // Admin panel is a separate internal tool — no public site footer.
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="footer-shell relative z-10 w-full min-h-[85svh] px-4 py-6 md:h-[85svh] md:p-8">
      <div className="relative flex h-full w-full flex-col gap-10 overflow-hidden rounded-[2em] bg-gradient-navy px-6 py-10 text-white md:gap-12 md:px-14 md:py-14">
        {/* top bar — logo (left) + social pills (right) */}
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-3 text-left">
            <Link
              href="/"
              aria-label="Maitrii Infotech home"
              className="inline-flex items-center rounded-lg bg-bg px-1.5 py-1 transition-transform hover:scale-[1.03]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="Maitrii Infotech" className="h-9 w-auto object-contain md:h-10" />
            </Link>
            <p className="max-w-[38ch] font-narrow text-sm text-white/60">
              Feel free to reach out for any kind of query, we are available for you
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex items-center justify-center rounded-full border border-white/15 h-11 w-11 text-white/80 transition-all duration-300 hover:border-maitrii-red hover:text-maitrii-red hover:scale-105 active:scale-95 [&>svg]:h-5 [&>svg]:w-5"
              >
                <social.icon />
              </a>
            ))}
          </div>
        </div>

        <div className="relative h-px w-full bg-white/10" />

        {/* contact + link columns, left-aligned */}
        <div className="relative grid w-full grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-6">
            {CONTACT_ITEMS.map((item) => (
              <div key={item.heading}>
                <p className="font-rader text-sm uppercase tracking-wider text-white font-bold">
                  {item.heading}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-2 inline-block max-w-[30ch] font-narrow text-sm text-white/60 transition-colors hover:text-maitrii-red"
                  >
                    {item.label}
                  </a>
                ) : (
                  <p className="mt-2 max-w-[30ch] font-narrow text-sm text-white/60">
                    {item.label}
                  </p>
                )}
              </div>
            ))}
          </div>

          {FOOTER_COLUMNS.map((col) => {
            const isOpen = !!openCols[col.title];
            return (
              <div
                key={col.title}
                className="flex flex-col items-start gap-3 border-b border-white/10 pb-4 md:border-none md:pb-0"
              >
                <button
                  type="button"
                  onClick={() => toggleCol(col.title)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-2 font-rader text-sm uppercase tracking-wider text-white font-bold md:pointer-events-none md:justify-start"
                >
                  {col.title}
                  <span
                    aria-hidden
                    className={`text-base leading-none transition-transform md:hidden ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`${isOpen ? "flex" : "hidden"} w-full flex-col items-start gap-3 md:flex`}
                >
                  {col.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="font-narrow text-sm text-white/50 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative mt-auto h-px w-full bg-white/10" />

        {/* copyright */}
        <p className="relative font-rader text-xs uppercase tracking-wide text-white/60 sm:tracking-widest">
          &copy; {new Date().getFullYear()} Maitrii Infotech Pvt. Ltd.
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> </span>
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
