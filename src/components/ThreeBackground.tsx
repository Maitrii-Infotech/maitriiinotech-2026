"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import gsap from "gsap";

/**
 * ThreeBackground — floating particle-network with bloom + mouse parallax.
 * Renders as a fixed full-viewport canvas (z-index:0).
 * Brand palette: maitrii-navy #0B1428 | maitrii-red #E63746
 */

const PARTICLE_COUNT = 220;
const CONNECTION_DIST = 120;
const NAVY      = new THREE.Color("#0B1428");
const NAVY_DEEP = new THREE.Color("#182543");
const RED       = new THREE.Color("#E63746");

export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine   = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const mount = mountRef.current!;
    const W = window.innerWidth;
    const H = window.innerHeight;

    /* ── Renderer ──────────────────────────────────────────────── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(NAVY, 1);
    mount.appendChild(renderer.domElement);

    /* ── Scene / Camera ────────────────────────────────────────── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 2000);
    camera.position.z = 600;

    scene.add(new THREE.AmbientLight(0xffffff, 0.3));
    const dirLight = new THREE.DirectionalLight(0xe63746, 0.8);
    dirLight.position.set(1, 1, 1);
    scene.add(dirLight);

    /* ── Particles ─────────────────────────────────────────────── */
    type Particle = { mesh: THREE.Mesh; vel: THREE.Vector3; basePos: THREE.Vector3 };
    const sphereGeo  = new THREE.SphereGeometry(1, 8, 8);
    const particles: Particle[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const isRed = Math.random() < 0.12;
      const size  = isRed ? Math.random() * 4 + 2 : Math.random() * 2 + 0.5;
      const mat   = new THREE.MeshStandardMaterial({
        color: isRed ? RED : NAVY_DEEP,
        emissive: isRed ? RED : NAVY_DEEP,
        emissiveIntensity: isRed ? 1.5 : 0.3,
        roughness: 0.2, metalness: 0.8,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.scale.setScalar(size);
      const x = (Math.random() - 0.5) * W;
      const y = (Math.random() - 0.5) * H;
      const z = (Math.random() - 0.5) * 400;
      mesh.position.set(x, y, z);
      const basePos = new THREE.Vector3(x, y, z);
      const vel     = new THREE.Vector3((Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3, 0);
      scene.add(mesh);
      particles.push({ mesh, vel, basePos });
    }

    /* ── Connection lines ──────────────────────────────────────── */
    const MAX_LINES  = PARTICLE_COUNT * 4;
    const linePosArr = new Float32Array(MAX_LINES * 2 * 3);
    const lineColArr = new Float32Array(MAX_LINES * 2 * 3);
    const lineGeo    = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePosArr, 3));
    lineGeo.setAttribute("color",    new THREE.BufferAttribute(lineColArr,  3));
    const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.35 });
    scene.add(new THREE.LineSegments(lineGeo, lineMat));

    /* ── Bloom post-processing ─────────────────────────────────── */
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.9, 0.5, 0.1));

    /* ── Mouse parallax ────────────────────────────────────────── */
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x =  (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    /* ── Resize ────────────────────────────────────────────────── */
    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h); composer.setSize(w, h);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    /* ── Fade-in ───────────────────────────────────────────────── */
    gsap.fromTo(mount, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: "power2.out" });

    /* ── Animation loop ────────────────────────────────────────── */
    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Drift + bounce
      particles.forEach((p, i) => {
        p.mesh.position.x += p.vel.x;
        p.mesh.position.y += p.vel.y;
        const hw = window.innerWidth  / 2 + 80;
        const hh = window.innerHeight / 2 + 80;
        if (p.mesh.position.x >  hw || p.mesh.position.x < -hw) p.vel.x *= -1;
        if (p.mesh.position.y >  hh || p.mesh.position.y < -hh) p.vel.y *= -1;
        p.mesh.position.z = p.basePos.z + Math.sin(t * 0.5 + i) * 20;
      });

      // Rebuild connection lines
      let seg = 0;
      for (let a = 0; a < particles.length && seg < MAX_LINES; a++) {
        for (let b = a + 1; b < particles.length && seg < MAX_LINES; b++) {
          const pa = particles[a].mesh.position;
          const pb = particles[b].mesh.position;
          const dist = Math.hypot(pa.x - pb.x, pa.y - pb.y);
          if (dist < CONNECTION_DIST) {
            const alpha = 1 - dist / CONNECTION_DIST;
            const base  = seg * 6;
            linePosArr[base]   = pa.x; linePosArr[base+1] = pa.y; linePosArr[base+2] = pa.z;
            linePosArr[base+3] = pb.x; linePosArr[base+4] = pb.y; linePosArr[base+5] = pb.z;
            const r  = NAVY_DEEP.r + (RED.r - NAVY_DEEP.r) * alpha * 0.6;
            const g  = NAVY_DEEP.g + (RED.g - NAVY_DEEP.g) * alpha * 0.6;
            const bC = NAVY_DEEP.b + (RED.b - NAVY_DEEP.b) * alpha * 0.6;
            lineColArr[base]   = r; lineColArr[base+1] = g; lineColArr[base+2] = bC;
            lineColArr[base+3] = r; lineColArr[base+4] = g; lineColArr[base+5] = bC;
            seg++;
          }
        }
      }
      lineGeo.setDrawRange(0, seg * 2);
      (lineGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (lineGeo.attributes.color    as THREE.BufferAttribute).needsUpdate = true;

      // Mouse parallax tilt
      scene.rotation.y = THREE.MathUtils.lerp(scene.rotation.y, mouse.x * 0.08, 0.04);
      scene.rotation.x = THREE.MathUtils.lerp(scene.rotation.x, mouse.y * 0.05, 0.04);

      composer.render();
    };
    animate();

    /* ── Cleanup ───────────────────────────────────────────────── */
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      sphereGeo.dispose();
      particles.forEach((p) => (p.mesh.material as THREE.Material).dispose());
      lineGeo.dispose(); lineMat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
