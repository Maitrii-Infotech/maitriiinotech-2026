<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Brand colors (Maitrii Infotech)

Use ONLY these brand base colors for UI accents/backgrounds. Do not introduce other accent colors.

| Token | Hex | Use |
| --- | --- | --- |
| `maitrii-navy` | `#0B1428` | primary dark / navy surfaces |
| `maitrii-navy-deep` | `#182543` | navy gradient end |
| `maitrii-red` | `#E63746` | primary accent / coral red |
| `maitrii-red-dark` | `#CC1928` | coral gradient end |

Gradients (135deg):
- `--gradient-navy`: `linear-gradient(135deg, #0B1428 0%, #182543 100%)`
- `--gradient-coral`: `linear-gradient(135deg, #E63746 0%, #CC1928 100%)`

Defined in `src/app/globals.css` (`@theme`) and `src/app/portfolio.css` (`:root`). Available as:
- Tailwind classes: `bg-maitrii-red`, `text-maitrii-navy`, `border-maitrii-navy-deep`, etc.
- Gradient utility classes: `bg-gradient-navy`, `bg-gradient-coral`
- CSS variables: `var(--maitrii-red)`, `var(--gradient-navy)`, ...

# Strict rules (must follow)

1. **Colors** — Use ONLY the brand tokens above (`maitrii-navy`, `maitrii-navy-deep`, `maitrii-red`, `maitrii-red-dark`) and the two gradients. Do NOT hardcode hex colors or introduce any other accent palette. Neutrals allowed: `bg` / `bg2` / `fg` and plain white/black where needed.
2. **Fonts** — Use ONLY the fonts set up in this project (loaded via `@font-face` in `src/app/fonts.css` and mapped in `@theme`): `rader` (headings — `font-rader`), `formula-narrow` (body — `font-narrow`), `supply-mono` (labels — `font-mono`). Do NOT use `system-ui`, arbitrary web fonts, or import new fonts. When porting external components, drop their fonts and use these.
3. **Porting external code** (e.g. from `temp_*` folders) — Re-theme to the brand colors + project fonts. Keep GSAP hook classes; put animation-critical CSS in `src/app/portfolio.css` (`@layer components`). Never call `ScrollTrigger.getAll().kill()` in cleanup (it kills other sections) — kill only the component's own triggers/timeline.
4. **Next.js** — Read the relevant guide in `node_modules/next/dist/docs/` before writing code (see top of file). App Router, Turbopack, React 19.
5. **Tailwind v4** — Base/element styles in `@layer base`, component classes in `@layer components`, so utilities always win. Keep `temp_*` reference folders excluded from scanning (`@source not` in `globals.css`).
6. **Consult / contact CTA** — The primary "Free Consult" (contact) button is ONE reusable component: `src/components/ConsultButton.tsx` (styled by the `.cta-consult*` block in `src/app/portfolio.css`). It carries the brand device — coral pill, navy fill-rise + label-roll on hover, magnetic pointer pull. **Always render `<ConsultButton />` for a primary consult/contact CTA; never hand-roll another `.hero-cta` / `.nav-cta` or copy the markup.** Use `variant="hero"` (larger) or `variant="nav"` (compact); override `label` / `href` via props if needed. Used in `Navigation.tsx` and `Hero.tsx`.
