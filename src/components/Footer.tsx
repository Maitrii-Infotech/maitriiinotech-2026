"use client";

import { useEffect, useRef } from "react";

const config = {
  gravity: 0.25,
  friction: 0.99,
  imageSize: 150,
  horizontalForce: 20,
  verticalForce: 15,
  rotationSpeed: 10,
};

const IMAGE_PATHS = Array.from(
  { length: 10 },
  (_, i) => `/images/work-items/work-item-${i + 1}.jpg`
);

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
        <div className="footer-row">
          <div className="footer-col">
            <p>Explore</p>
            <p>
              <a href="/">Home</a>
            </p>
            <p>
              <a href="mailto:hello@maitriiinfotech.com">Contact</a>
            </p>
          </div>
          <div className="footer-col">
            <p>Creative Hub</p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                View Portfolio
              </a>
            </p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                View Blog
              </a>
            </p>
          </div>
          <div className="footer-col">
            <p>Connect</p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                Github
              </a>
            </p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            </p>
          </div>
          <div className="footer-col">
            <p>Extras</p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                Design Archive
              </a>
            </p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                References
              </a>
            </p>
            <p>
              <a href="#" target="_blank" rel="noopener noreferrer">
                Animation Refs
              </a>
            </p>
          </div>
        </div>
        <div className="copyright-info">
          <p className="mn">© - Maitrii Infotech // 2026</p>
          <p className="mn"></p>
        </div>
        <div className="explosion-container" ref={explosionRef}></div>
      </div>
    </footer>
  );
}
