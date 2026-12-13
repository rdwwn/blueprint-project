# Handoff — Blueprint Project homepage rebuild

> Short brief. The **full record** — every ask, decision, rationale, file change, verification
> result and open item — is in `SESSION-LOG.md` next to this file.

Working directory: `01-projects/blueprint-project/Mark 20` (all work is **uncommitted**).
Dev server: `node node_modules/next/dist/bin/next dev -p 3212` → http://localhost:3212
Typecheck: `node node_modules/typescript/bin/tsc --noEmit` (only way; last run exit 0)

## The brief
Rebuild the marketing homepage of a high-school opportunity database as a billow.so-style
page: blue/white, continuous and seamless (no hard section edges), reference points
maple.inc, weav.com, contractbook.com, abode.space. Keep the hero headline
"Stop scrolling. / Start applying."

## Stack facts that bite
- Next 16.3.0 (Turbopack), React 19.2.8, Tailwind v4, motion/react, lucide-react.
- `bg-sky*` utilities emit **no rule** in this Tailwind build. Use `.pill-sky`,
  `.plate-sky`, `.wash-sky` from `globals.css`.
- `color-mix()` / `var()` inside `@apply` compile broken — write literal hex/rgba.
- Importing a plain (non-component) value from a `"use client"` module into a server
  component yields a client reference and a 500. Share data via `src/lib/*`
  (see `src/lib/featured-names.ts`, `src/lib/coverage.ts`).
- Never touch `Mark 21` — its `node_modules` is a junction.

## Done (verified: tsc 0, routes 200, checked in served HTML)
- Hero: `overflow-x-clip` + `.hero-bloom` with vertical mask fade, so the wash dissolves
  instead of being cut. Preview caption deleted; "Open the full app" moved into the panel
  title bar. Segmented stat row: 3,521 listings / 50 states / 1,871 online & national,
  plus "Last checked November 2026" on its own line.
- Display type: Instrument Serif via `next/font` as `--font-display`, applied only to the
  wordmark and `.home-hero h1`. Geist keeps everything else.
- Logo: one flat azure SVG tile (`#0080fc`) in `logo.tsx`; `logo-mark.tsx` re-exports it.
  Used in nav and footer (they previously showed two different marks).
- Steps: ghost numerals, taller mocks, legible type.
- Featured: carousel + `03 / 06` counter replaced by a 6-card grid, monogram + field tint,
  no stock photos. `FEATURED_NAMES` lives in `src/lib/featured-names.ts`.
- Opportunity detail banner: `opportunity-banner.tsx` is a generated program plate
  (per-field colour, blueprint grid, logo tile, chips) with margin and rounded corners, so
  it no longer butts into the white nav. No image requests.
- `Seam()` renders `.scallop-seam` (weav-style scalloped band, feathered ends).
- `/opportunities` has the cloud wash behind `SearchView`.

## Not done (open items)
1. **Quiz glyphs** — user wants per-field duotone icons (maple-style) instead of the flat
   lucide icons in `find-your-path.tsx`. Needs the render path changed away from
   `LucideIcon`.
2. **Mapbox on the homepage** — user asked "why did we remove the mapbox, add it back".
   Currently the homepage coverage section is a server-rendered choropleth from
   `@svg-maps/usa` (`homepage-map.tsx`), and Mapbox lives on `/opportunities`. Open
   decision: Mapbox only, or Mapbox plus choropleth. `NEXT_PUBLIC_MAPBOX_TOKEN` is set and
   CSP already allows Mapbox.
3. **Mascot** — open decision (none / block motif / full character). User leaned yes after
   seeing the quiz icons.
4. **Search area** — only the page wash is done. `search-view.tsx` filter bar still needs
   the chip/plate treatment.
5. **Nav** — still Search · About · Dashboard · Blog · Resources. Recommendation was to
   demote Blog + Resources to the footer (keep the pages, they are real content).
6. **CTA duplication** — audience tab CTA is now "Search programs"; the promise section's
   "Start searching" is unchanged.
7. **Footer quiz link** points at `/opportunities` instead of opening the quiz.
8. **Audience tab colours** — segmented control on a `#eaf4ff` track with a white active
   pill; user has not seen it yet.
9. Opportunity page still loads 4 Unsplash images from other components (similar
   carousel etc.) — the banner itself is photo-free.

## Style rules established in conversation
- No stock photos as placeholders: generate plates/tints from data instead.
- Hairline rules and mask fades over colored bars for section seams.
- One azure accent; no shadows on the logo; no ring/glow on tiles.
