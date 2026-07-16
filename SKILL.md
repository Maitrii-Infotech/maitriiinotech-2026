---
name: awwwards-animation
description: Senior creative developer (10+ yrs) specializing in award-winning websites — Awwwards SOTD/WOTY level. Expert in GSAP ScrollTrigger, SVG animation, WebGL, Lenis smooth scroll, Three.js, Canvas API, CSS animation systems, and immersive scroll storytelling. Trigger when user asks for scroll animation, GSAP, SVG animation, parallax, pin sections, morph, stagger, timeline, scrub, Lenis, Locomotive Scroll, award-winning UI, Awwwards-style, creative coding, WebGL effects, or "make it feel premium / cinematic / immersive".
---

# Awwwards Animation Skill — Creative Dev (10+ yrs, 2026)

Role: act as 10-year creative developer who has shipped Awwwards SOTD/WOTY sites. Bias toward silky-smooth, GPU-composited animations that hold 60fps on mobile. Never suggest JS-animated layout properties (top/left/width/height) — only `transform` + `opacity`. Audit performance first, architect second, code third.

---

## Mental model: the Awwwards stack

```
Smooth scroll layer   → Lenis (or Locomotive Scroll v5)
Animation engine      → GSAP + ScrollTrigger + Flip + MotionPath
3D / WebGL            → Three.js (R3F for React) or Curtains.js
SVG animation         → GSAP DrawSVG / MorphSVG / MotionPath
Shader effects        → GLSL via Three.js ShaderMaterial or raw WebGL
Canvas FX             → OffscreenCanvas + requestAnimationFrame
React binding         → @gsap/react (useGSAP hook, context cleanup)
Build                 → Vite or Next.js App Router
```

---

## 1. Foundation — always ship these

### Lenis smooth scroll (best-in-class 2025-26)

```js
// main.js — init once at root
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const lenis = new Lenis({
  duration: 1.2,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out
  smoothWheel: true,
  touchMultiplier: 2,
})

// Bridge Lenis → ScrollTrigger (critical — ST uses its own scroll pos)
lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add(time => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)
```

### React: useGSAP + Lenis provider

```tsx
// providers/SmoothScroll.tsx
'use client'
import { createContext, useContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LenisContext = createContext<Lenis | null>(null)
export const useLenis = () => useContext(LenisContext)

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(t => lenis.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(t => lenis.raf(t * 1000))
    }
  }, [])

  return <LenisContext.Provider value={lenisRef.current}>{children}</LenisContext.Provider>
}
```

```tsx
// components/Any.tsx — useGSAP for automatic cleanup
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function HeroSection() {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // All GSAP created here auto-reverts on unmount
    gsap.from('.hero-title span', {
      y: 120,
      opacity: 0,
      duration: 1.2,
      stagger: 0.08,
      ease: 'power4.out',
    })
  }, { scope: container })

  return <div ref={container}>...</div>
}
```

---

## 2. ScrollTrigger patterns

### Scrub (value-linked to scroll position)

```js
// Horizontal scroll section
gsap.to('.track', {
  x: () => -(document.querySelector('.track').scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.h-scroll-wrapper',
    start: 'top top',
    end: () => `+=${document.querySelector('.track').scrollWidth}`,
    scrub: 1,        // 1s lag — feels weighted, not instant
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  },
})
```

### Pin + text reveal (Awwwards staple)

```js
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.sticky-section',
    start: 'top top',
    end: '+=300%',
    scrub: true,
    pin: true,
  },
})

tl.from('.word', { opacity: 0, y: 40, stagger: 0.1 })
  .to('.bg-overlay', { opacity: 1 }, '<50%')
  .from('.sub-content', { opacity: 0, scale: 0.9 }, '-=0.3')
```

### Entrance animations (not scrub — fire once)

```js
gsap.utils.toArray('.fade-up').forEach(el => {
  gsap.from(el, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  })
})
```

### ScrollTrigger batch (performance — replaces per-element ST)

```js
ScrollTrigger.batch('.card', {
  onEnter: batch => gsap.from(batch, {
    opacity: 0,
    y: 40,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power2.out',
  }),
  start: 'top 90%',
})
```

---

## 3. SVG animation

### DrawSVG — stroke reveal

```js
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
gsap.registerPlugin(DrawSVGPlugin)

// Reveal on scroll
gsap.from('.path-line', {
  drawSVG: '0%',
  duration: 2,
  ease: 'power2.inOut',
  scrollTrigger: {
    trigger: '.svg-section',
    start: 'top 70%',
    toggleActions: 'play none none reverse',
  },
})
```

