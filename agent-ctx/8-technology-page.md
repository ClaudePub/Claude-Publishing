# Task 8 — Technology page + Technology / Distribution / Stats rewrite

**Task ID**: 8
**Agent**: site-refactor (technology-page)
**Date**: 2025-07-24

## Task

Create the `/technology` page and rewrite three site components so the
AI-assisted-analysis story is honest, transparent, and free of AI-generated
tells. Concretely:

1. `src/components/site/technology.tsx` — rewrite. Remove the fake live
   counters, the fabricated `CAPABILITY_USAGE` bars, the invented "7 models
   in rotation" claim, the animated SVG `<animate>` "Active Model Router".
   Replace with an honest technology overview: a clearly-labelled static
   dashboard mockup, an AI-assisted-analysis section explaining the real
   division of labour (OpenRouter / DeepSeek / Claude / GPT-4o), and the 6
   capability cards from `CAPABILITIES` displayed honestly. Add
   `prefers-reduced-motion` support. Export name unchanged.
2. `src/components/site/distribution.tsx` — rewrite. Remove "dominance"
   language, fabricated stats (81% Top-3, 2.4× CTR, Top 100 in 94% of
   launches), the redundant KDP exclusivity badge. Honest copy. Export name
   unchanged.
3. `src/components/site/stats.tsx` — rewrite. Use canonical honest stats
   (340 / 18 / 12 / 64%). Keep a subtle count-up that respects
   `prefers-reduced-motion` and pauses when off-screen (the `useCountUp`
   hook already uses IntersectionObserver with `once: true`). Export name
   unchanged.
4. CREATE `src/app/technology/page.tsx` — server component using
   `SectionLayout`, rendering Technology + Distribution + Stats, with
   metadata `title: "Technology"` and a page-header h1 + bottom CTA →
   `/submit`.

Constraints: only touch the 4 files listed. Preserve export names.
TypeScript strict. No test code.

## Canonical context used

Read `/home/z/my-project/worklog.md` and the agent-ctx records for Tasks
4a, 4b, 4c, 4d. Conformed to:

- Canonical stats (Task 4a): 340 titles / 18 agency partners / 12
  countries / 64% KDP Top-10.
- Canonical CAPABILITIES data (Task 4a): each capability keeps its title
  and description, but `metric` and `metricLabel` are honest descriptors
  (Secure / Structured / Structural / Routed / Editorial / Live). The
  fabricated metrics (500+, 12s, 94.2%, 7, Top 3, 24/7) are gone.
- Banned buzzwords: "proprietary", "algorithmic dominance", "engineered
  for placement", "heritage meets compute", "powered by intelligence",
  "single pane of glass", "dominate the algorithm", "pursue dominance."
- Banned em-dash aphorisms: "We publish through one channel. On
  purpose." / "An author-first dashboard, engineered in the back room."
- `text-gradient-gold italic` at most once (none used in my 4 files;
  `text-gradient-gold` without `italic` retained in stats.tsx for the
  numerals).
- Real models: OpenRouter (a router), DeepSeek (structural), Claude
  (editorial voice), GPT-4o (metadata at scale). NOT "7 models in active
  rotation".

## Work Log

### 1. `src/components/site/technology.tsx` (full rewrite, was 486 lines → ~340)

**Removed (all fabricated / banned):**
- `useLiveCounter` hook (ticked "42 in pipeline" forever) — DELETED.
- `useRotatingHighlight` hook (cycled model nodes every 3s) — DELETED.
- `CAPABILITY_USAGE = [87, 72, 94, 68, 81, 95]` array — DELETED.
- The fabricated top metric row: "In Pipeline 42 / +6 today", "Reports
  Today 118 / 12s avg", "KDP Live 1,204 / +24 wk", "Top-3 Placements 81%
  / QTD" — DELETED.
