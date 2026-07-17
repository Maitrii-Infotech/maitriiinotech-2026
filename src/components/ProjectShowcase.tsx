"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as THREE from "three";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

/**
 * WebGL bulge showcase — faithful port of Robin Payot's Codrops "bulge effect"
 * demo 1 (https://github.com/Robpayot/webgl-distortion-bulge-effect), re-themed
 * to the Maitrii brand and driven by real portfolio data.
 *
 * Demo-1 recreated 1:1:
 *  - Vertical zig-zag column of rounded image cards (odd/even offset ±15vw).
 *  - Each card scales in with a bounce + its title reveals as it enters view.
 *  - Bulge shader magnifies UVs radially around the cursor on hover; the exact
 *    intro logic (uBulge 1→0, uIntro 0→1, uMouseIntro bottom-center) is ported
 *    from the original Card.js.
 *
 * Difference from the original: instead of one <canvas> (WebGL context) per card
 * — which would blow the browser's ~16-context limit with 14 projects — ALL
 * cards share ONE fixed transparent canvas. Each card's textured plane is synced
 * every frame to its `.wgl-card__content` DOM rect (so it inherits the CSS
 * bounce/scroll transforms for free). The original's ambient background noise
 * shader is replaced by a scoped CSS brand backdrop.
 *
 * Fallback: touch / reduced-motion / no-WebGL → the DOM <img> stays visible and
 * only the CSS bounce-in plays (no bulge).
 */

