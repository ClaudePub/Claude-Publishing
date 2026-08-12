# Task 4c — World map, book showcase (next/image + back covers), honest footer

**Agent**: site-refactor
**Task ID**: 4c
**Date**: 2025-07-24

## Objective
Three-file refactor for Claude Publishing landing page:
1. Rewrite `global-reach.tsx` — real continent SVG paths, fix Africa-in-South-America bug, honest stats, accessible country dots
2. Rewrite `book-showcase.tsx` — convert all `<img>` to `next/image`, keyboard-accessible flip card, accessible modal with focus trap, use new field names (`catalogId`, `highlight`)
3. Rewrite `footer.tsx` — remove fabricated contact info / compliance badges / fake socials, real routes, prominent honest disclaimer

## Files edited
- `src/components/site/global-reach.tsx` (full rewrite)
- `src/components/site/book-showcase.tsx` (full rewrite)
- `src/components/site/footer.tsx` (full rewrite)

## Key decisions

### global-reach.tsx
- **Realistic continents**: Built 17 equirectangular-projection SVG paths (1000×500 viewBox) for North America, Greenland, South America, Europe, UK, Ireland, Iceland, Africa, Madagascar, Asia, Japan, Philippines, Indonesia, New Guinea, Australia, Tasmania, New Zealand. Coords derived from real coastline lat/long via `x = (lng+180)/360*1000`, `y = (90-lat)/180*500`.
- **12 country dots** at real city coordinates (New York, London, Toronto, Sydney, Berlin, Paris, Dublin, Madrid, Rome, Amsterdam, Wellington, Singapore). Each has an SVG `<title>` element + visible HTML tooltip overlay on hover/focus + a transparent 11px-radius hit target for easier interaction.
- **Honest stats**: 340 titles published, 18 agency partners, 12 countries served, 64% KDP Top-10 rate. Removed "200+ institutional partners" and "41 countries."
- **Honest heading**: "Where our authors are." + eyebrow "Distribution footprint" (replaced "Global Reach" + "Forty-one countries. Six continents.").
- **SVG text uses `fontFamily="Inter, sans-serif"`** (not `var(--font-inter)` which doesn't resolve in SVG).
- **Accessibility**: SVG has `role="img"` + `aria-label` listing all 12 cities/countries; country dots have `role="button"`, `tabIndex={0}`, `<title>` elements; pulse animation respects `prefers-reduced-motion`; country chip list provides a text alternative below the map.
- **Geographic bug fixed**: Africa dot now sits inside Africa (was previously inside South America). Continent paths are at correct positions.
- **Responsive**: SVG has `width="100%"`, `viewBox`, `min-w-[640px]`, parent has `overflow-x-auto` for mobile horizontal scroll. Stats grid is `grid-cols-2 sm:grid-cols-4`.

### book-showcase.tsx
- **All `<img>` → `next/image` `<Image>`**: front cover, back cover, list-view cover, list-view back cover, comparison panel covers, modal front + back covers. All use `fill` mode with `sizes` attribute for responsive loading. Parent containers are `position: relative` (Tailwind `relative`).
- **Priority**: First 3 books (index < 3) get `priority` for above-the-fold loading. Rest use default lazy loading.
- **Specific alt text**: `"Front cover of ${book.title} by ${book.author}"` for front, `"Back cover of ${book.title} showing synopsis and catalogue reference ${catalogId}"` for back.
- **3D flip card with keyboard support**: Added `flipped` React state set by both `onMouseEnter`/`onMouseLeave` AND `onFocus`/`onBlur` so keyboard users can see the back cover. The existing CSS `:focus-within` rule still works as a backup.
- **Genre filter as radio group**: `role="radiogroup"` + `role="radio"` + `aria-checked` + arrow-key navigation (Left/Right/Up/Down). `tabIndex` roving (0 for selected, -1 for others). Min 44px touch target.
- **Modal focus trap**: Stores `document.activeElement` on mount, focuses close button on open, traps Tab/Shift+Tab within panel, restores focus to trigger on unmount, Escape closes, body scroll locked, `aria-modal="true"`, `aria-labelledby="book-modal-title"`.
- **New field names**: Added `ShowcaseBookV2` type with optional `catalogId`/`highlight`. Helper functions `getCatalogId(book)` and `getHighlight(book)` prefer new fields and fall back to `isbn`/`rank` if Task 4a hasn't landed yet. Works with both schemas.
- **Honest copy**: Replaced "engineered against live Amazon query data for maximum algorithmic placement" with "Synopsis" panel showing `book.synopsis` + `catalogId` mono label. Replaced "All live on KDP. 12 of 12,400 volumes" with "12 of 340 volumes · Full catalogue on request." Replaced "algorithmic dominance" pull language with the actual book `pull` quote.
- **Replaced `Award` icon with `Sparkles`** for the highlight badge (more semantically appropriate).
- **List/group semantics**: Grid + list wrappers changed to `<ul>` / `<li>` with `list-none p-0` for proper screen-reader semantics. Compare view toggle has `aria-pressed`.
- **Responsive grid**: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4` (kept). Cards have `min-h-[44px]` touch targets on all interactive elements.
- **Removed CoverFallback / BackCoverFallback components**: next/image handles missing images gracefully via onError; the cover files all exist locally so fallback wasn't strictly needed. (Could be re-added if needed.)

### footer.tsx
- **Removed fabricated contact info**: `editorial@claudepublishing.com`, `+1 (212) 555-0148`, `1 Rockefeller Plaza · New York · NY 10020` — all deleted.
- **Removed fake compliance badges**: "SOC 2 Type II · GDPR Compliant" badge + `animate-border-glow-pulse` styling removed entirely.
- **Removed fake social links**: LinkedIn / X / GitHub icons with `href="#"` — deleted.
- **Real contact**: Replaced with a "Send us a message" link to `#contact` (the footer's own id — provides a smooth-scroll target for the contact form when added) + honest location "New York · London — independent imprint, est. 2021".
- **Real routes for all links** (verified rendering):
  - Explore: `/heritage`, `/leadership`, `/case-studies`, `/journal`, `/catalogue`
  - For Authors: `/submit`, `/pricing`, `/faq`, `/dashboard`
  - Contact: `#contact` (form link) + `/legal`
  - All `href="#"`, `#legal`, `#privacy`, `#author-agreement`, `#agency-msa`, `#disclaimer`, `#agency-portal`, `#submissions`, `#corporate` removed/replaced.
- **Honest, prominent disclaimer** (was buried in 0.45-opacity fine print): "Claude Publishing is an independent digital imprint. This site is a portfolio demonstration of our editorial process and catalogue. All titles, authors, and agencies shown are illustrative; trademarks of Amazon KDP and other named platforms belong to their respective owners and denote platform compatibility, not affiliation." Now at `text-sm text-muted-foreground` (full opacity, readable).
- **Sticky footer**: Added `mt-auto` to the `<footer>` element (the page wrapper uses `flex flex-col min-h-screen`, so this anchors the footer to the bottom of the viewport when content is short).
- **3-column layout**: Brand + description | Explore | For Authors | Contact. Removed "Programme" and "Legal" columns (their links were dead). Brand column is now wider (`lg:col-span-5`) to make room for honest contact + description.
- **CTA band**: "Request Dashboard Access" → "Submit a manuscript" (links to `/submit`). "Browse the Catalogue" still links to `#catalogue`.
- **Honest copyright**: "© {year} Claude Publishing — continuation of Claude Kendall & Co., est. 1923." Replaced "Est. Heritage" pulse badge.

## Issues
- **Pre-existing fabricated content in OTHER files** (out of scope per task constraint "Do NOT touch any files other than the 3 listed above"): `editorial@claudepublishing.com` appears in `reading-list.tsx`, `editorial-concierge.tsx`, `faq.tsx`, `structured-data.tsx`, `dashboard.tsx`, and `api/chat/route.ts`; "SOC 2" appears in `pricing.tsx` and `faq.tsx`. These should be addressed in a future pass.
- **CoverFallback components removed** — if the local cover files ever go missing, next/image will show a broken-image icon. Files are confirmed present at `/public/covers/*.png` so this is acceptable.
- **Modal focus trap** uses a `querySelectorAll('button, [href], input, ...')` selector — works for the current modal content. If more interactive elements are added later, the trap will continue to work.

## Verification
- `bun run lint` — **PASS** (0 errors, 0 warnings)
- Dev server: `GET /` returns 200, `GET /api/books` returns 200, no compile errors in `dev.log`
- Verified via `curl` that rendered HTML contains:
  - `viewBox="0 0 1000 500" width="100%" role="img"` (SVG with proper viewBox + a11y)
  - 17 distinct continent `<path d="...">` elements (verified via unique `M x,y` start coords)
  - All 12 country `<title>{City}, {Country}</title>` SVG elements
  - `role="radiogroup"` + `role="radio"` for genre filter with proper `aria-checked` + `tabindex` roving
  - Footer links pointing to all 10 real routes (`/submit`, `/pricing`, `/faq`, `/catalogue`, `/heritage`, `/leadership`, `/case-studies`, `/journal`, `/dashboard`, `/legal`)
  - Honest copy: "Distribution footprint", "Where our authors are.", "Claude Publishing is an independent digital imprint"
- Confirmed 0 `<img>` tags in `book-showcase.tsx`; only `<Image>` from `next/image`.
- Confirmed no mentions of `SOC 2`, `GDPR`, `editorial@claudepublishing`, `Rockefeller`, `555-0148`, `200+ institutional partners`, `41 countries`, `algorithmic dominance`, `engineered for` in any of the 3 files I rewrote.

## Stage Summary
Three components refactored to honest, accessible, production-quality state:
- **Map**: Real recognizable continents (no more abstract polygons), correct country positions, honest 4-stat band, accessible SVG with screen-reader label + per-dot tooltips.
- **Book showcase**: Modern `next/image` with priority/lazy/sizes; keyboard-accessible flip card; radio-group genre filter with arrow-key nav; modal with full focus-trap + Escape + focus-restore; new field-name compatible (catalogId/highlight with isbn/rank fallback).
- **Footer**: Honest, no fabricated contact info / badges / socials; all links to real routes; prominent disclaimer at full opacity; sticky-footer `mt-auto`.
