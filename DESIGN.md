# Blueprint Project — design foundation

The visual system for Blueprint Project. Values come from `src/app/design-tokens.css`.
Components must use these tokens; they must not write raw hex, spacing or easing.

Live reference: `/design` (not indexed). Every token and primitive is rendered there at
desktop and mobile widths.

## 1. Reference direction

| Source | What we took |
| --- | --- |
| billow.so | Warm paper canvas, near-black ink, hairline structure, quiet white surfaces |
| generalintelligencecompany.com | Serif display, sans body, mono metadata, oversized headlines |
| ecolevision.com | Section rhythm, floating pill navigation, scroll reveals |

Cobalt `#2563EB` is ours: it is a mark (action, active state, data bar, rule), never a
page surface.

## 2. Colour and surfaces

| Token | Value | Role |
| --- | --- | --- |
| `--color-paper` | `#F7F5F0` | canvas for every page |
| `--color-card` | `#FFFFFF` | raised surface: cards, fields, nav |
| `--color-surface-sunk` | `#FBFAF6` | table headers, insets, quiet fills |
| `--color-ink` | `#0F172A` | all display and body type |
| `--color-ink-60` | `#5B6474` | secondary text, mono labels |
| `--color-line` | `rgba(15,23,42,.08)` | every hairline |
| `--color-line-strong` | `rgba(15,23,42,.20)` | hover borders |
| `--color-brand` | `#2563EB` | the one accent |
| `--color-brand-strong` | `#1D4ED8` | pressed / hover action |
| `--color-brand-soft` | `rgba(37,99,235,.09)` | tint fills |
| `--color-success` | `#0F9D6E` | verified, positive |
| `--color-warning` | `#D97706` | deadline soon |
| `--color-danger` | `#E5484D` | closed, error |
| `--color-nav-glass` | `rgba(255,255,255,.8)` | nav pill fill |

Semantic aliases (`--background`, `--foreground`, `--card`, `--border`, `--primary`,
`--muted`, `--muted-foreground`, `--accent`) map onto these values, so inner pages keep
working unchanged.

## 3. Typography

| Role | Face | Token | Spec |
| --- | --- | --- | --- |
| Display | Instrument Serif 400 | `--text-display` | `clamp(3.05rem, 9vw, 7.25rem)`, 0.93 leading, -0.028em |
| Section title | Instrument Serif 400 | `--text-title` | `clamp(2.05rem, 4.4vw, 3.35rem)`, 1.03 leading |
| Subtitle | Instrument Serif 400 | `--text-subtitle` | `clamp(1.375rem, 2.2vw, 1.75rem)` |
| Lead | Inter 400 | `--text-lead` | 17–19px, 1.6 |
| Body | Inter 400 | `--text-body` | 16px, 1.65 |
| Small | Inter 400–500 | `--text-small` | 14px, 1.55 |
| Meta | Geist Mono 400 | `--text-meta` | 11px, uppercase, 0.18em |

Weights: `--weight-regular` 400, `--weight-medium` 500, `--weight-semibold` 600,
`--weight-bold` 700. Instrument Serif ships 400 only — display type never bolds.

Classes: `type-display`, `type-title`, `type-lead`, `type-meta`, `font-display`,
`font-sans`, `font-mono`. Utilities `text-display`, `text-title`, `text-lead`,
`text-body`, `text-small`, `text-meta` come from the same tokens.

## 4. Spacing and layout

Nine steps: `--space-2xs` 4px → `--space-4xl` 96px. No other spacing values in
components; Tailwind's own scale stays for inner pages.

| Token | Value | Role |
| --- | --- | --- |
| `--section-y` | `clamp(3.5rem, 6vw, 5.5rem)` | space above and below a section |
| `--section-y-tight` | `clamp(2.5rem, 4.5vw, 4rem)` | hero and short sections |
| `--page-max` | `74rem` | the page column |
| `--page-max-wide` | `88rem` | full-bleed rows, maps |
| `--page-gutter` | 20 / 32 / 40px | 640px and 1024px steps |
| `--nav-height` | `52px` | pill height |
| `--nav-top` | `20px` | pill inset from the viewport |

`Section` and `SectionHead` apply these; do not restate them per page.

## 5. Radii, shadows, motion

| Token | Value | Use |
| --- | --- | --- |
| `--radius-xs` / `-sm` / `-md` | 3 / 4 / 6px | controls / small marks / containers |
| pills | `rounded-full` | badges, nav, chips only |
| `--shadow-card` | `0 1px 2px rgba(15,23,42,.04)` | resting card |
| `--shadow-card-hover` | `0 16px 30px -26px rgba(15,23,42,.5)` | hover only |
| `--shadow-panel` | `0 24px 60px -32px rgba(15,23,42,.35)` | product panels |
| `--shadow-nav` | `0 10px 30px -18px rgba(15,23,42,.35)` | floating nav |
| `--shadow-focus` | `0 0 0 4px rgba(37,99,235,.1)` | field focus ring |

Motion: `--duration-fast` 140ms, `--duration-base` 200ms, `--duration-slow` 420ms,
`--duration-reveal` 700ms. Curves: `--ease-standard`, `--ease-soft`, `--ease-swift`,
`--ease-spring`. JS values live in `src/lib/design.ts` (`motion`, `radius`, `layout`) for
GSAP and Motion. All motion is off under `prefers-reduced-motion`.

## 6. Primitives

| Component | File | Notes |
| --- | --- | --- |
| `Button` | `src/components/ui/button.tsx` | `primary`, `secondary`, `ghost`, `ink`; `sm`, `md`, `lg`; renders a link when `href` is set |
| `Card` | `src/components/ui/card.tsx` | white / sunk / ink, three paddings, optional hover lift |
| `Badge` | `src/components/ui/badge.tsx` | neutral, brand, positive, ink, outline; optional mono |
| `Kicker` | `src/components/ui/kicker.tsx` | mono label with optional index |
| `Section`, `SectionHead` | `src/components/ui/section.tsx` | page rhythm and section headers |
| `SearchField` | `src/components/ui/search-field.tsx` | GET form, posts `q` to `/opportunities`, works without JS |
| `NavShell`, `NavBrand`, `NavLinks`, `NavLink`, `NavActions` | `src/components/ui/nav.tsx` | floating glass pill, fixed or static |
| `Eyebrow` | `src/components/eyebrow.tsx` | older label used by inner pages; keep until those pages move |

Rules:

- Primary button: one per view. Everything else is secondary, ghost or ink.
- Cards: one hairline, no resting shadow. Hover lifts 2px and darkens the border.
- Icons: 1.5px SVG strokes, never emoji or filled icon boxes.
- Focus: always visible — 2px cobalt ring with a 2px offset.

## 7. Responsive behaviour

- Mobile first. Every section stacks; gutters go 20px → 32px → 40px.
- Nav: full width minus the inset on mobile, centred at 56rem on desktop.
- Grids: 1 column below 640px, 2 at 640px, 3–4 at 1024px.
- Type scales with `clamp()`; no fixed desktop sizes.
- Hover-only actions must stay reachable on touch (`@media (hover: none)` fallbacks).

## 8. Status

This phase built the foundation only: tokens, primitives and the `/design` reference
page. The homepage and directory were not restyled here. Remaining migration: inner pages
still use the older `Eyebrow`, `Button` (`src/components/button.tsx`) and `eco-layout.css`
classes; they should move to these primitives one page at a time.
