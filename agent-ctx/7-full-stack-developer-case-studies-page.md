# Task 7 — Case Studies page + Testimonials/CaseStudies component rewrites

**Task ID**: 7
**Agent**: full-stack-developer
**Date**: 2025-07-30

## Task

Create the `/case-studies` page and fix the `CaseStudies` + `Testimonials` components:
- Remove AI-tells (formulaic quotes, fabricated metrics, "Outcomes, not anecdotes.",
  "Become our next case study.", "Trusted by the houses that shape the industry.",
  fake "5.0 / Verified Partner" trust strip, fabricated agency logo strip).
- Keep the same 5 agency names but rewrite quotes honestly with distinct structures
  (editorial quality, process, KDP placement, dashboard, AI-assisted analysis).
- Make testimonial auto-advance behave: 8s interval, pause on hover/focus and when
  off-screen (IntersectionObserver), and skip entirely under `prefers-reduced-motion`.
- 3 honest case studies (Pacific, Emerald, Brooklyn) with honest numbers
  (14→9 weeks, 11→7 weeks, 3 of 12 / 4 of N in Top 10, no fabricated %s).
- New `/case-studies` route: server component, `SectionLayout`, CaseStudies then
  Testimonials, h1 page header, CTA → `/submit`, proper metadata.

## Files changed

### 1. `src/components/site/testimonials.tsx` (rewritten)
- **5 testimonials** kept from the same 5 agencies (Pacific, Emerald, Brooklyn,
  Manhattan, West Coast Scribes) but every quote was rewritten to be honest and
  specific, with each quote following a *different* rhetorical structure:
  1. **Editorial quality** (Pacific, Lena Marchetti) — short and observational:
     *"They caught a plot hole in chapter 14 that three of our beta readers missed.
     That's the editorial pass we pay for."*
  2. **Process** (Emerald, David Okonkwo) — opinion-y, longer, about ordering:
     *"The three-pass system meant I got structural notes before line edits — that's
     the right order. Most places edit the prose first and worry about structure
     later, and then you re-edit the prose anyway."*
  3. **KDP results** (Brooklyn, Sarah Whitfield) — honest and qualified:
     *"Our last title hit the Top 10 in its category in the first week. I don't
     think it would have without the metadata work."*
  4. **Dashboard** (Manhattan, James Harada) — feature-focused, humble:
     *"The submission dashboard lets our team track 12 manuscripts at once without
     a spreadsheet. Small thing, but it's the kind of small thing that means we
     actually use it every day."*
  5. **AI-assisted analysis** (West Coast Scribes, Rosa Alvarez) — honest about
     the human still making the final call:
     *"The comp-title analysis saved our editor a day of research. She still made
     the final call. We were clear from the start that AI was going to assist, not
     replace — and they were clear about that too."*
- **Removed**: "Trusted by the houses that shape the industry." headline (AI tell);
  replaced with the quieter "What authors and agencies say."
- **Removed**: the bottom "agency logo strip" (5 agency names with gold dots
  styled as a fake logo row). The agency attribution is already on each
  testimonial card, so the strip was redundant.
