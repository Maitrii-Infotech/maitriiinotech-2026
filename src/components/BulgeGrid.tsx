"use client";

import { useEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";

/**
 * WebGL bulge/distortion overlay for the editorial grid.
 *
 * Ported from Robin Payot's OGL "bulge effect" (Codrops) to Three.js.
 * https://github.com/Robpayot/webgl-distortion-bulge-effect
 *
 * How it works:
 *  - ONE fixed, transparent, pointer-events:none <canvas> covers the viewport
 *    (a single WebGL context — never one-per-card, which would blow the
 *    browser's ~16 context limit).
 *  - Every `.card-image-wrapper` inside `gridRef` gets its own textured plane in
 *    an orthographic, pixel-mapped scene. Each frame the plane is synced to the
 *    wrapper's live getBoundingClientRect() — so it inherits the card's GSAP
 *    reveal + scroll transforms for free.
 *  - Hovering a card lerps `uBulge` 0→1; the fragment shader magnifies UVs
 *    radially around the cursor (the signature bulge).
 *  - Texture is contain-fit (matches the DOM `object-fit: contain` + bg2
 *    letterbox) and corners are masked to the 8px card radius via an SDF.
 *
 * Fallback: touch / reduced-motion / no-WebGL → does nothing, the DOM <img>
 * stays visible underneath.
 */

const BG2 = new THREE.Color("#d7dbd2"); // letterbox fill — matches --bg2
const RADIUS_PX = 8; // card border-radius
const UNIFORM_STRENGTH = 1.1;
const UNIFORM_RADIUS = 0.95;

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2  uTexSize;    // source image px
  uniform vec2  uPlaneSize;  // plane px
  uniform vec2  uMouse;      // 0..1, v up
  uniform float uBulge;      // 0..1 hover mix
  uniform float uStrength;
  uniform float uRadius;
  uniform float uRadiusPx;   // corner radius px
  uniform float uAlpha;      // intro fade
  uniform vec3  uBg;         // letterbox color

  varying vec2 vUv;

  // Robpayot bulge: magnify UVs radially around the mouse.
  vec2 bulge(vec2 uv, vec2 center) {
    uv -= center;
    float dist = length(uv) / uRadius;
    float distPow = pow(dist, 4.0);
    float strengthAmount = uStrength / (1.0 + distPow);
    uv *= (1.0 - uBulge) + uBulge * strengthAmount;
    uv += center;
    return uv;
  }

  void main() {
    vec2 buv = bulge(vUv, uMouse);

    // contain-fit the texture inside the plane (letterbox the rest)
    vec2 c = buv - 0.5;
    float planeAspect = uPlaneSize.x / uPlaneSize.y;
    float texAspect   = uTexSize.x / uTexSize.y;
    if (texAspect > planeAspect) {
      c.y *= texAspect / planeAspect;
    } else {
      c.x *= planeAspect / texAspect;
    }
    vec2 tuv = c + 0.5;

    vec3 col = uBg;
    if (tuv.x >= 0.0 && tuv.x <= 1.0 && tuv.y >= 0.0 && tuv.y <= 1.0) {
      col = texture2D(uTexture, tuv).rgb;
    }

    // rounded-rect corner mask (SDF)
    vec2 p = (vUv - 0.5) * uPlaneSize;
    vec2 half = uPlaneSize * 0.5;
    vec2 q = abs(p) - (half - uRadiusPx);
    float d = length(max(q, 0.0)) - uRadiusPx;
    float mask = 1.0 - smoothstep(-1.0, 1.0, d);

    gl_FragColor = vec4(col, mask * uAlpha);
  }
`;

type CardEntry = {
  el: HTMLElement;
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  mouse: THREE.Vector2; // target
  intro: boolean;
  ready: boolean; // texture loaded — only then draw the plane
};

export default function BulgeGrid({
  gridRef,
}: {
  gridRef: React.RefObject<HTMLDivElement | null>;
}) {
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    // ── Guards: desktop pointer only, motion allowed, WebGL available ──
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !finePointer) return;

    const wrappers = Array.from(
      grid.querySelectorAll<HTMLElement>(".card-image-wrapper")
    );
    if (!wrappers.length) return;

    const canvas = document.createElement("canvas");
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch {
      return; // no WebGL → DOM <img> fallback stays
    }

    canvas.className = "bulge-grid-canvas";
    document.body.appendChild(canvas);
    // Note: the DOM <img> is intentionally left visible underneath. The opaque
    // plane covers it once its texture loads; if a texture 404s, the plane never
    // draws and the DOM image remains as the fallback (no blank cards).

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

    const entries: CardEntry[] = wrappers.map((el) => {
      const img = el.querySelector("img");
      const src = img?.getAttribute("src") ?? "";

      const entry: CardEntry = {
        el,
        mesh: null as unknown as THREE.Mesh,
        mat: null as unknown as THREE.ShaderMaterial,
        mouse: new THREE.Vector2(0.5, 0.5),
        intro: false,
        ready: false,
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
          uBulge: { value: 0 },
          uStrength: { value: UNIFORM_STRENGTH },
          uRadius: { value: UNIFORM_RADIUS },
          uRadiusPx: { value: RADIUS_PX },
          uAlpha: { value: 0 },
          uBg: { value: BG2 },
        },
      });

      loader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          mat.uniforms.uTexture.value = tex;
          mat.uniforms.uTexSize.value.set(tex.image.width, tex.image.height);
          entry.ready = true;
        },
        undefined,
        () => {
          /* load failed → plane stays hidden, DOM <img> shows through */
        }
      );

      const mesh = new THREE.Mesh(geometry, mat);
      mesh.frustumCulled = false;
      mesh.visible = false;
      scene.add(mesh);

      entry.mesh = mesh;
      entry.mat = mat;
      return entry;
    });

    // ── Per-card hover wiring ──────────────────────────────
    const onEnter = (e: CardEntry) => () => {
      gsap.to(e.mat.uniforms.uBulge, {
        value: 1,
        duration: 1,
        ease: "expo.out",
        overwrite: true,
      });
    };
    const onLeave = (e: CardEntry) => () => {
      gsap.to(e.mat.uniforms.uBulge, {
        value: 0,
        duration: 1,
        ease: "expo.out",
        overwrite: true,
      });
    };
    const onMove = (e: CardEntry) => (ev: MouseEvent) => {
      const r = e.el.getBoundingClientRect();
      e.mouse.set(
        gsap.utils.clamp(0, 1, (ev.clientX - r.left) / r.width),
        gsap.utils.clamp(0, 1, 1 - (ev.clientY - r.top) / r.height)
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

    // Intro fade-in when a card first enters the viewport
    const io = new IntersectionObserver(
      (obs) => {
        obs.forEach((o) => {
          const entry = entries.find((e) => e.el === o.target);
          if (o.isIntersecting && entry && !entry.intro) {
            entry.intro = true;
            gsap.to(entry.mat.uniforms.uAlpha, {
              value: 1,
              duration: 0.8,
              ease: "power3.out",
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    entries.forEach((e) => io.observe(e.el));

    // ── Render loop — sync planes to live DOM rects ────────
    let running = true;
    let raf = 0;
    const vh = () => window.innerHeight;
    const render = () => {
      if (!running) return;
      const H = vh();
      for (const e of entries) {
        if (!e.ready) {
          e.mesh.visible = false;
          continue;
        }
        const r = e.el.getBoundingClientRect();
        // cull fully off-screen cards
        if (r.bottom < -50 || r.top > H + 50) {
          e.mesh.visible = false;
          continue;
        }
        e.mesh.visible = true;
        e.mesh.scale.set(r.width, r.height, 1);
        e.mesh.position.set(
          r.left + r.width / 2,
          H - (r.top + r.height / 2),
          0
        );
        e.mat.uniforms.uPlaneSize.value.set(r.width, r.height);
        // lerp cursor toward target (0.1) for a weighted follow
        const m = e.mat.uniforms.uMouse.value as THREE.Vector2;
        m.x = gsap.utils.interpolate(m.x, e.mouse.x, 0.1);
        m.y = gsap.utils.interpolate(m.y, e.mouse.y, 0.1);
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    // Pause the loop entirely when the grid is out of view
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
      { threshold: 0 }
    );
    sectionIO.observe(grid);

    const onResize = () => setSize();
    window.addEventListener("resize", onResize);

    // ── Cleanup ────────────────────────────────────────────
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
        const t = e.mat.uniforms.uTexture.value as THREE.Texture | null;
        t?.dispose();
        e.mat.dispose();
      });
      geometry.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [gridRef]);

  return null;
}