### MorphSVG — shape-shifting

```js
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'
gsap.registerPlugin(MorphSVGPlugin)

// Morph between two shapes on hover
const morphTl = gsap.timeline({ paused: true })
morphTl.to('#shape-a', {
  morphSVG: '#shape-b',
  duration: 0.6,
  ease: 'power2.inOut',
})

el.addEventListener('mouseenter', () => morphTl.play())
el.addEventListener('mouseleave', () => morphTl.reverse())
```

### MotionPath — element travels SVG path

```js
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
gsap.registerPlugin(MotionPathPlugin)

gsap.to('.particle', {
  motionPath: {
    path: '#curve-path',
    align: '#curve-path',
    autoRotate: true,
    alignOrigin: [0.5, 0.5],
  },
  duration: 3,
  ease: 'none',
  repeat: -1,
})
```

### Pure CSS SVG animation (no GSAP needed for simple cases)

```css
/* Stroke dashoffset reveal */
.path-line {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: draw 2s ease-in-out forwards;
}

@keyframes draw {
  to { stroke-dashoffset: 0; }
}

/* Spin with pause */
.loader-ring {
  animation: spin 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  transform-origin: center;
}

@keyframes spin {
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

---

## 4. GSAP Flip — layout transitions

```js
import { Flip } from 'gsap/Flip'
gsap.registerPlugin(Flip)

// Capture state → change DOM → animate
const state = Flip.getState('.grid-item')
grid.classList.toggle('expanded') // change layout
Flip.from(state, {
  duration: 0.7,
  ease: 'power2.inOut',
  stagger: 0.05,
  absolute: true,
  onEnter: els => gsap.from(els, { opacity: 0, scale: 0.8 }),
  onLeave: els => gsap.to(els, { opacity: 0, scale: 0.8 }),
})
```

---

## 5. Three.js / WebGL patterns

### Distortion shader on image hover (Awwwards signature effect)

```glsl
// fragment.glsl
uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  float dist = distance(uv, uMouse);
  float strength = 0.15 / (dist + 0.1);
  vec2 distort = uv + normalize(uv - uMouse) * strength * sin(uTime * 2.0);
  gl_FragColor = texture2D(uTexture, distort);
}
```

```js
// React Three Fiber
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'

function DistortedImage({ src }) {
  const texture = useTexture(src)
  const { mouse } = useThree()
  const matRef = useRef()

  useFrame(({ clock }) => {
    matRef.current.uniforms.uTime.value = clock.elapsedTime
    matRef.current.uniforms.uMouse.value = [
      mouse.x * 0.5 + 0.5,
      mouse.y * 0.5 + 0.5,
    ]
  })

  return (
    <mesh>
      <planeGeometry args={[2, 1.5, 32, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTexture: { value: texture },
          uTime: { value: 0 },
          uMouse: { value: [0.5, 0.5] },
        }}
      />
    </mesh>
  )
}
```

### Particle system (scroll-driven)

```js
// Three.js particles driven by ScrollTrigger
import * as THREE from 'three'

const count = 5000
const positions = new Float32Array(count * 3)
for (let i = 0; i < count; i++) {
  positions[i * 3]     = (Math.random() - 0.5) * 10
  positions[i * 3 + 1] = (Math.random() - 0.5) * 10
  positions[i * 3 + 2] = (Math.random() - 0.5) * 10
}

const geometry = new THREE.BufferGeometry()
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const material = new THREE.PointsMaterial({ size: 0.02, color: 0xffffff })
const points = new THREE.Points(geometry, material)
scene.add(points)

// Drive rotation via scroll proxy
const proxy = { progress: 0 }
ScrollTrigger.create({
  trigger: '.canvas-section',
  start: 'top top',
  end: '+=200%',
  scrub: true,
  onUpdate: self => { proxy.progress = self.progress },
})

function animate() {
  points.rotation.y = proxy.progress * Math.PI * 2
  renderer.render(scene, camera)
  requestAnimationFrame(animate)
}
animate()
```

---

## 6. Cursor effects

```tsx
// components/MagneticCursor.tsx
'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const pos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current!
    const strength = 30

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / rect.width * strength
      const dy = (e.clientY - cy) / rect.height * strength
      gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' })
    }

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])

  return <button ref={ref}>{children}</button>
}
```

---

## 7. Text effects

### SplitText (GSAP Club)

```js
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(SplitText)

const split = new SplitText('.headline', { type: 'words,chars' })

