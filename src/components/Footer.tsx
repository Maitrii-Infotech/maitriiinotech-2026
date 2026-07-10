"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOGO, PROJECT_IMAGES } from "@/data/media";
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
    links: PRODUCTS.map((p) => ({ label: p.name, href: `/product/${p.slug}` })),
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

const config = {
  gravity: 0.25,
  friction: 0.99,
  imageSize: 150,
  horizontalForce: 20,
  verticalForce: 15,
  rotationSpeed: 10,
};

const IMAGE_PATHS = PROJECT_IMAGES;

/* Applied via classList on a document.createElement'd <img> (not JSX), but the
   literal string below still needs to live in this file so Tailwind's static
   scan picks the utilities up and generates the CSS for them. */
const PARTICLE_CLASS =
  "explosion-particle-img absolute -bottom-[200px] left-1/2 h-auto w-[150px] -translate-x-1/2 rounded-2xl object-cover will-change-transform";

class Particle {
  el: HTMLElement;
  x = 0;
  y = 0;
  vx: number;
  vy: number;
  rotation = 0;
  rotationSpeed: number;

  constructor(el: HTMLElement) {
    this.el = el;
    this.vx = (Math.random() - 0.5) * config.horizontalForce;
    this.vy = -config.verticalForce - Math.random() * 10;
    this.rotationSpeed = (Math.random() - 0.5) * config.rotationSpeed;
  }

  update() {
    this.vy += config.gravity;
    this.vx *= config.friction;
    this.vy *= config.friction;
    this.rotationSpeed *= config.friction;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.el.style.transform = `translate(${this.x}px, ${this.y}px) rotate(${this.rotation}deg)`;
  }
}

/** Footer with a scroll-triggered image "explosion" (desktop only). */
export default function Footer() {
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement>(null);
  const explosionRef = useRef<HTMLDivElement>(null);
  // Link columns collapse to an accordion on mobile (footer was too tall
  // with all 4 columns stacked open); md+ always shows them expanded.
  const [openCols, setOpenCols] = useState<Record<string, boolean>>({});
  const toggleCol = (title: string) =>
    setOpenCols((prev) => ({ ...prev, [title]: !prev[title] }));

  useEffect(() => {
    const footer = footerRef.current;
    const explosion = explosionRef.current;
    if (!footer || !explosion) return;

    let hasExploded = false;
    let animationId = 0;

    IMAGE_PATHS.forEach((path) => {
      const img = new Image();
      img.src = path;
    });

    const createParticles = () => {
      explosion.innerHTML = "";
      IMAGE_PATHS.forEach((path) => {
        const particle = document.createElement("img");
        particle.src = path;
        particle.className = PARTICLE_CLASS;
        particle.style.width = `${config.imageSize}px`;
        explosion.appendChild(particle);
      });
    };

    const explode = () => {
      if (hasExploded || window.innerWidth <= 1000) return;
      hasExploded = true;

      createParticles();
      const particles = Array.from(
        explosion.querySelectorAll<HTMLElement>(".explosion-particle-img")
      ).map((el) => new Particle(el));

      const animate = () => {
        particles.forEach((p) => p.update());
        animationId = requestAnimationFrame(animate);
        if (particles.every((p) => p.y > explosion.offsetHeight / 2)) {
          cancelAnimationFrame(animationId);
        }
      };
      animate();
    };

    const checkFooterPosition = () => {
      const rect = footer.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top > vh + 100) hasExploded = false;
      if (!hasExploded && rect.top <= vh + 250) explode();
    };

    let checkTimeout = 0;
    const onScroll = () => {
      window.clearTimeout(checkTimeout);
      checkTimeout = window.setTimeout(checkFooterPosition, 5);
    };
    const onResize = () => {
      hasExploded = false;
    };

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);

    createParticles();
    const initTimer = window.setTimeout(checkFooterPosition, 500);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(checkTimeout);
      window.clearTimeout(initTimer);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // FUNDFLICK has its own standalone footer — don't stack the site footer on it.
  if (pathname === "/product/fundflick") return null;

  // Admin panel is a separate internal tool — no public site footer.
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-full min-h-[85svh] px-4 py-6 md:h-[85svh] md:p-8"
    >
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
        <p className="relative font-rader text-xs uppercase tracking-widest text-white/60">
          &copy; Maitrii Infotech // 2026
        </p>

        <div
          ref={explosionRef}
          className="pointer-events-none absolute bottom-0 left-0 h-[200%] w-full overflow-hidden max-[1000px]:hidden"
        />
      </div>
    </footer>
  );
}
