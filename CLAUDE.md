@AGENTS.md

# Brand colors (Maitrii Infotech)

Use ONLY these brand base colors for UI. No other accent colors.

- `maitrii-navy` = `#0B1428`, `maitrii-navy-deep` = `#182543`
- `maitrii-red` = `#E63746`, `maitrii-red-dark` = `#CC1928`
- `--gradient-navy` = `linear-gradient(135deg, #0B1428 0%, #182543 100%)`
- `--gradient-coral` = `linear-gradient(135deg, #E63746 0%, #CC1928 100%)`

Tailwind: `bg-maitrii-navy`, `text-maitrii-red`, ... plus `bg-gradient-navy` / `bg-gradient-coral`.
Defined in `src/app/globals.css` (`@theme`) + `src/app/portfolio.css` (`:root`). Full details in AGENTS.md.

# Free Consult CTA (reusable)

The primary "Free Consult" / contact button is ONE component: `src/components/ConsultButton.tsx` (coral pill + navy fill-rise + label-roll + magnetic pull; styled by `.cta-consult*` in `src/app/portfolio.css`). ALWAYS use `<ConsultButton variant="hero" | "nav" />` for a primary consult/contact CTA — never hand-roll `.hero-cta` / `.nav-cta` or copy its markup. Props: `variant`, `label`, `href`. See AGENTS.md rule 6.
