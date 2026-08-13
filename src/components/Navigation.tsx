"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { LOGO } from "@/data/media";
import ConsultButton from "@/components/ConsultButton";
import { PRODUCTS } from "@/data/products";
import { SOCIAL_LINKS } from "@/components/SocialIcons";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  {
    label: "Products",
    href: "/product",
    // LeafSense AI is a confidential-client case study reachable from its
    // portfolio card ("View Case Study"), not a shipped product to promote
    // in primary nav — excluded here, but the page itself stays live.
    children: PRODUCTS.filter((p) => p.slug !== "leafsense").map((p) => ({
      label: p.name,
      href: `/product/${p.slug}`,
    })),
  },
  { label: "Team", href: "/team" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Do I Need AI", href: "/do-i-need-ai" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** Fixed navbar with a full-screen overlay menu (GSAP open/close). */
export default function Navigation() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLDivElement>(null);
  const openLabelRef = useRef<HTMLParagraphElement>(null);
  const closeLabelRef = useRef<HTMLParagraphElement>(null);

  const isOpen = useRef(false);
  const isAnimating = useRef(false);
  const scrollY = useRef(0);

  const getStaggerTargets = (navOverlay: HTMLDivElement) => {
    const navItems = Array.from(navOverlay.querySelectorAll(".nav-item"));
    const headers = Array.from(
      navOverlay.querySelectorAll(".nav-footer-item-header")
    );
    const copies = Array.from(
      navOverlay.querySelectorAll(".nav-footer-item-copy")
    );
    return [...navItems, ...headers, ...copies];
  };

  const openMenu = () => {
    const navOverlay = overlayRef.current;
    const toggleBtn = toggleRef.current;
    const openLabel = openLabelRef.current;
    const closeLabel = closeLabelRef.current;
    if (!navOverlay || !toggleBtn || !openLabel || !closeLabel) return;

    const staggerTargets = getStaggerTargets(navOverlay);

    if (isAnimating.current) {
      gsap.killTweensOf([navOverlay, openLabel, closeLabel, ...staggerTargets]);
      isAnimating.current = false;
    }

    isAnimating.current = true;
    navOverlay.style.pointerEvents = "all";
    toggleBtn.classList.add("menu-open");

    scrollY.current = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY.current}px`;
    document.body.style.width = "100%";

    gsap.to(openLabel, { y: "-1rem", duration: 0.3 });
    gsap.to(closeLabel, { y: "-1rem", duration: 0.3 });
    // backdrop snaps fully opaque immediately — it must never be caught
    // mid-fade showing the page behind it while nav items are staggering in
    gsap.set(navOverlay, { opacity: 1 });
    gsap.to(staggerTargets, {
      opacity: 1,
      y: "0%",
      duration: 0.75,
      stagger: 0.075,
      ease: "power4.out",
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    isOpen.current = true;
  };

  const closeMenu = () => {
    const navOverlay = overlayRef.current;
    const toggleBtn = toggleRef.current;
    const openLabel = openLabelRef.current;
    const closeLabel = closeLabelRef.current;
    if (!navOverlay || !toggleBtn || !openLabel || !closeLabel) return;
    if (!isOpen.current) return;

    const staggerTargets = getStaggerTargets(navOverlay);

    if (isAnimating.current) {
      gsap.killTweensOf([navOverlay, openLabel, closeLabel, ...staggerTargets]);
      isAnimating.current = false;
    }

    isAnimating.current = true;
    navOverlay.style.pointerEvents = "none";
    toggleBtn.classList.remove("menu-open");

    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollY.current);

    gsap.to(openLabel, { y: "0rem", duration: 0.3 });
    gsap.to(closeLabel, { y: "0rem", duration: 0.3 });
    gsap.to(navOverlay, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        gsap.set(staggerTargets, { opacity: 0, y: "100%" });
        isAnimating.current = false;
      },
    });

    isOpen.current = false;
  };

  const handleToggle = () => {
    if (isOpen.current) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  // Restore body scroll lock if the component unmounts while the menu is open.
  useEffect(() => {
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
    };
  }, []);

  // FUNDFLICK has its own standalone navbar (own brand, opens in a new tab
  // from here) — don't stack the site nav on top of it.
  if (pathname === "/product/fundflick") return null;

  // Fleet & Logistics runs its own red/cream scope with its own navbar.
  if (pathname === "/product/fleet-logistics") return null;

  // Clinic Management runs its own dark navy scope with its own navbar.
  if (pathname === "/product/clinic") return null;

  // Admin panel is a separate internal tool — no public site nav.
  if (pathname?.startsWith("/admin")) return null;

  // Utkarsh Goyal's profile page has its own breadcrumb nav — no site nav on top.
  if (pathname === "/about/utkarsh-goyal") return null;

  return (
    <>
      <nav>
        <div className="logo">
          <a href="/" aria-label="Maitrii Infotech home">
            <img src={LOGO} alt="Maitrii Infotech" />
          </a>
        </div>

        <div className="nav-links-desktop">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div className="nav-dropdown" key={item.href}>
                <Link
                  href={item.href}
                  className={pathname === item.href ? "active" : ""}
                >
                  {item.label}
                </Link>
                <div className="nav-dropdown-menu">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {child.label}
                      <ArrowUpRight className="nav-dropdown-external-icon" size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "active" : ""}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        <div className="nav-right">
          <ConsultButton variant="nav" />
          <div
            className="menu-toggle-btn"
            ref={toggleRef}
            onClick={handleToggle}
            aria-label="Toggle menu"
          >
            <div className="menu-toggle-btn-wrapper">
              <p className="mn open-label" ref={openLabelRef}>
                Menu
              </p>
              <p className="mn close-label" ref={closeLabelRef}>
                Close
              </p>
            </div>
          </div>
        </div>
      </nav>

      <div className="nav-overlay" ref={overlayRef}>
        <div className="nav-items">
          {NAV_ITEMS.map((item) => (
            <div
              className={`nav-item${pathname === item.href ? " active" : ""}`}
              key={item.href}
            >
              <p>
                <Link href={item.href} onClick={closeMenu}>
                  {item.label}
                </Link>
              </p>
              {item.children && (
                <div className="nav-item-children">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                    >
                      {child.label}
                      <ArrowUpRight className="nav-dropdown-external-icon" size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="nav-footer">
          <div className="nav-footer-item">
            <div className="nav-footer-item-header">
              <p className="mn">Find Us</p>
            </div>
            <div className="nav-footer-item-copy">
              {SOCIAL_LINKS.map((social) => (
                <p className="mn" key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                  </a>
                </p>
              ))}
            </div>
          </div>
          <div className="nav-footer-item">
            <div className="nav-footer-item-header">
              <p className="mn">Get in Touch</p>
            </div>
            <div className="nav-footer-item-copy">
              <p className="mn">
                <a href="mailto:utkarsh@maitriiinfotech.com">
                  utkarsh@maitriiinfotech.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
