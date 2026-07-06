"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import CanvasEraser from "@/components/CanvasEraser";
import BulgeGrid from "@/components/BulgeGrid";

gsap.registerPlugin(ScrollTrigger);

/**
 * Immersive Garden-inspired project showcase.
 *
 * Top half:   vertical text list with floating cursor-follow image preview.
 * Bottom half: 12-col asymmetric editorial grid with scroll-triggered reveals.
 *
 * The editorial grid images get a WebGL bulge-on-hover overlay (BulgeGrid) —
 * everything else here is CSS + GSAP only.
 */

/* ── Layout pattern per card (cycles through these) ───── */
const LAYOUT_PATTERN = [
  "card-hero",          // 0 → full-width
  "card-large-left",    // 1 → 7-col left
  "card-small-right",   // 2 → 5-col right (offset down)
  "card-wide-center",   // 3 → 10-col centered
  "card-small-left",    // 4 → 5-col left (offset down)
  "card-large-right",   // 5 → 7-col right
  "card-triple",        // 6 → 4-col each (3 in a row)
  "card-triple",        // 7
  "card-triple",        // 8
  "card-medium-left",   // 9 → 6-col left
  "card-medium-right",  // 10 → 6-col right
  "card-hero",          // 11 → full-width (restart)
  "card-large-right",   // 12
  "card-small-left",    // 13
];

export default function ProjectShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const previewImgRef = useRef<HTMLImageElement>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  /* ── Floating preview follows the cursor ──────────────── */
  const updatePreviewPosition = useCallback(() => {
    const el = previewRef.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    // offset so the preview doesn't sit right under the cursor
    const x = mousePos.current.x - w / 2;
    const y = mousePos.current.y - h - 30;
    gsap.to(el, {
      left: x,
      top: y,
      duration: 0.4,
      ease: "power2.out",
      overwrite: true,
    });
    rafId.current = requestAnimationFrame(updatePreviewPosition);
  }, []);

  const handleListMouseMove = useCallback(
    (e: React.MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    },
    []
  );

  const handleItemEnter = useCallback(
    (index: number) => {
      setActiveIndex(index);
      if (previewImgRef.current) {
        previewImgRef.current.src = PORTFOLIO_PROJECTS[index].image;
      }
      previewRef.current?.classList.add("is-visible");
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(updatePreviewPosition);
    },
    [updatePreviewPosition]
  );

  const handleListLeave = useCallback(() => {
    setActiveIndex(null);
    previewRef.current?.classList.remove("is-visible");
    cancelAnimationFrame(rafId.current);
  }, []);

  /* ── GSAP scroll-triggered card reveals ───────────────── */
  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      /* Header fade-up */
      gsap.from(".project-showcase-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".project-showcase-header",
          start: "top 85%",
          once: true,
        },
      });

      /* List items stagger */
      gsap.from(".project-list-item", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".project-list",
          start: "top 80%",
          once: true,
        },
      });

      /* Grid cards — each card animates in when it enters viewport */
      const cards = gsap.utils.toArray<HTMLElement>(
        grid.querySelectorAll(".project-editorial-card")
      );

      cards.forEach((card, i) => {
        const isOdd = i % 2 !== 0;
        gsap.from(card, {
          y: 80,
          opacity: 0,
          scale: 0.96,
          rotation: isOdd ? 1 : -1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        });

        /* Parallax on the image inside the card */
        const img = card.querySelector(".card-image-wrapper img");
        if (img) {
          gsap.to(img, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  /* Cleanup raf on unmount */
  useEffect(() => {
    return () => cancelAnimationFrame(rafId.current);
  }, []);

  return (
    <section className="project-showcase" ref={sectionRef} id="projects">
      {/* ── Header with Furrow-style canvas eraser ─────── */}
      <div className="project-showcase-hero">
        {/* Gradient background revealed by erasing */}
        <div className="project-showcase-hero-bg" />
        {/* Navy canvas overlay — mouse erases to reveal gradient */}
        <CanvasEraser
          background="#0B1428"
          brushSize={120}
          className="project-showcase-eraser"
        />
        {/* Text content sits on top */}
        <div className="project-showcase-header">
          <span className="project-showcase-badge">Selected Work</span>
          <h2>Projects We&apos;re Proud Of</h2>
        </div>
      </div>

      {/* ── Project list with hover preview ────────────── */}
      <div
        className="project-list"
        ref={listRef}
        onMouseMove={handleListMouseMove}
        onMouseLeave={handleListLeave}
      >
        <div className="project-list-inner">
          {PORTFOLIO_PROJECTS.map((project, index) => (
            <div
              className="project-list-item"
              key={project.title}
              onMouseEnter={() => handleItemEnter(index)}
            >
              <span className="project-list-category">
                {project.category}
              </span>
              <span className="project-list-title">{project.title}</span>
              <span className="project-list-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating preview (desktop only) */}
      <div className="project-preview-float" ref={previewRef}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={previewImgRef}
          src={PORTFOLIO_PROJECTS[0].image}
          alt="Project preview"
          loading="eager"
        />
        {activeIndex !== null && (
          <div className="project-preview-overlay">
            {PORTFOLIO_PROJECTS[activeIndex].technologies.map((t) => (
              <span className="project-preview-tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* WebGL bulge overlay for the grid (desktop, no-op fallback otherwise) */}
      <BulgeGrid gridRef={gridRef} />

      {/* ── Asymmetric editorial grid ──────────────────── */}
      <div className="project-editorial-grid" ref={gridRef}>
        {PORTFOLIO_PROJECTS.map((project, index) => {
          const layout =
            LAYOUT_PATTERN[index % LAYOUT_PATTERN.length];
          return (
            <div
              className={`project-editorial-card ${layout}`}
              key={project.title}
            >
              <div className="card-image-wrapper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="card-info">
                <p className="card-info-category">{project.category}</p>
                <h3 className="card-info-title">{project.title}</h3>
                <p className="card-info-desc">{project.description}</p>
                <div className="card-info-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <p className="card-info-result">{project.results}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── CTA ────────────────────────────────────────── */}
      <div className="project-showcase-cta">
        <Link href="/contact">
          <span>Start Your Project</span>
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
