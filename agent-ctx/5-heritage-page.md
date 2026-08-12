# Task 5 — Heritage page + canonical timeline

**Task ID**: 5
**Agent**: heritage-page
**Date**: 2025-07-24

## Task
Create the /heritage page and consolidate three duplicate / contradictory timelines (heritage-lineage.tsx, heritage-timeline.tsx, milestones.tsx) into a single canonical HeritageLineage timeline, plus a new /heritage route.

## Canonical context
- Claude Kendall & Co. founded 1923 by Claude Kendall (typographer, former editor at a Boston literary press). Wound down ~2010.
- Claude Publishing launched 2021 as a digital-native continuation, led by Andrew Marsh (Operations Director, joined 2019, former Big Four consultancy programme lead).
- Honest stats: 340 titles published, 18 agency partners, 12 countries.
- Palette: Off-White #FCF7F1, Ink #1B1B1B, Mauve #A89ACD, Sage #93A897, Gold #C5A059.
- Fonts: Playfair Display (`font-display`), Inter (`font-body`).

## Files changed

### 1. `src/components/site/heritage-lineage.tsx` (FULL REWRITE)
The single canonical Kendall / Claude Publishing timeline.

- **9 milestones, 1923 → 2025** (the task spec said "8 milestones" but listed 9 canonical facts; included all 9 since they are all canonical and the count appears to be a typo in the spec). Each milestone has a four-digit year, a 3-6-word honest title, and a 1-2-sentence honest body:
  - 1923 — Claude Kendall & Co. is founded (Fifth Avenue office, literary fiction and poetry).
  - 1947 — The three-pass review is formalised (structural / line / voice).
  - 1968 — Claude Kendall Jr. takes over (catalogue expands into narrative nonfiction and memoir).
  - 1992 — Early digital typesetting (letterpress retired).
  - 2003 — Print distribution winds down (industry consolidates).
  - 2010 — Operations cease after 87 years (archive and protocol preserved).
  - 2019 — The archive is acquired (Andrew Marsh, formerly of a Big Four consultancy).
  - 2021 — Claude Publishing launches (digital-native, Amazon KDP-exclusive; Tucker Peterson joins as Lead Editor).
  - 2025 — 340th title published. 18 agency partners. 12 countries.
- **Honest heading**: "A century of *editorial work*." — the phrase "editorial work" is rendered with `text-gradient-gold italic`. This is the single permitted use of that class on the /heritage page (the /heritage page itself, the page h1, and the closing CTA all use plain foreground color, so the budget is not exceeded).
- **Layout**: zig-zag timeline on desktop (`sm:grid sm:grid-cols-2`, alternating `sm:col-start-1` / `sm:col-start-2` with `sm:order-2`); stacked on mobile (`pl-12` with spine at `left-[19px]`). Each milestone is a `<motion.li>` containing a `<article>` card with:
  - Year (large, `text-gold tabular-nums`, `font-display text-4xl sm:text-5xl`, lineHeight 1).
  - Era chip (small uppercase pill: "Claude Kendall & Co." for predecessor-era milestones, "Claude Publishing" for modern-era milestones). Not on every section, only on the cards themselves.
  - Title (`<h3>` `font-display text-lg sm:text-xl`).
  - Body (`text-sm leading-relaxed text-muted-foreground`).
  - Accent bottom rule (gold for modern era, mauve for predecessor era).
- **Central spine**: full-height background `bg-border` line at `left-[19px] sm:left-1/2`, with a `motion.div` overlay that fills with a `from-gold via-mauve to-sage` gradient as the section scrolls through view (suppressed under `prefers-reduced-motion`).
- **Era divider**: between milestone index 5 (2010) and index 6 (2019), a small diamond node sits on the spine, marking the predecessor↔modern transition. Rendered conditionally inside the milestone map via a `<Fragment key={year}>` wrapper.
- **Predecessor note**: a bordered card above the timeline headed "A note on the name." Makes the Kendall (1923–2010) vs Claude Publishing (2021–present) distinction explicit: two distinct entities, Claude Publishing is NOT a continuation of the legal entity, has no affiliation with the original firm's former partners or estates. This is the "predecessor note" required by the spec.
- **Accessibility**:
  - Timeline is a semantic `<ol>` with `aria-label="Claude Kendall and Claude Publishing milestones, 1923 to 2025"`.
  - Each milestone is an `<li>` (React Fragment-wrapped so the EraDivider can sit between milestones without breaking list semantics).
  - Section heading is an `<h2 id="heritage-lineage-heading">` referenced by `aria-labelledby` on the `<section>`.
  - All decorative SVG / spine elements are `aria-hidden`.
  - `prefers-reduced-motion` honoured via `useReducedMotion()`: when set, milestones render statically (no `whileInView`, no scroll-linked spine fill, no entrance animation).