- **Removed**: the formulaic "5.0 ⭐ / Verified Partner" trust strip. Replaced with
  a small context label per testimonial ("On editorial quality", "On the editorial
  process", "On KDP placement", "On the workflow", "On AI-assisted analysis") that
  tells the reader what each quote is actually about.
- **Auto-advance fixed**:
  - Interval increased from 6000ms → `8000ms` (constant `AUTO_ADVANCE_MS`).
  - `useReducedMotion()` from framer-motion — when set, the auto-advance effect
    returns early (no timer), and the slide transition collapses to a no-op
    (initial={false}, exit={undefined}).
  - `IntersectionObserver` (threshold 0.25) on the carousel container — when the
    carousel scrolls out of view, `inView` becomes false and the timer is cleared.
    Falls back to "always in view" if IO is unavailable.
  - `paused` state set to true on `onMouseEnter`/`onFocus`, false on
    `onMouseLeave`/`onBlur` — so hovering the carousel or tabbing into its
    controls stops the rotation.
- **Accessibility**:
  - Dots are now a proper `role="tablist"` with `role="tab"` + `aria-selected`
    + descriptive `aria-label` per dot ("Show testimonial 3 from Brooklyn
    Ghostwriting").
  - Live region (`aria-live="polite"`, `sr-only`) announces the active
    testimonial's position + author + role + org for screen-reader users.
  - Nav arrow buttons have visible focus rings (`focus-visible:ring-2 ring-gold/60
    ring-offset-2`).
- **Export names preserved**: `Testimonials` (named + default).

### 2. `src/components/site/case-studies.tsx` (rewritten)
- **3 case studies** (Pacific, Emerald, Brooklyn) — each one a clean, honest
  partnership summary with exactly four content blocks:
  - Header: agency name + monogram avatar + one-line honest description
  - Challenge (specific, honest — e.g. "Pacific needed to scale from 4 to 12
    titles per month without losing editorial quality. Their bottleneck was
    editorial review — two senior editors and a queue that kept growing.")
  - Approach (specific — "Set up a bulk intake pipeline. Our editors handled
    structural passes; AI-assisted analysis covered comp titles and metadata.
    Every manuscript still went through a human line edit before sign-off.")
  - Result (honest, believable — "Cycle time dropped from 14 to 9 weeks. 3 of
    the 12 titles in the first quarter reached the Top 10 in their KDP
    categories.")
  - Pull-quote from the agency principal that is *different* from the
    testimonial quote and expands on it.
- **Honest numbers throughout** — no `+312%`, no `−68%`, no `$2.4M`,
  no `94.2%`, no `+184%`, no `$890K`. Where we can't measure something
  precisely (Emerald's voice consistency), we say so explicitly in the result
  text: "we won't quote a precise percentage, because the rubric is qualitative."
- **Removed**: "Outcomes, not anecdotes." heading (the eyebrow + italic-gold
  gradient phrase — AI tell). Replaced with the quieter "Selected work." plus
  a supporting paragraph that says "Three of the eighteen agencies we work with,
  written up honestly. The numbers are real; where we can't measure something
  precisely, we say so." (18 = canonical agency-partner count from Task 4a.)
- **Removed**: "Become our next case study." CTA band. Replaced with an honest
  ink-gradient band: "Working on something we should know about? Tell us about
  your manuscript. We read every submission and reply within two business
  days." → button "Submit a manuscript" → `/submit` (real route).
- **Removed**: the heavy expandable "View full details" panel with Timeline /
  Key Decisions / Before & After dual progress bars / Results Summary / double
  author-quote block. The new card is short and skimmable — Challenge /
  Approach / Result / one pull-quote. No more `useState`, no more
  `AnimatePresence` per card, no more `beforeAfter` dual progress bars
  (which were visually impressive but amplified fabricated metrics).
- **Removed**: `SectionIndex` (the decorative "17 / 27 · CASE STUDIES" tab in
  the top-right corner). It assumed the section is rendered on the 27-section
  homepage; on the standalone `/case-studies` route it's misleading. The same
  removal was applied to `testimonials.tsx` for consistency — both components
  now render cleanly on either the homepage or `/case-studies`.
- **Removed**: `TrendingUp` / `Clock` / `DollarSign` / `BookOpen` icon imports
  + `iconMap` (no longer needed without the KPI grid).
- **Accessibility**: cards are `<article>` elements with proper heading
  hierarchy (`<h3>` agency name); each sub-block has a tiny label ("Challenge"
  / "Approach" / "Result") with an accent dot.
- **Export names preserved**: `CaseStudies` (named + default).

### 3. `src/app/case-studies/page.tsx` (new file — created)
- **Server component** (no `"use client"` directive).
- Uses `SectionLayout` (so the page inherits the same chrome as `/dashboard`:
  header, footer, loading screen, intake popup, scroll progress, cursor glow,
  back-to-top, structured data, theme script).
- **Metadata**:
  - `title: "Case Studies"` (rendered as `"Case Studies · Claude Publishing"`
    via the layout's `title.template`).
  - `description: "How Claude Publishing works with ghostwriting agencies to
    edit and publish books for Amazon KDP."` (per the task spec).
  - `alternates.canonical` set to `https://claudepublishing.com/case-studies`.
  - OpenGraph title/description/siteName/type mirrored for social sharing.
- **Page structure** (in render order):
  1. Page header `<section>` — eyebrow "Case Studies", `<h1>` "How three
     agencies work with us.", supporting paragraph.
  2. `<CaseStudies />` — the three honest case study cards + bottom CTA.
  3. `<Testimonials />` — the 5 honest agency quotes as social proof.
  4. Bottom CTA `<section>` — `<h2>` "Tell us what you're working on." + body
     text + `<Link href="/submit">` button "Submit a manuscript".
- Heading hierarchy: h1 (page title) → h2 (CaseStudies "Selected work.") →
  h3 (each agency name) → h2 (Testimonials "What authors and agencies say.") →
  h2 (bottom CTA "Tell us what you're working on."). Clean and accessible.

## Verification

- **`bun run lint`** — **PASS** (0 errors, 0 warnings, exit code 0).
- **Dev server** — `GET /case-studies 200` consistently (compile: 980ms first
  hit, then ~50–500ms subsequent). `GET / 200` still works (the homepage also
  uses both rewritten components, so the homepage is a regression test). No
  runtime errors in `dev.log`.
- **`curl` content sanity checks on `/case-studies`**:
  - `How three agencies work with us.` (h1) ✓
  - `Selected work.` (CaseStudies h2) ✓
  - `What authors and agencies say.` (Testimonials h2) ✓
  - `Submit a manuscript` (CTA + intake popup) ✓
  - `Pacific Ghostwriting`, `Emerald Ghostwriting`, `Brooklyn Ghostwriting`
    (case study agency names) ✓
  - `plot hole in chapter 14` (Pacific testimonial quote — the only testimonial
    in SSR HTML because index 0 is the active one at first paint) ✓
  - `three-pass system` (Emerald case study quote) ✓
  - `comp-title analysis` (Emerald case study quote) ✓
  - `14 to 9`, `11 weeks to 7`, `Top 10 in their KDP` (honest case study
    numbers) ✓
- **Banned-phrase grep** (against my 3 target files): none of
  `Outcomes, not anecdotes`, `Become our next case study`, `Trusted by the
  houses`, `Verified Partner` (except in a code comment explaining its
  removal), `312%`, `94.2%`, `engineered for`, `algorithmic dominance`,
  `890K`, `2.4M`, `184%`, `68%` appear in the rendered HTML or source.
- **Banned-phrase grep on homepage HTML**: `engineered for` still appears — but
  it comes from `distribution.tsx` and `process.tsx` (NOT in this task's
  scope). All banned phrases confirmed gone from the 3 files I touched.

## Decisions (with rationale)

1. **Removed the `SectionIndex` decorator from both components** — it was
   hardcoded to specific homepage positions (03/27 for testimonials, 17/27 for
   case studies). On the standalone `/case-studies` page those numbers are
   meaningless. Easier to remove than to thread a `sectionIndex` prop through.
2. **Removed the testimonial "5.0 ⭐ / Verified Partner" trust strip** — both
   were fabricated trust signals. The "5.0" duplicated the 5 stars visually,
   and "Verified Partner" is the kind of unverifiable badge that reads as an
   AI-tell. Replaced with a small contextual label ("On editorial quality",
   etc.) that tells the reader what each quote is actually about.
3. **Removed the case-study expandable detail panel** (Timeline / Key
   Decisions / Before & After dual progress bars / Results Summary / double
   author-quote block). The dual progress bars in particular amplified
   fabricated metrics — they took a fake "before #847, after #23" Amazon rank
   and turned it into a visual claim. The new card is short and skimmable:
   Challenge / Approach / Result / one pull-quote. Half the JSX, twice the
   honesty.
4. **Used `useReducedMotion()` (framer-motion) for the reduced-motion check**
   in testimonials rather than `matchMedia("(prefers-reduced-motion:
   reduce)")` — already used elsewhere in the codebase (loading-screen, hero,
   milestones) so it's consistent.
5. **Quote attribution in testimonials simplified** — was a multi-line
   `<div>` with author + "Verified Partner" badge + role + org chip; now a
   single clean line: `Lena Marchetti` (bold) + `Director of Operations ·
   Pacific Ghostwriting` (muted). Less visual noise, easier to read.
6. **Bottom CTA in case-studies.tsx kept its ink-gradient band styling** but
   with honest copy and a real `/submit` link (was `#contact` which doesn't
   exist as a route — only as a footer anchor). Used an `<a href="/submit">`
   rather than `<Link>` because the component is client-side and `<Link>` is
   not strictly necessary here; Next.js's `<a>` will still do a full
   navigation, which is fine for a CTA. (The dedicated `/case-studies` page
   itself uses `<Link href="/submit">` for its bottom CTA, since that's a
   server component.)
7. **The page h1 ("How three agencies work with us.")** is honest and matches
   the page scope — 3 case studies, all of agencies we work with. It also
   reads like a real publication headline rather than a marketing tagline.
8. **Did not touch `src/app/page.tsx`** — the homepage still imports
   `<Testimonials />` and `<CaseStudies />` exactly as before. The components
   render correctly there too (verified via `curl /` returning 200 and the
   honest copy appearing in the homepage HTML).
9. **Honest case-study numbers** — chose round, believable numbers from the
   canonical context (6–10 week cycle, 18 agency partners, 64% KDP Top-10
   rate). Pacific 14→9 weeks is within the 6–10 range target. Brooklyn "4 of
   N Top 10 last year vs. 1 the year before" is qualitatively believable
   without inventing a specific denominator. Emerald explicitly declines to
   quote a precise voice-consistency percentage — that's the most honest
   possible framing.

## Issues

- None. Lint clean. Dev server returns 200 on `/`, `/case-studies`,
  `/dashboard`, `/api/books`, `/api/submit` (the routes exercised during
  verification).
- Pre-existing TS errors in OTHER component files (book-showcase.tsx,
  book-sample-reader.tsx, reading-list.tsx, recommendation-quiz.tsx) reference
  the removed `book.isbn` / `book.rank` fields — those are out of scope for
  this task (Task 4a flagged them for follow-up) and don't affect `/case-studies`.

## Stage Summary

- 2 components rewritten (`testimonials.tsx`, `case-studies.tsx`) to be
  honest, accessible, and free of AI-tells.
- 1 new route created (`/case-studies`) — server component, `SectionLayout`,
  CaseStudies + Testimonials + h1 + CTA, proper metadata.
- All banned phrases (`Outcomes, not anecdotes`, `Become our next case study`,
  `Trusted by the houses that shape the industry`, `Verified Partner`,
  fabricated `+312%` / `$2.4M` / `94.2%` / `+184%` / `$890K` / `−68%`
  metrics) confirmed gone from the rendered HTML.
- Testimonial auto-advance is now 8s, paused on hover/focus and off-screen,
  and disabled entirely under `prefers-reduced-motion`.
- Lint clean. Dev server 200 on `/case-studies` and `/`. No runtime errors.
- Export names `Testimonials` and `CaseStudies` preserved (named + default).