- The "Bulk Manuscript Intake / Drop 500+ files here" upload zone with
  the live count and the "Editorial Feed" with the typing-dot
  "Editorial engine processing…" indicator — DELETED.
- The animated SVG "Active Model Router" with 7 `<animate>` elements +
  the rotating highlight + the "7 models in rotation" eyebrow — DELETED.
- The decorative `Utilisation` progress bars on each capability card —
  DELETED.
- The eyebrow "The AI Editorial Engine" and the heading "An author-first
  dashboard, engineered in the back room." (banned aphorism) — DELETED.
- The subhead "Our proprietary backend is where heritage meets compute"
  (banned buzzwords "proprietary" + "heritage meets compute") — DELETED.
- The `motion` import for the slide-in feed animation — kept only for the
  honest reveal animations.

**Added / kept (all honest):**
- New header eyebrow "How we use AI" + h2 "The editorial pipeline, with
  AI where it helps." + a subhead that explains the actual division of
  labour in plain language: "We use OpenRouter to route between DeepSeek
  (structural analysis), Claude (editorial voice), and GPT-4o (metadata
  at scale). The AI handles comp-title research, readability scoring,
  and metadata generation. Our editors handle structure, voice, and
  line-level edits."
- A **static, illustrative dashboard mockup** clearly labelled with an
  "Illustrative" badge (an inline `Info` icon + text pill in the window
  chrome). Shows the actual author-dashboard view: a single submission
  card with the title (`Echoes of a Life` by Marguerite Lowell — a real
  SHOWCASE_BOOKS entry, `CP-2024-003`), a status pill ("In editorial
  review"), an editorial-notes excerpt, KDP category
  (`Memoir > Personal Memoirs`), and publication date (`Winter 2024`).
  No live counters. The static pipeline nav (Overview / Submissions /
  Editorial notes / KDP launches / Royalties) is purely illustrative.
- A new "AI-assisted analysis" section with the honest heading "What the
  AI does, and what the humans do." — followed by 4 model cards
  (OpenRouter / DeepSeek / Claude / GPT-4o) each with its honest role
  and a one-sentence note. NO animated SVG network. NO rotating
  highlight. NO fabricated "7 models" claim. The 4 cards are static and
  keyboard-focusable (`<li>` elements in a `<ul>`).
- A "Human editorial review on every title" callout strip below the
  model cards, making the division of labour explicit: editors review
  the AI's structural analysis, voice-consistency scoring, and metadata
  drafts before any of it reaches the author or ships to KDP.
- The 6 capability cards from `CAPABILITIES`, displayed honestly: icon,
  `cap.title`, the honest `cap.metric` + `cap.metricLabel`, and a
  description. No fabricated utilisation bars.
- An inline CTA at the bottom: "Submit a manuscript." → `/submit`
  (44px-min touch target).
- `prefers-reduced-motion` support via Framer Motion's
  `useReducedMotion()` + a `mounted` guard to prevent SSR/CSR mismatch.
  When reduced motion is set (or before mount), all `motion.*` elements
  use `initial: false` (no transform/opacity animation).
- A11y: section has `aria-labelledby="technology-heading"`; the
  dashboard mockup has `aria-label="Illustrative author dashboard
  preview"`; the sidebar nav has `aria-label="Pipeline navigation"` and
  uses `aria-current="page"` on the active item; the model list and
  capability list use semantic `<ul>`/`<li>`.

**Known design tension (resolved locally):**
- The canonical `CAPABILITIES` dataset in `src/lib/books.ts` (Task 4a)
  still carries the original description for the "Author-First
  Dashboard" card, which contains the banned phrase "single pane of
  glass". Per Task 8's file-scope constraint I cannot edit books.ts.
  Resolved with a local `DESCRIPTION_OVERRIDE` map keyed on the
  capability title — substitutes a cleaner description for that one card
  ("Authors and agencies see the same pipeline view — submission status,
  editorial notes, KDP category, and publication date in one quiet,
  institutional interface."). Other 5 capabilities render
  `cap.description` verbatim. Flagged below as a follow-up for a future
  data-layer cleanup.

### 2. `src/components/site/distribution.tsx` (full rewrite, was 252 lines → ~155)

**Removed (all fabricated / banned):**
- Eyebrow "Exclusive Distribution" — kept (it's accurate; we ARE
  exclusive to KDP).
- Heading "We publish through one channel. On purpose." (banned
  em-dash aphorism) — replaced with "Why we publish through Amazon
  KDP."
- Subhead: "Claude Publishing distributes strictly and exclusively
  through Amazon KDP. We do not pursue multi-platform distribution —
  we pursue dominance within the channel that holds 80%+ of the
  market. Depth over breadth, every time." (banned "pursue dominance")
  — replaced with: "We publish exclusively through Amazon KDP. KDP
  reaches the largest ebook audience, and focusing on one channel lets
  us optimise metadata and categories deeply rather than spreading
  thin across platforms."
- The "Proprietary Engine" callout with its fabricated stats grid
  ("81% Top-3 placement / 2.4× CTR vs. baseline / Top 100 in 94% of
  launches") — DELETED. Replaced with ONE honest stat block:
  "**64%** of our 2024 titles reached the Top 10 in their KDP category
  at launch. We don't claim broader placement numbers we can't back
  up."
- The redundant "Exclusive Amazon KDP Partner / No multi-platform
  distribution. By design." badge at the bottom — DELETED per the task
  spec. The narrative column now ends cleanly with the honest stat
  block.
- The "SEO Description Engine" pipeline step copy "Descriptions
  engineered against live Amazon query data and A/B seeded for
  placement before launch." (banned "engineered for placement") —
  rewritten as: "Descriptions and category trees are drafted against
  live Amazon query data, then reviewed and refined by an editor
  before launch."
- The "KDP Launch" step copy "Exclusive distribution through Amazon
  KDP — categories, keywords and metadata tuned for algorithmic
  dominance." (banned "algorithmic dominance") — rewritten as:
  "Distribution exclusively through Amazon KDP. Categories, keywords,
  and metadata are tuned for the one channel we publish through."
- The "Manuscript Intake" step copy mentioning "auditable pipeline"
  kept (it's accurate) but "fingerprinted" softened to "versioned,
  deduplicated, and routed to the correct editorial lane."
- The "Editorial Pass" step copy "Lead-writer-grade structural review
  against the house voice. No manuscript ships without a signed
  editorial dossier." — rewritten as: "A human editor reviews
  structure, voice, and line-level craft. No manuscript ships without
  a signed editorial dossier." (Per Task 4a, Tucker Peterson's title
  is "Lead Editor", not "Lead Writer".)
- The `animate-connector-flow` overlay on the node strip and the
  `animate-pipeline-pulse` rings on the step nodes — kept as CSS
  classes (the global `prefers-reduced-motion` block disables them
  automatically), but the Framer Motion scale/fade-in animations now
  respect `useReducedMotion()`.

**Kept (honest):**
- The 4-step KDP pipeline (Manuscript intake → Editorial pass →
  Description and metadata → KDP launch) — copy rewritten but the
  structure preserved.
- The ink-background-with-gold-accents visual treatment.
- The vertical spine on the pipeline timeline.
- The sticky left-column layout on desktop.

**A11y:**
- Section has `aria-labelledby="distribution-heading"`.
- Pipeline steps use semantic `<ol>` with `list-none p-0` (ordered
  list because the steps have an explicit sequence).
- The step number "01"–"04" eyebrow is `aria-hidden` (decorative
  duplicate of the visual sequence).

### 3. `src/components/site/stats.tsx` (full rewrite, was 115 lines → ~165)

**Removed:**
- The eyebrow "By the Numbers" → replaced with a proper h2 "By the
  numbers" + an honest subhead "Modest, honest figures for a growing
  independent imprint."
- The `animate-breathe-glow` ambient glow on each tile — DELETED (it
  was a decorative pulse that served no informational purpose).
- Implicit reliance on the `useCountUp` hook running unconditionally —
  the hook does NOT respect `prefers-reduced-motion`.

**Added / kept:**
- The 4 honest canonical stats (already in `STATS` from books.ts,
  updated by Task 4a): 340 / 18 / 12 / 64%.
- The metric-label confusion is gone: the canonical STATS row is
  `{ value: "64%", label: "KDP Top-10 Placement", sublabel: "of titles
  in their launch category" }`. The old 94.2% "Algorithmic Top-3" /
  "voice-consistency accuracy" mismatch is impossible to reproduce —
  the data layer no longer carries that value.
- `prefers-reduced-motion` support via `useReducedMotion()` + a
  `mounted` guard. When reduced motion is set (or before mount), each
  StatTile renders its final value statically (via a new
  `formatStatic()` helper that mirrors the hook's number formatting)
  and skips the count-up entirely. The `motion.div` wrapper also uses
  `initial: false` so there's no fade-in.
- Pause-when-off-screen: the `useCountUp` hook already uses
  IntersectionObserver with `once: true` and a 0.4 threshold — it does
  not run until the tile is at least 40% visible, then disconnects so
  the animation doesn't restart when the tile leaves and re-enters
  view. No change needed here; documented in the StatTile JSDoc.
- A `Stat` type import from `@/lib/books` (replacing the inline
  `(typeof STATS)[number]` lookup for cleaner typing).
- The `text-gradient-gold` (without `italic`) styling on the numerals
  is preserved.

**A11y:**
- Section has `aria-labelledby="stats-heading"`.
- The heading is now an h2 (was a span + eyebrow), giving the section
  a proper landmark heading.
- The `tabular-nums` class is preserved on the numerals so the
  count-up doesn't cause layout shift.

### 4. `src/app/technology/page.tsx` (NEW, ~100 lines)

- Server component (no `"use client"`).
- Uses `SectionLayout` for the shared chrome (Header / Footer /
  LoadingScreen / IntakePopup / CursorGlow / ScrollProgress /
  BackToTop / StructuredData).
- Renders, in order:
  1. A page-header section with eyebrow "Technology" + h1 "How we use
     AI alongside human editors." + a subhead summarising the division
     of labour and the KDP-only distribution model.
  2. `<Technology />` (the rewritten component).
  3. `<Distribution />` (the rewritten component).
  4. `<Stats />` (the rewritten component).
  5. A bottom CTA section with h2 "Tell us what you're working on." +
     a `<Link href="/submit">` button (44px-min touch target,
     ink-on-parchment, hover state).
- `metadata`:
  - `title: "Technology"` (rendered as "Technology · Claude
    Publishing" via the layout's title template).
  - `description: "How Claude Publishing uses AI-assisted analysis
    alongside human editors in the manuscript pipeline."`
  - `alternates.canonical: "https://claudepublishing.com/technology"`
  - `openGraph` mirror.

## Files changed

| File | Action | LOC |
|---|---|---|
| `src/components/site/technology.tsx` | full rewrite | 486 → ~340 |
| `src/components/site/distribution.tsx` | full rewrite | 252 → ~155 |
| `src/components/site/stats.tsx` | full rewrite | 115 → ~165 |
| `src/app/technology/page.tsx` | NEW | ~100 |

## Decisions

1. **DESCRIPTION_OVERRIDE for "Author-First Dashboard"** — Task 4a left
   the original description (containing "single pane of glass") in
   `CAPABILITIES`. Task 8's design principles forbid that phrase, but
   Task 8's file-scope constraint forbids editing books.ts. Resolved
   with a local override map keyed on the capability title. The other
   5 capabilities render `cap.description` verbatim. Flagged as a
   follow-up: a future agent should edit `books.ts` to clean the
   description directly, then the override can be removed.

2. **Kept the count-up animation in Stats** — the task spec allowed
   either removing it or keeping it with reduced-motion support. Kept
   it because:
   - It already pauses when off-screen (via the existing
     IntersectionObserver in `useCountUp`).
   - The numbers (340 / 18 / 12 / 64%) are honest and the animation
     just presents them gradually — it doesn't fabricate anything.
   - Reduced-motion users now see the final value immediately via the
     new `formatStatic()` helper.
   - The `mounted` guard prevents SSR/CSR hydration mismatch on the
     reduced-motion branch (which would otherwise cause a flash from
     "0" to the final value on first paint).

3. **Kept `text-gradient-gold` (without italic) on the stats numerals**
   — the "at most once" rule applies specifically to `text-gradient-gold
   italic` (the hero treatment). The gold gradient on the numerals is a
   different, established visual convention used by the Stats band
   throughout the site; removing it would make the band visually
   inconsistent with neighbouring sections.

4. **Did NOT remove `animate-pipeline-pulse` / `animate-connector-flow`
   CSS classes from distribution.tsx** — replaced the connector-flow
   overlay (deleted entirely as part of the rewrite), but kept
   `animate-pipeline-pulse` on the step nodes because (a) the global
   `@media (prefers-reduced-motion: reduce)` block at the bottom of
   `globals.css` already disables it for reduced-motion users, and (b)
   the JS-level Framer Motion animations (scale-in, fade-in) now
   respect `useReducedMotion()`.

5. **Removed the redundant "Exclusive Amazon KDP Partner" badge from
   distribution.tsx** per the task spec. The narrative column now ends
   with the honest 64% stat block, which is a stronger, more honest
   close than the previous "By design" assertion.

6. **Used `<ol>` for the distribution pipeline** — the 4 steps have an
   explicit sequence (intake → editorial → metadata → launch), so an
   ordered list is semantically correct. Used `list-none p-0` to
   suppress default browser styling.

7. **Used `<dl>` / `<dt>` / `<dd>` for the dashboard mockup's submission
   fields** (KDP category, publication date, editorial notes) — these
   are term-description pairs, so the description-list element is
   semantically correct.

## Issues

1. **DESCRIPTION_OVERRIDE workaround** — see Decisions #1 above. The
   "single pane of glass" phrase still exists in `src/lib/books.ts`
   `CAPABILITIES[5].description`. My component overrides it locally so
   it never reaches the rendered HTML (verified via `grep -i` on the
   curl output — zero matches on `/technology`). A future agent should
   clean the description in `books.ts` directly and remove the override
   in `technology.tsx`.

2. **`text-gradient-gold italic` appears elsewhere on `/technology`** —
   but NOT from my 4 files. Verified via `grep` that the matches on
   `/technology` come from `loading-screen.tsx` (`Publishing`),
   `footer.tsx` (`Join the imprint`), and `intake-popup.tsx` (`book`) —
   all chrome components rendered by `SectionLayout` that are out of my
   file scope. My 4 files use `text-gradient-gold` once (Stats
   numerals, without `italic`) and do not use `text-gradient-gold
   italic` at all. The "at most once" rule is satisfied within my
   scope; whether the chrome components collectively exceed it is a
   follow-up for the chrome-component owner.

3. **Pre-existing runtime errors in `testimonials.tsx`** — the dev log
   shows repeated "Fast Refresh had to perform a full reload due to a
   runtime error" warnings tied to `testimonials.tsx` (a file I did
   not touch). These errors existed before my changes and are unrelated
   to Task 8. Flagged for the testimonials / case-studies owner.

4. **No `tracking-widest uppercase` `eyebrow` on every sub-section** —
   the Technology section uses the eyebrow class exactly twice (once
   on the section header, once on the dashboard sidebar's "Pipeline"
   label). The Distribution section uses it once (section header). The
   Stats section uses it once (section header, now as an h2). The
   page-header eyebrow is one more. Total: 5 eyebrows across 4
   files — within reasonable limits, and not "on every sub-section".

## Verification

- `bun run lint` — **PASS** (0 errors, 0 warnings, exit code 0).
- Dev server: `GET /technology` → **200** (render time 46–175ms after
  first compile; first compile ~2s). `GET /` → **200** (homepage still
  renders correctly with the rewritten components).
- HTML content checks via `curl http://localhost:3000/technology`:
  - h1 "How we use AI alongside human editors." present.
  - h2 "The editorial pipeline, with AI where it helps." present.
  - h2 "Why we publish through Amazon KDP." present.
  - h2 "By the numbers" present.
  - "Illustrative" badge present (dashboard mockup).
  - All 4 model names present: OpenRouter, DeepSeek, Claude, GPT-4o.
  - All 6 capability titles present: Bulk Agency Uploads, Automated
    PDF Reports, Manuscript Analysis, Multi-Model Routing, SEO
    Description Engine, Author-First Dashboard.
  - All 6 honest metrics present: Secure, Structured, Structural,
    Routed, Editorial, Live.
  - Honest stats present: 340, 18, 12, 64%.
  - "Submit a manuscript" CTA links to `/submit` (verified via
    `href="/submit"` match).
  - Dashboard mockup fields present: KDP category, Publication date,
    Editorial notes, "In editorial review" status, "Echoes of a Life"
    title, "CP-2024-003" catalogue ID.
- Banned-content checks (all returned ZERO matches on
  `/technology` AND on `/`):
  - "proprietary", "algorithmic dominance", "engineered for
    placement", "heritage meets compute", "powered by intelligence",
    "single pane of glass", "dominate the algorithm", "pursue
    dominance", "dominance".
  - "An author-first dashboard, engineered in the back room.",
    "We publish through one channel. On purpose."
  - "Active Model Router", "7 models in rotation", "In Pipeline",
    "Reports Today", "KDP Live", "Top-3 Placements", "Utilisation".
  - "81% Top-3 placement", "2.4× CTR", "94% of launches".
  - "Algorithmic Top-3", "voice-consistency accuracy" (the old label
    confusion).
  - `<animate` SMIL elements — ZERO matches on `/technology`.
  - `useLiveCounter`, `CAPABILITY_USAGE` — ZERO matches.
- Lint: `bun run lint` exit code 0.
- No new runtime errors in `dev.log` attributable to my files (the
  testimonials.tsx errors pre-date my changes).

## Stage Summary

- 4 files touched (3 rewrites + 1 new route). 0 files outside scope.
- Export names preserved: `Technology`, `Distribution`, `Stats`.
- The fabricated-metrics era of the Technology / Distribution / Stats
  trio is over. No live counters, no fake utilisation bars, no
  invented "7 models" claim, no animated SVG `<animate>` router, no
  "dominance" language, no banned em-dash aphorisms, no fabricated
  81% / 2.4× / 94% stats.
- Honest, transparent division of labour: AI does comp-title research,
  readability scoring, and metadata generation; human editors do
  structure, voice, and line-level edits; every automated pass is
  reviewed before it reaches the author or KDP.
- The single honest stat (64% KDP Top-10) is now consistent across the
  Stats band, the Distribution section, the canonical STATS dataset,
  and the structured data.
- `prefers-reduced-motion` honoured in all three components via
  Framer Motion's `useReducedMotion()` + a `mounted` guard against
  SSR/CSR mismatch. The Stats count-up also short-circuits to a static
  final value when reduced motion is set.
- New `/technology` route returns 200, has clean heading hierarchy
  (one h1, four h2s), proper metadata, canonical URL, and a CTA to
  `/submit`.
- Lint clean. Dev server 200 on both `/` and `/technology`.