/* Original demo GUI defaults */
const STRENGTH = 1.1;
const RADIUS = 0.95;

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/* Ported from main.frag — bulge + cover-fit + rounded-corner SDF mask */
const FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2  uTexSize;
  uniform vec2  uPlaneSize;
  uniform vec2  uMouse;       // 0..1, v up (live cursor)
  uniform vec2  uMouseIntro;  // bulge center before intro completes
  uniform float uIntro;       // 0..1
  uniform float uBulge;       // 0..1 hover/intro mix
  uniform float uStrength;
  uniform float uRadius;
  uniform float uRadiusPx;    // corner radius (px)
  uniform float uReveal;      // 0..1 fade/clip with the CSS bounce-in

  varying vec2 vUv;

  vec2 bulge(vec2 uv, vec2 center) {
    uv -= center;
    float dist = length(uv) / uRadius;
    float distPow = pow(dist, 4.0);
    float strengthAmount = uStrength / (1.0 + distPow);
    uv *= (1.0 - uBulge) + uBulge * strengthAmount;
    uv += center;
    return uv;
  }

  // object-fit: cover — matches the DOM <img> fallback
  vec2 coverUV(vec2 uv) {
    vec2 ratio = vec2(
      min((uPlaneSize.x / uPlaneSize.y) / (uTexSize.x / uTexSize.y), 1.0),
      min((uPlaneSize.y / uPlaneSize.x) / (uTexSize.y / uTexSize.x), 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  void main() {
    vec2 cover = coverUV(vUv);
    vec2 mixMouse = mix(uMouseIntro, uMouse, uIntro);
    vec2 buv = bulge(cover, mixMouse);

    vec3 col = texture2D(uTexture, buv).rgb;

    // rounded-rect corner mask (SDF)
    vec2 p = (vUv - 0.5) * uPlaneSize;
    vec2 halfSize = uPlaneSize * 0.5;
    vec2 q = abs(p) - (halfSize - uRadiusPx);
    float d = length(max(q, 0.0)) - uRadiusPx;
    float mask = 1.0 - smoothstep(-1.0, 1.0, d);

    gl_FragColor = vec4(col, mask * uReveal);
  }
`;

type Entry = {
  el: HTMLElement;
  card: HTMLElement;
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  mouse: THREE.Vector2; // target
  ready: boolean;
  shown: boolean;
};

export default function ProjectShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const logoBgHostRef = useRef<HTMLDivElement>(null);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => setPortalReady(true), []);

  /* ── Background wordmark — "MAITRII INFOTECH" starts shattered into
     scattered characters and converges into the assembled wordmark as the
     whole section scrolls by (fixed behind the WebGL cards). ── */
  useEffect(() => {
    if (!portalReady) return;
    const section = sectionRef.current;
    const host = logoBgHostRef.current;
    if (!section || !host) return;

    gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

    const text = host.querySelector<HTMLElement>(".wgl-logo-bg-text");
    const frame = host.querySelector<HTMLElement>(".wgl-logo-bg-frame");
    const tagline = host.querySelector<HTMLElement>(".wgl-logo-bg-tagline");
    const rectSvg = host.querySelector<SVGSVGElement>(".wgl-logo-bg-rect");
    const rectLeft = host.querySelector<SVGPathElement>(".wgl-logo-bg-rect-path--left");
    const rectRight = host.querySelector<SVGPathElement>(".wgl-logo-bg-rect-path--right");
    const rectPaths = [rectLeft, rectRight].filter(Boolean) as SVGPathElement[];
    const taglineWords = Array.from(
      host.querySelectorAll<HTMLElement>(".wgl-logo-bg-tagline-word"),
    );

    // Build the two rectangle-outline paths from the LIVE measured geometry.
    // viewBox is set to the frame's real pixel box (1:1, no aspect stretch),
    // so DrawSVG's dash math stays undistorted. Each path starts AT the
    // tagline (just outside "Innovate" on the left / "Implement" on the
    // right, at the tagline's vertical centre — i.e. on the bottom edge),
    // runs out to its bottom corner, up the side, and in across the top to
    // dead centre. Drawn 0→100%, they grow out of the tagline, up around the
    // wordmark, and meet/touch at the top-centre.
    const buildRect = () => {
      if (!frame || !tagline || !rectSvg || !rectLeft || !rectRight) return;
      const fr = frame.getBoundingClientRect();
      const tg = tagline.getBoundingClientRect();
      const W = fr.width;
      const H = fr.height;
      if (!W || !H) return;
      const gap = Math.max(10, W * 0.015); // breathing room text→line
      const leftStart = tg.left - fr.left - gap;
      const rightStart = tg.right - fr.left + gap;
      const midY = tg.top - fr.top + tg.height / 2; // bottom edge sits on tagline
      rectSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      rectLeft.setAttribute("d", `M ${leftStart} ${midY} L 0 ${midY} L 0 0 L ${W / 2} 0`);
      rectRight.setAttribute("d", `M ${rightStart} ${midY} L ${W} ${midY} L ${W} 0 L ${W / 2} 0`);
    };

    // Split into chars and re-apply the coral accent by index — the text is
    // plain ("maitriiinfotech.", no markup, no space) so SplitText can't
    // misplace a nested tag. Chars: m a i t r i i | i n f o t e c h . —
    // the "i" of "infotech" is index 7, the trailing "." is index 15.
    const applyAccent = (el: HTMLElement) => {
      const s = new SplitText(el, { type: "chars", charsClass: "wgl-logo-bg-char" });
      s.chars.forEach((char, i) => {
        char.classList.toggle("wgl-logo-bg-accent", i === 7 || i === 15);
      });
      return s;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No motion — just show the finished wordmark in full color, statically.
      if (text) {
        applyAccent(text);
        gsap.set(text, { opacity: 1 });
      }
      gsap.set(host, { autoAlpha: 1 });
      buildRect();
      if (rectPaths.length) gsap.set(rectPaths, { drawSVG: "100%" });
      if (taglineWords.length) gsap.set(taglineWords, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(host, { autoAlpha: 0 });

    let cancelled = false;
    let split: SplitText | null = null;
    let tween: gsap.core.Tween | null = null;
    let visTrigger: ScrollTrigger | null = null;
    let revealTl: gsap.core.Timeline | null = null;
    let resizeObserver: ResizeObserver | null = null;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      if (!text) return;

      split = applyAccent(text);
      const chars = split.chars;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      gsap.set(chars, {
        x: () => gsap.utils.random(-0.45, 0.45) * vw,
        y: () => gsap.utils.random(-0.35, 0.35) * vh,
        rotation: () => gsap.utils.random(-140, 140),
        opacity: 0.22,
      });

      // The rectangle + tagline stay hidden while the name is still
      // scattered. Once the chars have fully reconnected: the two rect
      // paths draw outward from the tagline up the sides and across the top,
      // "growing" a rectangle around the wordmark that meets at the
      // top-centre — then the three tagline words reveal one at a time.
      buildRect();
      if (rectPaths.length) gsap.set(rectPaths, { drawSVG: "0%" });
      if (taglineWords.length) gsap.set(taglineWords, { opacity: 0, y: 6 });

      const tl = gsap.timeline({ paused: true });
      if (rectPaths.length) {
        tl.to(rectPaths, {
          drawSVG: "100%",
          duration: 0.8,
          ease: "power2.inOut",
        });
      }
      tl.to(
        taglineWords,
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.18, ease: "power2.out" },
        rectPaths.length ? "-=0.2" : 0,
      );
      revealTl = tl;

      // Visibility spans the section's time in view — end at "bottom bottom"
      // (section's bottom edge reaches the viewport's bottom edge), the exact
      // moment the footer starts appearing. "bottom top" fires only once the
      // section is fully gone, by which point the footer has already been
      // growing into view for a whole viewport-height with this fixed layer
      // bleeding over it.
      visTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom bottom",
        onEnter: () => gsap.to(host, { autoAlpha: 1, duration: 0.4 }),
        onLeave: () => gsap.to(host, { autoAlpha: 0, duration: 0.4 }),
        onEnterBack: () => gsap.to(host, { autoAlpha: 1, duration: 0.4 }),
        onLeaveBack: () => gsap.to(host, { autoAlpha: 0, duration: 0.4 }),
      });

      // ...the characters converge gradually as you scroll into the section,
      // fully formed (and fading from faint/scattered up to full solid
      // color) by the section's own vertical midpoint — then hold steady
      // for the rest of the cards and the footer.
      //
      // The frame/divider/tagline reveal is driven by THIS SAME trigger's
      // own progress (checked on every scroll-driven update) instead of a
      // separate point-trigger keyed to "center center" — a second trigger
      // computes that pixel boundary independently and can land a hair off
      // from this one's "end", so landing scroll exactly on the boundary
      // could cross this trigger's end without ever crossing the other
      // one's start. Reading progress off the tween's own scrollTrigger
      // can't drift out of sync with itself, and re-checks on every tick
      // while scrolling continues past it either way.
      let revealed = false;
      tween = gsap.to(chars, {
        x: 0,
        y: 0,
        rotation: 0,
        opacity: 1,
        ease: "none",
        stagger: { each: 0.015, from: "random" },
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "center center",
          scrub: 1,
          onUpdate: (self) => {
            if (self.progress >= 1 && !revealed) {
              revealed = true;
              revealTl?.play();
            } else if (self.progress < 1 && revealed) {
              revealed = false;
              revealTl?.reverse();
            }
          },
        },
      });

      // The section holds 14 project cards, each with its own <img> —
      // late-loading images shift the section's height after ScrollTrigger's
      // initial measurement, so its cached "center center" pixel goes stale
      // (drifted ~9px in testing) and the reveal above can fire late/early.
      // Re-measure whenever the section's actual height changes.
      let resizeRAF = 0;
      resizeObserver = new ResizeObserver(() => {
        cancelAnimationFrame(resizeRAF);
        resizeRAF = requestAnimationFrame(() => {
          // rebuild the outline for the new box, then re-pin it to the
          // current draw state so a resize can't leave it half-drawn or
          // showing stale coordinates.
          buildRect();
          if (rectPaths.length) gsap.set(rectPaths, { drawSVG: revealed ? "100%" : "0%" });
          ScrollTrigger.refresh();
        });
      });
      resizeObserver.observe(section);
      if (frame) resizeObserver.observe(frame);
    });

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      visTrigger?.kill();
      revealTl?.kill();
      tween?.scrollTrigger?.kill();
      tween?.kill();
      split?.revert();
    };
  }, [portalReady]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    // Card bulge/entrance animation removed — cards render as plain static
    // images (the DOM <img>). Force the no-WebGL path so nothing hides the
    // <img> and no hover-distortion runs.
    const CARD_FX_DISABLED: boolean = true;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".wgl-card"));

    /* ── Static / no-WebGL path ── */
    if (CARD_FX_DISABLED || reduce || !finePointer) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    const contents = cards.map(
      (c) => c.querySelector<HTMLElement>(".wgl-card__content")!,
    );

    const canvas = document.createElement("canvas");
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch {
      // WebGL unavailable → CSS-only fallback
      const io = new IntersectionObserver(
        (obs) =>
          obs.forEach((o) => {
            if (o.isIntersecting) o.target.classList.add("is-visible");
          }),
        { threshold: 0.15 },
      );
      cards.forEach((c) => io.observe(c));
      return () => io.disconnect();
    }

    canvas.className = "wgl-canvas";
    document.body.appendChild(canvas);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -1000, 1000);
    const geometry = new THREE.PlaneGeometry(1, 1);
    const loader = new THREE.TextureLoader();

    const setSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.left = 0;
      camera.right = w;
      camera.top = h;
      camera.bottom = 0;
      camera.updateProjectionMatrix();
    };
    setSize();

    const radiusPx = () => 0.03 * window.innerWidth; // matches CSS border-radius: 3vw

    const entries: Entry[] = contents.map((el, i) => {
      const src = el.querySelector("img")?.getAttribute("src") ?? "";

      const entry: Entry = {
        el,
        card: cards[i],
        mesh: null as unknown as THREE.Mesh,
        mat: null as unknown as THREE.ShaderMaterial,
        mouse: new THREE.Vector2(0.5, 0.5),
        ready: false,
        shown: false,
      };

      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        uniforms: {
          uTexture: { value: null },
          uTexSize: { value: new THREE.Vector2(1, 1) },
          uPlaneSize: { value: new THREE.Vector2(1, 1) },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uMouseIntro: { value: new THREE.Vector2(0.5, 0.0) },
          uIntro: { value: 0 },
          uBulge: { value: 0 },
          uStrength: { value: STRENGTH },
          uRadius: { value: RADIUS },
          uRadiusPx: { value: radiusPx() },
          uReveal: { value: 0 },
        },
      });

      loader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          mat.uniforms.uTexture.value = tex;
          mat.uniforms.uTexSize.value.set(tex.image.width, tex.image.height);
          entry.ready = true;
          // Texture loaded → hide the DOM <img>; the plane (behind the
          // transparent card) is now the visible image. On failure the class is
          // never added, so the <img> remains as fallback.
          el.classList.add("wgl-ready");
        },
        undefined,
        () => {
          /* texture failed → plane stays hidden, DOM <img> shows through */
        },
      );

      const mesh = new THREE.Mesh(geometry, mat);
      mesh.frustumCulled = false;
      mesh.visible = false;
      scene.add(mesh);
      entry.mesh = mesh;
      entry.mat = mat;
      return entry;
    });

    /* ── Intro reveal on scroll (ports Card.js show/hide) ── */
    const show = (e: Entry) => {
      e.shown = true;
      e.card.classList.add("is-visible");
      const u = e.mat.uniforms;
      gsap.killTweensOf([u.uBulge, u.uIntro, u.uReveal]);
      gsap.fromTo(u.uReveal, { value: 0 }, { value: 1, duration: 0.5 });
      gsap.fromTo(
        u.uBulge,
        { value: 1 },
        { value: 0, duration: 1.8, ease: "power3.out" },
      );
      gsap.to(u.uIntro, { value: 1, duration: 5 });
    };
    const hide = (e: Entry) => {
      e.shown = false;
      e.card.classList.remove("is-visible");
      const u = e.mat.uniforms;
      gsap.killTweensOf([u.uBulge, u.uIntro, u.uReveal]);
      gsap.to(u.uReveal, { value: 0, duration: 0.4 });
      gsap.to(u.uBulge, { value: 1, duration: 1.8, ease: "power3.out" });
      gsap.to(u.uIntro, { value: 0, duration: 1 });
    };

    const io = new IntersectionObserver(
      (obs) =>
        obs.forEach((o) => {
          const e = entries.find((x) => x.card === o.target);
          if (!e) return;
          if (o.isIntersecting) show(e);
          else hide(e);
        }),
      { threshold: 0.0 },
    );
    entries.forEach((e) => io.observe(e.card));

    /* ── Hover bulge (ports Card.js mouse handlers) ── */
    const onEnter = (e: Entry) => () => {
      const u = e.mat.uniforms;
      gsap.to(u.uIntro, { value: 1, duration: 5, ease: "expo.out" });
      gsap.to(u.uBulge, {
        value: 1,
        duration: 1,
        ease: "expo.out",
        overwrite: true,
      });
    };
    const onLeave = (e: Entry) => () => {
      gsap.to(e.mat.uniforms.uBulge, {
        value: 0,
        duration: 1,
        ease: "expo.out",
        overwrite: true,
      });
    };
    const onMove = (e: Entry) => (ev: MouseEvent) => {
      const r = e.el.getBoundingClientRect();
      e.mouse.set(
        gsap.utils.clamp(0, 1, (ev.clientX - r.left) / r.width),
        gsap.utils.clamp(0, 1, 1 - (ev.clientY - r.top) / r.height),
      );
    };
    const handlers = entries.map((e) => {
      const enter = onEnter(e);
      const leave = onLeave(e);
      const move = onMove(e);
      e.el.addEventListener("mouseenter", enter);
      e.el.addEventListener("mouseleave", leave);
      e.el.addEventListener("mousemove", move);
      return { e, enter, leave, move };
    });

    /* ── Render loop — sync planes to live DOM rects ── */
    let running = true;
    let raf = 0;
    const render = () => {
      if (!running) return;
      const H = window.innerHeight;
      const rPx = radiusPx();
      for (const e of entries) {
        if (!e.ready) {
          e.mesh.visible = false;
          continue;
        }
        const r = e.el.getBoundingClientRect();
        if (r.bottom < -50 || r.top > H + 50 || r.width < 1) {
          e.mesh.visible = false;
          continue;
        }
        e.mesh.visible = true;
        e.mesh.scale.set(r.width, r.height, 1);
        e.mesh.position.set(
          r.left + r.width / 2,
          H - (r.top + r.height / 2),
          0,
        );
        const u = e.mat.uniforms;
        (u.uPlaneSize.value as THREE.Vector2).set(r.width, r.height);
        u.uRadiusPx.value = rPx;
        const m = u.uMouse.value as THREE.Vector2;
        m.x = gsap.utils.interpolate(m.x, e.mouse.x, 0.1);
        m.y = gsap.utils.interpolate(m.y, e.mouse.y, 0.1);
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    /* Pause the loop entirely when the whole section is out of view */
    const sectionIO = new IntersectionObserver(
      ([o]) => {
        if (o.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(render);
        } else if (!o.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );
    if (sectionRef.current) sectionIO.observe(sectionRef.current);

    const onResize = () => setSize();
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      io.disconnect();
      sectionIO.disconnect();
      handlers.forEach(({ e, enter, leave, move }) => {
        e.el.removeEventListener("mouseenter", enter);
        e.el.removeEventListener("mouseleave", leave);
        e.el.removeEventListener("mousemove", move);
      });
      entries.forEach((e) => {
        gsap.killTweensOf([
          e.mat.uniforms.uBulge,
          e.mat.uniforms.uIntro,
          e.mat.uniforms.uReveal,
        ]);
        e.el.classList.remove("wgl-ready");
        (e.mat.uniforms.uTexture.value as THREE.Texture | null)?.dispose();
        e.mat.dispose();
      });
      geometry.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);
  return (
    <section className="wgl-showcase" ref={sectionRef} id="projects">
      {portalReady &&
        createPortal(
          <div className="wgl-logo-bg" ref={logoBgHostRef} aria-hidden>
            <div className="wgl-logo-bg-frame">
              <p className="wgl-logo-bg-text">maitriiinfotech.</p>
              <p className="wgl-logo-bg-tagline">
                <span className="wgl-logo-bg-tagline-word">Innovate</span>
                <span className="wgl-logo-bg-tagline-dot" aria-hidden />
                <span className="wgl-logo-bg-tagline-word">Integrate</span>
                <span className="wgl-logo-bg-tagline-dot" aria-hidden />
                <span className="wgl-logo-bg-tagline-word">Implement</span>
              </p>
              {/* the "line beside the tagline" IS the rectangle — the two
                  paths start at the tagline (just outside Innovate / just
                  outside Implement) and draw out to the corners, up the
                  sides, and in across the top to meet at top-centre,
                  enclosing the wordmark. Geometry is computed in JS from the
                  live measured box (see buildRect) so no aspect-stretch can
                  distort the draw. */}
              <svg className="wgl-logo-bg-rect" aria-hidden>
                <path className="wgl-logo-bg-rect-path wgl-logo-bg-rect-path--left" />
                <path className="wgl-logo-bg-rect-path wgl-logo-bg-rect-path--right" />
              </svg>
            </div>
          </div>,
          document.body,
        )}

      <div className="wgl-showcase-header">
        <span className="wgl-showcase-badge">Selected Work</span>
        <h2>Projects We&apos;re Proud Of</h2>
      </div>

      <div className="wgl-track" ref={trackRef}>
        {PORTFOLIO_PROJECTS.map((project) => (
          <div className="wgl-card" key={project.title}>
            <div className="wgl-card__content">
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="wgl-card__content--empty" aria-hidden />
              )}
              {/* Confidential client — mask the screenshot with a solid red
                  cover so the client identity in the artwork isn't exposed. */}
              {project.confidential && (
                <div className="wgl-card__confidential-cover">Confidential</div>
              )}
            </div>
            {/* Info panel — sits BELOW the image (both desktop & mobile),
                always visible, never overlaps the artwork. */}
            <div className="wgl-card__details">
              <span className="wgl-card__category">
                {project.category}
                {project.confidential && (
                  <span className="wgl-card__confidential-badge">Confidential</span>
                )}
              </span>
              <h3 className="wgl-card__title">{project.title}</h3>
              <p className="wgl-card__desc">{project.description}</p>
              {project.confidential && (
                <p className="wgl-card__confidential-note">
                  Project details withheld under confidentiality policy.
                </p>
              )}
              <div className="wgl-card__tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="wgl-card__tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="wgl-card__result">
                <span className="wgl-card__result-label">Result:</span>
                <span className="wgl-card__result-val">{project.results}</span>
              </div>
              {project.link && (
                <div className="wgl-card__cta">
                  <a
                    href={project.link}
                    target={project.link.startsWith("http") || project.link.includes("gardengenai") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="wgl-card__cta-btn"
                  >
                    <span>
                      {project.link.startsWith("http") ? "Visit Website" : "View Case Study"}
                    </span>
                    <ArrowRight className="wgl-card__cta-icon" />
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="wgl-showcase-cta">
        <Link href="/contact">
          <span>Start Your Project</span>
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
