"use client";

import { useEffect, useRef, useCallback } from "react";

/* ──────────────────────────────────────────────────────────
   WebGL Particle Background
   ──────────────────────────────────────────────────────────
   Raw WebGL floating particles — navy (#0B1428) + coral red
   (#E63746) dots that drift slowly. No Three.js dependency.
   Ultra-lightweight; runs at 60 fps with ~200 particles.
   ────────────────────────────────────────────────────────── */

/* ── Shader sources ──────────────────────────────────────── */
const VERT_SRC = `
  attribute vec2 a_position;
  attribute float a_size;
  attribute vec4 a_color;
  attribute float a_alpha;
  uniform vec2 u_resolution;
  varying vec4 v_color;

  void main() {
    // Convert pixel coords → clip-space
    vec2 clip = (a_position / u_resolution) * 2.0 - 1.0;
    clip.y *= -1.0;  // flip Y
    gl_Position = vec4(clip, 0.0, 1.0);
    gl_PointSize = a_size;
    v_color = vec4(a_color.rgb, a_color.a * a_alpha);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec4 v_color;

  void main() {
    // Soft circle with feathered edge
    float dist = length(gl_PointCoord - vec2(0.5));
    float alpha = 1.0 - smoothstep(0.35, 0.5, dist);
    gl_FragColor = vec4(v_color.rgb, v_color.a * alpha);
  }
`;

/* ── Particle type ───────────────────────────────────────── */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  /** Oscillation phase so each particle drifts uniquely */
  phase: number;
}

/* ── Color palette (brand-safe) ──────────────────────────── */
const COLORS = [
  { r: 11 / 255, g: 20 / 255, b: 40 / 255 },   // maitrii-navy
  { r: 24 / 255, g: 37 / 255, b: 67 / 255 },   // maitrii-navy-deep
  { r: 230 / 255, g: 55 / 255, b: 70 / 255 },   // maitrii-red
  { r: 204 / 255, g: 25 / 255, b: 40 / 255 },   // maitrii-red-dark
  { r: 230 / 255, g: 55 / 255, b: 70 / 255, alpha: 0.4 }, // faint coral
];

const PARTICLE_COUNT = 180;

function createParticle(w: number, h: number): Particle {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.2 - 0.1, // slight upward bias
    size: Math.random() * 3 + 1.5,
    r: color.r,
    g: color.g,
    b: color.b,
    alpha: (color as { alpha?: number }).alpha ?? (Math.random() * 0.35 + 0.08),
    phase: Math.random() * Math.PI * 2,
  };
}

/* ── Helper: compile a shader ────────────────────────────── */
function compileShader(
  gl: WebGLRenderingContext,
  src: string,
  type: number
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("Shader compile error:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/* ── Component ───────────────────────────────────────────── */
interface Props {
  className?: string;
  style?: React.CSSProperties;
}

export default function ParticleBackground({ className, style }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
    });
    if (!gl) return;

    // ── Compile shaders & link program ───────────────────
    const vert = compileShader(gl, VERT_SRC, gl.VERTEX_SHADER);
    const frag = compileShader(gl, FRAG_SRC, gl.FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Program link error:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // ── Attribute / uniform locations ────────────────────
    const a_position = gl.getAttribLocation(program, "a_position");
    const a_size = gl.getAttribLocation(program, "a_size");
    const a_color = gl.getAttribLocation(program, "a_color");
    const a_alpha = gl.getAttribLocation(program, "a_alpha");
    const u_resolution = gl.getUniformLocation(program, "u_resolution");

    // ── Buffers ─────────────────────────────────────────
    const posBuf = gl.createBuffer()!;
    const sizeBuf = gl.createBuffer()!;
    const colorBuf = gl.createBuffer()!;
    const alphaBuf = gl.createBuffer()!;

    // ── Init particles ──────────────────────────────────
    const w = canvas.width;
    const h = canvas.height;
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () =>
      createParticle(w, h)
    );

    // ── Blending ────────────────────────────────────────
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // ── Typed arrays (reused each frame) ────────────────
    const positions = new Float32Array(PARTICLE_COUNT * 2);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const colors = new Float32Array(PARTICLE_COUNT * 4);
    const alphas = new Float32Array(PARTICLE_COUNT);

    let time = 0;

    const render = () => {
      time += 0.008;
      const particles = particlesRef.current;

      // Update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Gentle sine drift
        p.x += p.vx + Math.sin(time + p.phase) * 0.15;
        p.y += p.vy + Math.cos(time * 0.7 + p.phase) * 0.1;

        // Wrap around edges
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        // Gentle pulsing alpha
        const pulse = 0.7 + 0.3 * Math.sin(time * 0.5 + p.phase);

        positions[i * 2] = p.x;
        positions[i * 2 + 1] = p.y;
        sizes[i] = p.size * dpr;
        colors[i * 4] = p.r;
        colors[i * 4 + 1] = p.g;
        colors[i * 4 + 2] = p.b;
        colors[i * 4 + 3] = 1.0;
        alphas[i] = p.alpha * pulse;
      }

      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0); // transparent background
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u_resolution, w, h);

      // Upload positions
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(a_position);
      gl.vertexAttribPointer(a_position, 2, gl.FLOAT, false, 0, 0);

      // Upload sizes
      gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf);
      gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(a_size);
      gl.vertexAttribPointer(a_size, 1, gl.FLOAT, false, 0, 0);

      // Upload colors
      gl.bindBuffer(gl.ARRAY_BUFFER, colorBuf);
      gl.bufferData(gl.ARRAY_BUFFER, colors, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(a_color);
      gl.vertexAttribPointer(a_color, 4, gl.FLOAT, false, 0, 0);

      // Upload alphas
      gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuf);
      gl.bufferData(gl.ARRAY_BUFFER, alphas, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(a_alpha);
      gl.vertexAttribPointer(a_alpha, 1, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    // Cleanup function returned to be called on unmount
    return () => {
      cancelAnimationFrame(rafRef.current);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(sizeBuf);
      gl.deleteBuffer(colorBuf);
      gl.deleteBuffer(alphaBuf);
    };
  }, []);

  useEffect(() => {
    const cleanup = init();

    const handleResize = () => {
      cancelAnimationFrame(rafRef.current);
      if (cleanup) cleanup();
      // Small delay to let layout settle
      setTimeout(() => init(), 100);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      if (cleanup) cleanup();
      window.removeEventListener("resize", handleResize);
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}
