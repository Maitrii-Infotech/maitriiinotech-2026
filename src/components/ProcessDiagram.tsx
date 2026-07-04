"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";

type Tone = "red" | "navy" | "navy-red";

const STEPS: {
  n: string;
  label: string;
  points: string[];
  tone: Tone;
  pos: { left: string; top: number };
}[] = [
  {
    n: "01",
    label: "Discovery",
    points: ["Creative Brief", "Business Analysis", "Requirements"],
    tone: "red",
    pos: { left: "1%", top: 60 },
  },
  {
    n: "02",
    label: "Strategy",
    points: ["Solution Architecture", "Tech Stack", "Timeline"],
    tone: "navy",
    pos: { left: "21%", top: 330 },
  },
  {
    n: "03",
    label: "Design",
    points: ["UI/UX Design", "Wireframing", "Prototyping"],
    tone: "red",
    pos: { left: "40%", top: 30 },
  },
  {
    n: "04",
    label: "Develop",
    points: ["Full-Stack Dev", "API Integration", "Testing"],
    tone: "navy",
    pos: { left: "40%", top: 370 },
  },
  {
    n: "05",
    label: "Launch",
    points: ["Deployment", "Performance Tuning", "QA"],
    tone: "red",
    pos: { left: "61%", top: 100 },
  },
  {
    n: "06",
    label: "Support",
    points: ["Maintenance", "Monitoring", "Iteration"],
    tone: "navy-red",
    pos: { left: "78%", top: 350 },
  },
];

// linear chain: card i connects to card i+1
const LINKS = STEPS.slice(0, -1).map((_, i) => [i, i + 1] as const);

/**
 * The draggable nodal process diagram (stage + cards + live SVG leader
 * lines + re-arrange). Shared by ProcessFlow (GSAP heading) and
 * ProcessFlow2 (Matter.js heading) so the diagram logic lives in one place.
 */
export default function ProcessDiagram() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    gsap.registerPlugin(ScrollTrigger, Draggable);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- live SVG leader-line geometry (stage-relative coordinates) ---
    const updateLines = () => {
      const sr = stage.getBoundingClientRect();
      LINKS.forEach(([ai, bi], li) => {
        const a = cardRefs.current[ai];
        const b = cardRefs.current[bi];
        const path = pathRefs.current[li];
        const dotA = dotRefs.current[li * 2];
        const dotB = dotRefs.current[li * 2 + 1];
        if (!a || !b || !path) return;

        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const aCx = ra.left + ra.width / 2 - sr.left;
        const bCx = rb.left + rb.width / 2 - sr.left;
        const ay = ra.top + ra.height / 2 - sr.top;
        const by = rb.top + rb.height / 2 - sr.top;

        const rightward = bCx >= aCx;
        const ax = (rightward ? ra.right : ra.left) - sr.left;
        const bx = (rightward ? rb.left : rb.right) - sr.left;

        const dir = bx >= ax ? 1 : -1;
        const c = Math.max(40, Math.abs(bx - ax) * 0.5);
        path.setAttribute(
          "d",
          `M ${ax} ${ay} C ${ax + dir * c} ${ay}, ${bx - dir * c} ${by}, ${bx} ${by}`
        );
        if (dotA) {
          dotA.setAttribute("cx", String(ax));
          dotA.setAttribute("cy", String(ay));
        }
        if (dotB) {
          dotB.setAttribute("cx", String(bx));
          dotB.setAttribute("cy", String(by));
        }
      });
    };

    if (reduced) {
      root.classList.add("proc-diagram--static");
      requestAnimationFrame(updateLines);
      const onResize = () => updateLines();
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const cleanups: (() => void)[] = [];
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      const paths = pathRefs.current.filter(Boolean) as SVGPathElement[];
      const dots = dotRefs.current.filter(Boolean) as SVGCircleElement[];

      gsap.set(cards, { y: 40, autoAlpha: 0, scale: 0.94 });
      gsap.set([...paths, ...dots], { autoAlpha: 0 });

      root.classList.add("proc-diagram--ready");
      updateLines();

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: root, start: "top 72%", once: true },
      });

      tl.to(
        cards,
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "back.out(1.4)",
          onUpdate: updateLines,
        },
        0
      ).to([...paths, ...dots], { autoAlpha: 1, duration: 0.5 }, 0.4);

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          p,
          {
            strokeDashoffset: 0,
            duration: 0.8,
            ease: "power2.inOut",
            onComplete: () => p.style.setProperty("stroke-dasharray", "none"),
          },
          0.5
        );
      });
    }, root);

    // desktop-only: draggable cards + live line updates
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1001px)", () => {
      const dragInstances = cardRefs.current.map((card) =>
        Draggable.create(card, {
          type: "x,y",
          bounds: stage,
          edgeResistance: 0.75,
          onDrag: updateLines,
          onThrowUpdate: updateLines,
        })
      );
      return () => dragInstances.forEach((d) => d[0]?.kill());
    });
    cleanups.push(() => mm.revert());

    const onResize = () => updateLines();
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));

    const rearrange = root.querySelector(".proc-rearrange");
    const onRearrange = () => {
      gsap.to(cardRefs.current, {
        x: 0,
        y: 0,
        duration: 0.9,
        ease: "power3.inOut",
        stagger: 0.05,
        onUpdate: updateLines,
      });
    };
    rearrange?.addEventListener("click", onRearrange);
    cleanups.push(() => rearrange?.removeEventListener("click", onRearrange));

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div className="proc-diagram" ref={rootRef}>
      <div className="proc-stage" ref={stageRef}>
        <svg className="proc-svg" aria-hidden>
          {LINKS.map((_, li) => (
            <path
              key={`p-${li}`}
              className="proc-line"
              ref={(el) => {
                pathRefs.current[li] = el;
              }}
              fill="none"
            />
          ))}
          {LINKS.map((_, li) => (
            <g key={`d-${li}`}>
              <circle
                className="proc-dot"
                r="4"
                ref={(el) => {
                  dotRefs.current[li * 2] = el;
                }}
              />
              <circle
                className="proc-dot"
                r="4"
                ref={(el) => {
                  dotRefs.current[li * 2 + 1] = el;
                }}
              />
            </g>
          ))}
        </svg>

        {STEPS.map((step, i) => (
          <div
            key={step.n}
            className={`proc-card proc-card--${step.tone}`}
            style={{ left: step.pos.left, top: step.pos.top }}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
          >
            <span className="mn proc-card-label">
              {step.n} — {step.label}
            </span>
            <ul className="proc-card-points">
              {step.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <button type="button" className="mn proc-rearrange">
        Re-arrange
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 3v5h-5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 21v-5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