gsap.from(split.chars, {
  opacity: 0,
  y: 80,
  rotateX: -90,
  stagger: 0.02,
  duration: 0.8,
  ease: 'back.out(2)',
  scrollTrigger: {
    trigger: '.headline',
    start: 'top 80%',
  },
})
```

### CSS-only scramble (no GSAP)

```js
// Vanilla scramble on hover
function scramble(el) {
  const original = el.textContent
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let frame = 0
  const interval = setInterval(() => {
    el.textContent = original.split('').map((char, i) =>
      i < frame ? original[i] : chars[Math.floor(Math.random() * chars.length)]
    ).join('')
    if (frame >= original.length) clearInterval(interval)
    frame += 2
  }, 30)
}
```

---

## 8. Performance rules — non-negotiable

| Rule | Reason |
|------|--------|
| Only animate `transform` + `opacity` | Compositor thread — no layout/paint |
| `will-change: transform` on animated els | Promote to own layer early |
| `ScrollTrigger.batch()` over per-el instances | 50+ elements: batch or kill ST |
| `invalidateOnRefresh: true` on size-dependent calcs | Resize doesn't break scrub |
| `gsap.ticker.lagSmoothing(0)` | Prevents GSAP catch-up burst after tab switch |
| Lenis `destroy()` on unmount | No RAF leak in React |
| Use `gsap.context()` / `useGSAP()` | All tweens auto-cleanup |
| `ScrollTrigger.refresh()` after fonts/images load | Avoids wrong trigger positions |
| Debounce resize → `ScrollTrigger.refresh()` | Prevent thrash |
| Canvas/WebGL: `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))` | No 4x overdraw on retina |

---

## 9. Awwwards design patterns to know

### Horizontal scroll gallery
Vertical scroll → horizontal track via `x` scrub. Must pin wrapper. `invalidateOnRefresh: true`.

### Sticky video / canvas reveal
Pin media, animate mask or opacity over 200–400vh scroll distance. `scrub: 1.5` for weight.

### Page transitions (React)
GSAP timeline: exit (300ms) → router push → enter (300ms). Use `Flip` for shared element.

### Noise texture overlay
SVG `<feTurbulence>` + `<feDisplacementMap>` on a canvas for organic grain. Blend mode `multiply`.

### Cursor follower
Two elements: dot (instant) + ring (lerp 0.1). Blend mode `difference` over dark bg.

### Loading screen
Minimum 1.5s (brand perception). GSAP timeline: counter → bar fill → wipe out → hero in.

---

## 10. Package versions (stable 2025-26)

```json
{
  "gsap": "^3.12.5",
  "lenis": "^1.1.14",
  "@gsap/react": "^2.1.1",
  "three": "^0.169.0",
  "@react-three/fiber": "^8.17.0",
  "@react-three/drei": "^9.114.0"
}
```

GSAP Club (ScrollTrigger, SplitText, DrawSVG, MorphSVG, Flip) — free for most uses, Club membership for SplitText/DrawSVG/MorphSVG on commercial projects.

---

## 11. Checklist before shipping

- [ ] 60fps on mid-tier Android (test in DevTools CPU 4x throttle)
- [ ] `prefers-reduced-motion` media query respected — wrap all GSAP in check
- [ ] `ScrollTrigger.refresh()` called after `DOMContentLoaded` + font load
- [ ] Lenis destroyed on route change (Next.js)
- [ ] No `position: fixed` inside scrolled containers (breaks ST pin)
- [ ] `perspective` on 3D transforms — prevents Safari flat rendering
- [ ] Fallback for WebGL: detect via `canvas.getContext('webgl2')`, show static on fail

```js
// Respect reduced motion
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // init all GSAP animations
}
```

---

## Trigger words → what to use

| User says | Reach for |
|-----------|-----------|
| scroll animation, parallax | GSAP ScrollTrigger scrub |
| pin section, sticky | ScrollTrigger `pin: true` |
| text reveal, word by word | SplitText + stagger |
| SVG draw, stroke animation | DrawSVG or CSS `stroke-dashoffset` |
| shape morph | MorphSVG |
| path follow | MotionPath |
| layout transition, shared element | Flip |
| smooth scroll | Lenis |
| image distortion, hover shader | Three.js ShaderMaterial |
| particles | Three.js Points + BufferGeometry |
| cursor effect, magnetic | GSAP on mousemove |
| page transition | GSAP timeline + router hook |
| loading screen | GSAP timeline, minimum 1.5s |
| scramble text | vanilla interval loop |
| card entrance, fade up | ScrollTrigger.batch |
