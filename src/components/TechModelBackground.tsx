"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import gsap from "gsap";

/**
 * TechModelBackground — Loads a 3D model (.glb) as a fixed background.
 * Includes a beautiful procedural fallback (nested orbits/grid sphere) if the model is not found.
 * Also integrates the frosted-glass blur eraser with static noise grain.
 */

const BRUSH_SIZE = 120;
const HEAL_ALPHA = 0.015;
const MASK_SCALE = 0.25;

export default function TechModelBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const frostRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const mount = mountRef.current;
    const canvas = frostRef.current;
    if (!mount || !canvas) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    /* ── 1. Create WebGL Renderer & Scene ────────────────────────── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0b1428, 1); // maitrii-navy base
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    camera.position.z = 12;

    /* ── 2. Add Premium Lighting ─────────────────────────────────── */
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xE63746, 1.5); // maitrii-red key light
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x0074d9, 1.2); // blue fill light
    dirLight2.position.set(-5, -5, 5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 1, 50);
    pointLight.position.set(0, 0, 8);
    scene.add(pointLight);

    /* ── 3. Load GLTF Model / Construct Fallback ─────────────────── */
    let modelGroup = new THREE.Group();
    scene.add(modelGroup);

    let isFallback = true;
    let fallbackMesh: THREE.Group | null = null;

    const createFallback = () => {
      fallbackMesh = new THREE.Group();

      // Outer wireframe sphere
      const sphereGeo = new THREE.SphereGeometry(2.5, 24, 24);
      const wireframeMat = new THREE.MeshBasicMaterial({
        color: 0x182543, // maitrii-navy-deep
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      });
      const outerSphere = new THREE.Mesh(sphereGeo, wireframeMat);
      fallbackMesh.add(outerSphere);

      // Inner glowing core
      const coreGeo = new THREE.SphereGeometry(0.8, 16, 16);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xE63746, // maitrii-red
        emissive: 0xE63746,
        emissiveIntensity: 1.5,
        roughness: 0.1,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      fallbackMesh.add(core);

      // Orbiting rings (orbits)
      const ringGeo = new THREE.RingGeometry(1.5, 1.53, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xE63746,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      
      const orbit1 = new THREE.Mesh(ringGeo, ringMat);
      orbit1.rotation.x = Math.PI / 3;
      fallbackMesh.add(orbit1);

      const orbit2 = new THREE.Mesh(ringGeo, ringMat);
      orbit2.rotation.y = Math.PI / 4;
      fallbackMesh.add(orbit2);

      const orbit3 = new THREE.Mesh(ringGeo, ringMat);
      orbit3.rotation.x = -Math.PI / 4;
      fallbackMesh.add(orbit3);

      modelGroup.add(fallbackMesh);
    };

    // Attempt loading custom .glb model
    const loader = new GLTFLoader();
    loader.load(
      "/models/tech-core.glb",
      (gltf) => {
        isFallback = false;
        modelGroup.add(gltf.scene);
        // Autoscale model to fit scene
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        if (maxDim > 0) {
          const scale = 3.5 / maxDim;
          gltf.scene.scale.set(scale, scale, scale);
        }
      },
      undefined,
      (err) => {
        console.warn("Could not load /models/tech-core.glb. Rending procedural wireframe core fallback.", err);
        createFallback();
      }
    );

    /* ── 4. Static Noise Grain Generator ─────────────────────────── */
    const noiseCanvas = document.createElement("canvas");
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const nctx = noiseCanvas.getContext("2d")!;
    const imgData = nctx.createImageData(128, 128);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const val = Math.floor(Math.random() * 255);
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
      data[i + 3] = 16; // Subtle 6% opacity noise
    }
    nctx.putImageData(imgData, 0, 0);

    /* ── 5. Masking & Compositor Canvases ── */
    const ctx = canvas.getContext("2d")!;
    const maskCanvas = document.createElement("canvas");
    const mctx = maskCanvas.getContext("2d")!;

    let dpr = 1;
    let canvasW = 0, canvasH = 0;
    let mw = 0, mh = 0;
    let touchX = 0, touchY = 0;
    let active = false;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      // WebGL Resize
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      // Output Canvas Resize
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvasW = w;
      canvasH = h;

      // Mask Canvas Resize
      mw = Math.ceil(w * MASK_SCALE);
      mh = Math.ceil(h * MASK_SCALE);
      maskCanvas.width = mw;
      maskCanvas.height = mh;

      mctx.fillStyle = "white";
      mctx.fillRect(0, 0, mw, mh);
    };
    resize();

    /* ── 6. Mouse Interaction ────────────────────────────────────── */
    const mouse = { x: 0, y: 0 };
    const scaledBrush = BRUSH_SIZE * MASK_SCALE;

    const onMouseMove = (e: MouseEvent) => {
      const cx = e.clientX * MASK_SCALE;
      const cy = e.clientY * MASK_SCALE;

      // Parallax mouse coordinates (-1 to 1)
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;

      if (!active) {
        touchX = cx;
        touchY = cy;
        active = true;
      }

      // Erase blur (draw transparent)
      mctx.globalCompositeOperation = "destination-out";
      mctx.lineWidth = scaledBrush;
      mctx.lineCap = "round";
      mctx.lineJoin = "round";
      mctx.beginPath();
      mctx.moveTo(touchX, touchY);
      mctx.lineTo(cx, cy);
      mctx.stroke();

      touchX = cx;
      touchY = cy;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    /* ── 7. Render Loop ── */
    let raf = 0;
    const clock = new THREE.Clock();

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const elapsedTime = clock.getElapsedTime();

      // Slow idle rotations
      modelGroup.rotation.y = elapsedTime * 0.15;
      modelGroup.rotation.x = elapsedTime * 0.05;

      // Rotate individual fallback orbit rings
      if (fallbackMesh) {
        fallbackMesh.children[2].rotation.z = elapsedTime * 0.5; // orbit 1
        fallbackMesh.children[3].rotation.z = -elapsedTime * 0.4; // orbit 2
        fallbackMesh.children[4].rotation.y = elapsedTime * 0.3; // orbit 3
      }

      // Mouse Parallax drift (tilt camera/group towards cursor)
      modelGroup.position.x = THREE.MathUtils.lerp(modelGroup.position.x, mouse.x * 0.5, 0.05);
      modelGroup.position.y = THREE.MathUtils.lerp(modelGroup.position.y, mouse.y * 0.5, 0.05);

      renderer.render(scene, camera);

      // ── Compositor ──
      // A. Heal mask
      mctx.globalCompositeOperation = "source-over";
      mctx.fillStyle = `rgba(255, 255, 255, ${HEAL_ALPHA})`;
      mctx.fillRect(0, 0, mw, mh);

      // B. Clear visible 2D compositor canvas
      ctx.clearRect(0, 0, canvasW, canvasH);

      // C. Draw blurred WebGL model
      ctx.globalCompositeOperation = "source-over";
      (ctx as any).filter = "blur(24px)";
      ctx.drawImage(renderer.domElement, 0, 0, canvasW, canvasH);

      // D. Draw noise pattern
      (ctx as any).filter = "none";
      const pattern = ctx.createPattern(noiseCanvas, "repeat");
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, canvasW, canvasH);
      }

      // E. Mask out erased trail to show sharp WebGL core beneath
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(maskCanvas, 0, 0, canvasW, canvasH);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", resize);

    /* ── 8. Cleanup ──────────────────────────────────────────────── */
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);

      // Dispose Three.js objects
      renderer.dispose();
      scene.clear();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      {/* 3D WebGL Model Container */}
      <div
        ref={mountRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* Compositor Canvas for dynamic frosted-glass mask */}
      <canvas
        ref={frostRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* Red Cursor follow element */}
      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          margin: "-18px 0 0 -18px",
          borderRadius: "50%",
          background: "#E63746",
          pointerEvents: "none",
          zIndex: 3,
          transform: "translate3d(-100px, -100px, 0)",
          willChange: "transform",
          mixBlendMode: "difference",
        }}
        aria-hidden="true"
      />
    </>
  );
}
