"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import ProcessDiagram from "@/components/ProcessDiagram";

const COLS = 6;
const ROWS = 3;

// exact brand hex (Matter canvas fillStyle can't read CSS vars) —
// maitrii-red / maitrii-navy, alternated per block.
const RED = "#E63746";
const NAVY = "#0B1428";

/**
 * Matter.js real-physics variant of ProcessFlow's "falling blocks" heading
 * reveal: brand-colored rigid bodies cover the headline, then a scroll
 * trigger unfreezes them so real gravity drops + tumbles them off-screen,
 * exposing the text. Diagram below shared via ProcessDiagram.
 */
export default function ProcessFlow2() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!root || !stage || !canvas) return;

    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("fb--static");
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    import("matter-js").then((mod) => {
      const Matter = mod.default;
      if (disposed || !stageRef.current || !canvasRef.current) return;

      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (W === 0 || H === 0) return;

      const { Engine, Render, Runner, Bodies, Composite, Body } = Matter;

      const engine = Engine.create();
      engine.gravity.y = 1;

      const render = Render.create({
        canvas,
        engine,
        options: {
          width: W,
          height: H,
          background: "transparent",
          wireframes: false,
          pixelRatio: window.devicePixelRatio || 1,
        },
      });

      // cover blocks tiled over the heading — start frozen (isStatic) so they
      // sit as an opaque mask until the scroll trigger releases them.
      const bw = W / COLS;
      const bh = H / ROWS;
      const blocks: Matter.Body[] = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const idx = r * COLS + c;
          const body = Bodies.rectangle(
            c * bw + bw / 2,
            r * bh + bh / 2,
            bw - 6,
            bh - 6,
            {
              isStatic: true,
              chamfer: { radius: 10 },
              render: { fillStyle: idx % 2 === 0 ? RED : NAVY },
            }
          );
          blocks.push(body);
        }
      }
      Composite.add(engine.world, blocks);

      // no ground/walls: released blocks free-fall out the bottom, fully
      // clearing the text (the "green bg fell away" reveal).
      Render.run(render);
      const runner = Runner.create();
      Runner.run(runner, engine);

      const st = ScrollTrigger.create({
        trigger: stage,
        start: "top 65%",
        once: true,
        onEnter: () => {
          blocks.forEach((b) => {
            Body.setStatic(b, false);
            Body.applyForce(b, b.position, {
              x: (Math.random() - 0.5) * 0.012,
              y: 0,
            });
            Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.25);
          });
        },
      });

      cleanup = () => {
        st.kill();
        Render.stop(render);
        Runner.stop(runner);
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <section className="proc" ref={rootRef}>
      <span className="proc-hex proc-hex--tl" aria-hidden />
      <span className="proc-hex proc-hex--br" aria-hidden />

      <div className="proc-top">
        <div className="fb-stage" ref={stageRef}>
          <h2 className="proc-heading fb-heading">
            We believe in a <span className="proc-heading-red">process</span> that
            works
          </h2>
          <canvas className="fb-canvas" ref={canvasRef} aria-hidden />
        </div>

        <div className="proc-intro">
          <p className="proc-intro-copy">
            Real gravity edition — the blocks are Matter.js rigid bodies that
            tumble and fall for real. Same battle-tested flow underneath.
          </p>
          <Link className="ai-cta-btn" href="/contact">
            Start Your Project
            <ArrowRight className="ai-cta-btn-icon" />
          </Link>
        </div>
      </div>

      <ProcessDiagram />
    </section>
  );
}
