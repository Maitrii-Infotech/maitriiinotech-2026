# Anyflow-style Process Section for Services Page

## Goal
Add a "WE BELIEVE IN A PROCESS THAT WORKS"-style section to the Maitrii services page, inspired by [Anyflow Labs](https://labs.anyflow.agency/).

## Key Design Elements from Anyflow
1. **Giant bold condensed heading** — "WE BELIEVE IN A PROCESS THAT WORKS" with "PROCESS" highlighted in lime-green
2. **Intro paragraph + CTA button** positioned right-side of the heading
3. **6 draggable process cards** connected by SVG bezier lines
4. **Card themes**: alternating lime-green bg (dark text) and dark bg (lime/white text)
5. **GSAP Draggable** for card drag interaction
6. **Dynamic SVG leader lines** that update in real-time during drag

## Maitrii Adaptation

### Brand Color Mapping
- Lime-green → `maitrii-red` (#E63746)
- Black → `maitrii-navy` (#0B1428)
- Gradients: `--gradient-navy`, `--gradient-coral`

### Heading
- Text: **"WE BELIEVE IN A PROCESS THAT WORKS"**
- "PROCESS" highlighted in `maitrii-red` (italic)
- Rest in `maitrii-navy`
- Font: `Outfit` / `rader` — giant, bold, uppercase

### Process Steps (6 Cards)

| Step | Title      | Bullet Points                                    | Card Color             |
|------|------------|--------------------------------------------------|------------------------|
| 01   | Discovery  | Creative Brief • Business Analysis • Requirements | Red bg, Navy text      |
| 02   | Strategy   | Solution Architecture • Tech Stack • Timeline     | Navy bg, White text    |
| 03   | Design     | UI/UX Design • Wireframing • Prototyping          | Red bg, Navy text      |
| 04   | Develop    | Full-Stack Dev • API Integration • Testing         | Navy bg, White text    |
| 05   | Launch     | Deployment • Performance Tuning • QA               | Red bg, Navy text      |
| 06   | Support    | Maintenance • Monitoring • Iteration               | Navy bg, Red text      |

### Layout
- Cards arranged in a nodal flow diagram
- SVG bezier connections between cards
- Cards are **draggable** (GSAP Draggable)
- "Re-arrange" button to reset positions

### Animations
- Heading: SplitText word-by-word reveal on scroll
- Cards: Staggered fade-in on scroll entry
- SVG lines: Draw-in animation after cards appear

## Proposed Changes

### [NEW] `src/components/ProcessFlow.tsx`
New "use client" component containing:
- Giant heading with SplitText animation
- Intro paragraph + CTA
- 6 draggable process cards with SVG connections
- GSAP Draggable for drag interactions
- Dynamic SVG line updates

### [MODIFY] `src/app/services/page.tsx`
Import and add `<ProcessFlow />` between `<ServicesStack />` and `<ServicesCTA />`

### [MODIFY] `src/app/portfolio.css`
Add CSS for `.proc-*` classes in `@layer components`

## Verification Plan
- `npx tsc --noEmit` — 0 errors
- Visual check on `http://localhost:3000/services`
- Drag interaction test
