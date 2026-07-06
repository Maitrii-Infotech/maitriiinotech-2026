"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PROJECT_IMAGES } from "@/data/media";
import { PRODUCTS } from "@/data/products";
import { SOCIAL_LINKS } from "@/components/SocialIcons";

const CONTACT_ITEMS = [
  {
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

const config = {
  gravity: 0.25,
  friction: 0.99,
  imageSize: 150,
  horizontalForce: 20,
  verticalForce: 15,
  rotationSpeed: 10,
};

const IMAGE_PATHS = PROJECT_IMAGES;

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
  const footerRef = useRef<HTMLElement>(null);
  const explosionRef = useRef<HTMLDivElement>(null);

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
        particle.classList.add("explosion-particle-img");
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

  return (
    <footer ref={footerRef}>
      <div className="footer-container">
        <div className="footer-symbols footer-symbols-1">
          <img src="/images/global/s6.png" alt="" />
          <img src="/images/global/s6.png" alt="" />
        </div>
        <div className="footer-symbols footer-symbols-2">
          <img src="/images/global/s6.png" alt="" />
          <img src="/images/global/s6.png" alt="" />
        </div>
        <div className="footer-header">
          <h1>Maitrii Infotech</h1>
        </div>

        <div className="footer-contact">
          <p className="footer-contact-line">
            Feel free to reach out for any kind of query, we are available for
            you
          </p>
          <div className="footer-contact-items">
            {CONTACT_ITEMS.map((item) =>
              item.href ? (
                <a key={item.label} className="footer-contact-item" href={item.href}>
                  <span className="footer-contact-icon">{item.icon}</span>
                  <span className="mn footer-contact-label">{item.label}</span>
                </a>
              ) : (
                <div key={item.label} className="footer-contact-item">
                  <span className="footer-contact-icon">{item.icon}</span>
                  <span className="mn footer-contact-label">{item.label}</span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="footer-row">
          <div className="footer-col">
            <p>Explore</p>
            <p>
              <Link href="/">Home</Link>
            </p>
            <p>
              <Link href="/portfolio">Portfolio</Link>
            </p>
            <p>
              <Link href="/do-i-need-ai">Do I Need AI</Link>
            </p>
            <p>
              <Link href="/contact">Contact</Link>
            </p>
          </div>
          <div className="footer-col">
            <p>Company</p>
            <p>
              <Link href="/about">About</Link>
            </p>
            <p>
              <Link href="/team">Team</Link>
            </p>
            <p>
              <Link href="/services">Services</Link>
            </p>
          </div>
          <div className="footer-col">
            <p>Products</p>
            {PRODUCTS.map((product) => (
              <p key={product.slug}>
                <Link href={`/product/${product.slug}`}>{product.name}</Link>
              </p>
            ))}
          </div>
          <div className="footer-col">
            <p>Resources</p>
            <p>
              <a href="#">Blog</a>
            </p>
            <p>
              <Link href="/careers">Careers</Link>
            </p>
          </div>
        </div>
        <div className="copyright-info">
          <p className="mn">© - Maitrii Infotech // 2026</p>
          <div className="footer-social">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="footer-social-icon"
              >
                <social.icon />
              </a>
            ))}
          </div>
        </div>
        <div className="explosion-container" ref={explosionRef}></div>
      </div>
    </footer>
  );
}