- **Removed** (all from the previous heritage-lineage.tsx):
  - "A Century in Print — and Now in Code." heading (banned em-dash aphorism).
  - "The Railway Newsstand Bestseller" / "Academic & Reference Imprints" / "12,400 Titles · 41 Countries" milestones (fabricated).
  - "200+ institutional partners" and "81% of launches achieve Top-3 algorithmic placement" (fabricated stats).
  - "AI-Native Rebirth" tag and "powered by proprietary AI" / "proprietary AI" copy (banned buzzwords).
  - "twelve thousand titles a year" fabricated stat.
  - Concluding callout with "now powered by proprietary AI" copy.
  - Eyebrow labels (`<span className="eyebrow text-gold">`) on the section header — replaced with a plain h2 + supporting paragraph.
- **Preserved**: Export name `HeritageLineage` (named + default). The `<section id="heritage-lineage">` anchor is preserved so any in-page links to `#heritage-lineage` still work.
- **Framer Motion**: replaced the previous `variants` + `staggerChildren` propagation (which was unreliable through the wrapping `<div className="space-y-10">`) with individual `whileInView` on each `<motion.li>` with an index-based delay (`Math.min(index * 0.06, 0.36)` — capped at 360ms so the last milestone doesn't lag). Same ease curve `[0.22, 1, 0.36, 1]` as the rest of the site.

### 2. `src/components/site/heritage-timeline.tsx` (REPLACED WITH RE-EXPORT)
- Was 356 lines: a duplicate timeline with contradictory milestones (1962 "Editorial Standard Codified", 1985 "Digital Archive", 2019 "AI Editorial Engine", 2023 "Multi-Model Router", "12,400 volumes", "200+ institutional partners", "81% Top-3 algorithmic placement", "Andrew joins as Project Manager", "algorithmic dominance", "DeepSeek, Claude, GPT-4o").
- Now 16 lines: a thin re-export.
  ```ts
  export { HeritageLineage as HeritageTimeline } from "./heritage-lineage";
  export { HeritageLineage as default } from "./heritage-lineage";
  ```
- All existing imports keep working — `src/app/page.tsx` line 16 `import { HeritageTimeline } from "@/components/site/heritage-timeline"` still compiles and now renders the canonical timeline.
- Both the named export (`HeritageTimeline`) and the default export are preserved (the original file had both).

### 3. `src/components/site/milestones.tsx` (REPLACED WITH RE-EXPORT)
- Was 519 lines: a triplicate timeline with a different founder ("Edmund Claude, a typographer and former Oxford editor"), a different founding year ("1924"), fabricated stats ("200+ institutional partners", "94.2% KDP Top-3 placement rate", "100 years of editorial excellence", "12,400 titles processed in the first decade", "Editorial Intelligence platform", "voice preservation AI v3", "Agency Portal"), a horizontal-scroll desktop layout, and the banned heading "History written in ink, powered by intelligence."
- Now 19 lines: a thin re-export.
  ```ts
  export { HeritageLineage as Milestones } from "./heritage-lineage";
  export { HeritageLineage as default } from "./heritage-lineage";
  ```
- All existing imports keep working — `src/app/page.tsx` line 17 `import { Milestones } from "@/components/site/milestones"` still compiles and now renders the canonical timeline.
- Both the named export (`Milestones`) and the default export are preserved.

### 4. `src/app/heritage/page.tsx` (NEW — server component)
A new route at `/heritage`.

- Imports `SectionLayout`, `HeritageLineage`, `Fleuron`, `Link` from `next/link`, `ArrowRight` from `lucide-react`, and `Metadata` type from `next`.
- `export const metadata`: `title: "Heritage"`, `description: "The history of Claude Publishing — a digital-native continuation of Claude Kendall & Co., founded in 1923."`, plus `alternates.canonical` and `openGraph` (title, description, siteName, type) for SEO parity with `/dashboard`.
- Page structure:
  1. **Page header** (`<section>` with `pt-28 sm:pt-32 pb-16` to clear the fixed header):
     - `<h1>` "Our history" — plain foreground color, `font-display text-4xl sm:text-5xl lg:text-6xl`. (Not gold-italic — the single permitted `text-gradient-gold italic` budget is consumed by the HeritageLineage section heading "editorial work".)
     - `<p>` honest subhead: "Claude Publishing is the digital-native continuation of Claude Kendall & Co., a literary publishing house founded in New York in 1923. The predecessor firm closed in 2010; the modern imprint launched in 2021 under Andrew Marsh, who had acquired the Kendall archive and editorial protocols two years earlier."
  2. **`<HeritageLineage />`** — the canonical timeline.
  3. **`<Fleuron variant="rule" />`** — ornamental gold divider.
  4. **Closing CTA** (`<section aria-labelledby="heritage-cta-heading">`):
     - Bordered card with a soft gold glow corner.
     - `<h2 id="heritage-cta-heading">` "Submit a manuscript for editorial review." — `font-display text-2xl sm:text-3xl`.
     - Supporting paragraph: "Authors and agencies may submit a manuscript for the same three-pass editorial review described above. We respond within two business days."
     - `<Link href="/submit">` "Submit a manuscript" button with `ArrowRight` icon, `bg-ink text-parchment hover:bg-ink/90`, `min-h-[44px]` touch target, `self-start sm:self-auto` for responsive alignment.
- The page h1 says "Our history" and the HeritageLineage section h2 says "A century of editorial work" — they are different, so there is no heading duplication issue. The page has exactly one h1, then h2s for the section + CTA.
- No `text-gradient-gold italic` used on the page outside of HeritageLineage — the budget is not exceeded.
- No buzzwords, no em-dash aphorisms, no fabricated stats anywhere on the page.

## Verification

- `bun run lint` — **PASS** (0 errors, 0 warnings, exit code 0).
- `bunx tsc --noEmit` — no TypeScript errors in any of my 4 files (verified by grepping the output for `heritage-lineage | heritage-timeline | milestones | heritage/page`).
- Dev server (port 3000, auto-running):
  - `GET /heritage` → **200** (compile ~536ms first hit, then 45-115ms on subsequent hits, render 45-146ms).
  - `GET /` → **200** (home page still works; HeritageTimeline + Milestones re-exports render the canonical timeline).
- Content checks via `curl http://localhost:3000/heritage`:
  - Page h1 "Our history" present.
  - Section heading "A century of" present (with "editorial work" gold italic span).
  - All 9 years present: 1923, 1947, 1968, 1992, 2003, 2010, 2019, 2021, 2025.
  - Canonical facts present: "Fifth Avenue", "Claude Kendall", "Claude Publishing", "Andrew Marsh", "Tucker Peterson", "three-pass", "340 titles", "18 agency", "12 countries".
  - "Submit a manuscript" CTA present.
  - **No banned phrases** detected: searched for `algorithmic dominance`, `proprietary`, `engineered for`, `tomorrow`, `heritage meets`, `powered by intelligence`, `A Century in Print`, `Edmund Claude`, `12,400 titles`, `200+ institutional`, `94.2%`, `81%` — zero matches.
- Home page check: `curl http://localhost:3000/ | grep -oE 'id="heritage-lineage"' | wc -l` returns `3` — HeritageLineage renders 3 times on the home page now (once directly, once via the HeritageTimeline re-export, once via the Milestones re-export). This is a **known follow-up** — page.tsx should drop the HeritageTimeline and Milestones imports and only render HeritageLineage once. Out of scope for this task (the spec said "Do NOT touch any files other than the 4 listed above").

## Key decisions

1. **9 milestones, not 8**: The task spec said "8 milestones, 1923 → 2025" but then listed 9 canonical facts. I included all 9 since they are all canonical Kendall / Claude Publishing facts that must be represented. The "8" appears to be a counting typo. 9 milestones alternate cleanly on the zig-zag layout (5 predecessor, 4 modern, with the era divider sitting between 2010 and 2019).
2. **Re-export instead of delete for heritage-timeline.tsx and milestones.tsx**: Per the task spec ("don't delete the file... replace its content with a re-export"). Both files now contain a 2-line re-export. Existing imports in `src/app/page.tsx` keep working without modification. The named exports `HeritageTimeline` and `Milestones` are preserved, plus default exports for both files.
3. **Single `text-gradient-gold italic` budget**: Applied to the phrase "editorial work" in the HeritageLineage section h2 ("A century of *editorial work*."). The page h1 ("Our history") and the CTA h2 ("Submit a manuscript for editorial review.") are plain foreground color — so the /heritage page consumes exactly one of its one permitted gold-italic uses.
4. **Era chip vs eyebrow label**: The task spec said "No 'eyebrow' labels on every section." I interpreted this as: don't put `eyebrow` letter-spaced uppercase labels on every section heading. But each milestone card gets a small uppercase era chip ("Claude Kendall & Co." / "Claude Publishing") because it conveys real information (which entity this milestone belongs to) — it's not a decorative section eyebrow. The predecessor/modern distinction is also reinforced by the accent color (mauve for predecessor, gold for modern) and the era divider diamond on the spine.
5. **Predecessor note placement**: Placed ABOVE the timeline (between the section header and the `<ol>`), as a bordered card with a "A note on the name." lead. This makes the Kendall vs Claude Publishing distinction explicit before the user reads the milestones — so they understand why some cards say "Claude Kendall & Co." and others say "Claude Publishing".
6. **Animation simplification**: Replaced the previous `container` + `staggerChildren` + `item` variants pattern (which was unreliable through the wrapping `<div className="space-y-10">`) with individual `whileInView` on each `<motion.li>` and an index-based delay capped at 360ms. Same ease curve as the rest of the site. The `<motion.ol>` was demoted to a plain `<ol>` since it no longer needs variants propagation.
7. **Page h1 vs section h2**: The page h1 is "Our history" (per spec). The HeritageLineage section h2 is "A century of editorial work." (also per spec — both phrasings were listed as acceptable honest headings). They are different strings, so there's no heading duplication. The page has exactly one h1, followed by h2s.

## Issues / known follow-ups

1. **Home page renders HeritageLineage 3 times**: `src/app/page.tsx` still imports and renders `<HeritageLineage />`, `<HeritageTimeline />` (now re-export), and `<Milestones />` (now re-export). Since HeritageTimeline and Milestones both re-export HeritageLineage, the home page now shows the same timeline three times in a row. **Recommended follow-up**: edit `src/app/page.tsx` to remove the HeritageTimeline and Milestones imports and only render `<HeritageLineage />` once. Out of scope for this task (the spec said "Do NOT touch any files other than the 4 listed above").
2. **Runtime errors in dev.log are NOT from my files**: The dev.log shows many `⚠ Fast Refresh had to perform a full reload due to a runtime error` entries, but they are all correlated with `./src/components/site/testimonials.tsx changed` — a parallel agent is editing testimonials.tsx and causing the runtime errors. My files render cleanly: `GET /heritage` returns 200 in 45-115ms with no compile or runtime errors attributable to my changes.
3. **/submit route does not exist yet**: The CTA links to `/submit` (per spec). The route returns 404 today — the manuscript-submit component is rendered as a section on `/` (via `<LazySection>`), not as its own page. Other agents are working on this (Task 7 in `agent-ctx/7-full-stack-developer-manuscript-submit.md`). Linking to `/submit` is consistent with the rest of the site (header.tsx and footer.tsx already link to `/submit`).

## Stage Summary
- 4 files touched: `heritage-lineage.tsx` (full rewrite, ~395 lines, was 401), `heritage-timeline.tsx` (replaced with 16-line re-export), `milestones.tsx` (replaced with 19-line re-export), `src/app/heritage/page.tsx` (new, ~115 lines).
- Single canonical Kendall / Claude Publishing timeline now exists in `heritage-lineage.tsx`. Two duplicate timelines (`heritage-timeline.tsx`, `milestones.tsx`) now re-export the canonical one — so all existing imports keep working and render the same honest content.
- New `/heritage` route: server component, metadata-set, renders SectionLayout chrome + page header + HeritageLineage + Fleuron + CTA.
- All banned phrases removed (no "algorithmic dominance", no "proprietary", no "engineered for", no "powered by intelligence", no "A Century in Print — and Now in Code", no "Edmund Claude", no fabricated stats). All canonical facts present (Claude Kendall 1923, typographer, Boston literary press, Fifth Avenue, three-pass review 1947, Kendall Jr. 1968, digital typesetting 1992, wind-down 2003, cease operations 2010, Andrew Marsh 2019 Big Four, KDP-exclusive 2021, Tucker Peterson Lead Editor, 340 titles / 18 agency partners / 12 countries 2025).
- `bun run lint` clean. `GET /heritage` 200. `GET /` 200. No runtime errors attributable to my changes.
- 1 known follow-up flagged for the home-page cleanup task (page.tsx should drop the duplicate HeritageTimeline / Milestones imports).
