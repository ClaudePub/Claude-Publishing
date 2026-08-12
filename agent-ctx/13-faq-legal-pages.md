# Task ID 13 — /faq page, /legal page, FAQ component rewrite

**Agent**: site-refactor (faq-and-legal-pages)
**Task ID**: 13
**Date**: 2025-07-30

## Task

Create the `/faq` and `/legal` pages and rewrite the FAQ component so the
content is honest, accessible, and free of fabricated compliance claims.

**Canonical context** (from prior tasks, esp. Task 4a):
- Claude Publishing is an independent digital imprint, continuation of
  Claude Kendall & Co. (est. 1923). Launched 2021.
- Andrew Marsh = Operations Director. Tucker Peterson = Lead Editor.
- Honest stats: 340 titles, 18 partners, 12 countries, 64% KDP Top-10,
  6–10 week cycle.
- Palette: Off-White #FCF7F1, Ink #1B1B1B, Mauve #A89ACD, Sage #93A897,
  Gold #C5A059.
- AI models in use: DeepSeek (structural), Claude (editorial voice),
  GPT-4o (metadata), routed via OpenRouter. AI output is always
  human-reviewed.

**Files in scope (3):**
1. `src/components/site/faq.tsx` — rewrite (preserve `FAQ` export)
2. `src/app/faq/page.tsx` — NEW server component
3. `src/app/legal/page.tsx` — NEW server component

## Design decisions

1. **8 canonical Q&As used verbatim from the brief.** Editorial
   (process duration, AI replacing editors), Distribution (why KDP,
   keeping rights), Partnership (agency tier, cancel anytime),
   Technology (data protection, AI models). All honest, specific,
   buzzword-free.
2. **Removed "SOC 2 Type II audited annually"** and **"GDPR compliant"**
   from the data-protection answer. Replaced with: "Manuscripts are
   stored securely and accessible only to assigned editors. We don't
   share manuscripts with third parties. You can request deletion of
   your data at any time." Honest, no fabricated compliance claims.
3. **Removed the banned heading "The questions every author asks."**
   Replaced with the honest "Frequently asked questions" (FAQ component
   h2). No `text-gradient-gold italic` on the heading — the single
   permitted use of that style is consumed elsewhere on the site
   (heritage page, founder quote). FAQ component uses zero.
4. **Kept search + category filter** — they're good UX. Made them
   accessible:
   - Search wrapped in `role="search"`, with a `<label htmlFor>` sr-only
     and an `aria-label` on the input.
   - Category filter chips wrapped in `role="group"` with
     `aria-label="Filter questions by category"`. Each chip exposes
     `aria-pressed={active}` so screen-reader users know which filter
     is on.
   - All chips and the search input have `min-h-[36px]` / `min-h-[44px]`
     touch targets.
5. **Accordion accessibility hardened:**
   - Each `<h3>` wraps a real `<button>` with `aria-expanded` and
     `aria-controls`.
   - Each panel has `role="region"` and `aria-labelledby` pointing
     back to the button. IDs are generated deterministically
     (`faq-button-${i}` / `faq-panel-${i}`) so they're stable across
     re-renders.
   - The button is `<h3>` (not `<h2>`) so the document outline on
     `/faq` is: page h1 → FAQ section h2 → 8 × h3 questions → CTA h2.
6. **Empty state** when search returns no results: a `<p role="status"
   aria-live="polite">` card so screen readers announce the change.
7. **`prefers-reduced-motion` honoured** via `useReducedMotion()` from
   framer-motion. When set: per-item entrance fades are skipped
   (`initial={false}`), and the AnimatePresence height/opacity
   transition collapses (`initial={false}` / `animate={undefined}` /
   `exit={undefined}`). The component still toggles open/closed, just
   without animation.
8. **Page h1 vs FAQ section h2:** Initially both were "Frequently
   asked questions" (duplicate). Changed page h1 to "FAQ" (per brief
   `Page header (h1: "FAQ")`) and kept the FAQ component h2 as
   "Frequently asked questions". Clean outline, no duplicate.
9. **No eyebrow on every section.** The FAQ component has one eyebrow
   ("FAQ") on its section h2; the page has one ("Help") on the page
   h1; the CTA has none. Legal page has one ("Legal") on the page h1
   and an sr-only "Legal details" h2 to label the content list.
10. **Legal page structure:** `<dl>` was tempting (term-description
    pairs), but `<dt>` doesn't appear in the document outline, so
    screen-reader users navigating by headings couldn't jump to
    "Privacy" or "Trademarks". Used `<article aria-labelledby>` with
    `<h2>` per section instead — proper outline, still clean editorial
    typography (left gold rule + heading + body paragraph).
11. **No fabricated compliance claims on /legal.** The privacy section
    says: "Manuscript submissions and contact form data are stored
    securely and used only for editorial communication. We do not sell
    or share your data. Request deletion at any time." No SOC 2, no
    GDPR, no "certified", no "audited".
12. **Trademarks section** explicitly disclaims affiliation with
    Amazon KDP, OpenRouter, DeepSeek, Claude, and GPT-4o — honest
    about the third-party services we route between.
13. **Books section** is honest that the catalogue is illustrative
    ("fictional works created for demonstration"). The structured
    data ships real Book schemas with `sku: catalogId` for the same
    titles; the legal page makes clear that author names, titles, and
    reviews are illustrative for this portfolio site.
14. **Both pages use `SectionLayout`** for shared chrome (header,
    footer, loading screen, intake popup, scroll progress, cursor
    glow, structured data, back-to-top).
15. **Both pages set proper metadata:** `title`, `description`,
    `alternates.canonical`, and `openGraph` mirror — matching the
    pattern used by `/technology`, `/leadership`, `/heritage`,
    `/case-studies`.

## Files changed (3)

### 1. `src/components/site/faq.tsx` — full rewrite (329 → ~360 lines)

- **8 canonical Q&As** from the brief, verbatim, across 4 categories
  (Editorial / Distribution / Partnership / Technology).
- **Honest heading** "Frequently asked questions" (was "The questions
  every author asks." with `text-gradient-mauve italic` — banned).
- **No fabricated claims.** Removed: "SOC 2 Type II audited annually",
  "GDPR compliant", "End-to-end encryption in transit and at rest",
  "Imprint tier offers on-prem vaults", "voice model private to your
  account", "20 manuscripts per quarter", "5 business days", "2-4 weeks
  for Imprint onboarding", "seven models in active production", "we
  rotate seven models", "engineer one metadata set to perfection",
  "pursue depth over breadth on the dominant channel", "80%+ of the
  digital book market", "lead-writer-grade".
- **Search + category filter kept.** Both made accessible:
  - `role="search"` wrapper, `<label htmlFor="faq-search">` sr-only,
    `aria-label` on input.
  - `role="group"` with `aria-label` on filter container, `aria-pressed`
    on each chip.
- **Accordion hardened:**
  - Each `<h3>` wraps a real `<button type="button">`.
  - `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`.
  - Stable IDs `faq-button-${i}` / `faq-panel-${i}`.
- **Empty state** with `role="status"` + `aria-live="polite"`.
- **`prefers-reduced-motion`** via `useReducedMotion()`: entrance fades
  skipped, AnimatePresence height/opacity transition collapses.
- **Touch targets**: all interactive elements ≥ 36px (chips) or ≥ 44px
  (search, email link, accordion buttons).
- **Export names preserved**: `FAQ` (named + default).
- **Section id `faq` preserved** so the in-page anchor still works
  on the homepage.

### 2. `src/app/faq/page.tsx` — NEW (server component, ~100 lines)

- Server component (no `"use client"`).
- Uses `SectionLayout` for shared chrome.
- Renders: page-header `<section>` (eyebrow "Help" + h1 "FAQ" +
  honest subhead) → `<FAQ />` → `<Fleuron variant="rule" />` →
  bottom CTA `<section>` (h2 "Ready to send us your manuscript?" +
  body + `<Link href="/submit">` button).
- `metadata`: `title: "FAQ"`, `description: "Frequently asked
  questions about Claude Publishing's editorial process, distribution,
  pricing, and technology."` (per brief, verbatim), plus
  `alternates.canonical: "https://claudepublishing.com/faq"` and
  mirrored OpenGraph.
- Heading outline: h1 "FAQ" → h2 "Frequently asked questions" (FAQ
  section) → 8 × h3 (questions) → h2 "Ready to send us your
  manuscript?" (CTA). Clean, no duplicates.

### 3. `src/app/legal/page.tsx` — NEW (server component, ~145 lines)

- Server component (no `"use client"`).
- Uses `SectionLayout` for shared chrome.
- Renders: page-header `<section>` (eyebrow "Legal" + h1 "Legal
  information" + honest subhead) → content `<section>` with 5
  `<article aria-labelledby>` blocks (About this site / Trademarks /
  Books / Privacy / Contact), each with an `<h2>` and a body
  paragraph → `<Fleuron variant="rule" />` → footer nav row (Back to
  home link + Submit a manuscript button).
- `metadata`: `title: "Legal"`, `description: "Legal information and
  disclaimers for Claude Publishing."` (per brief, verbatim), plus
  `alternates.canonical: "https://claudepublishing.com/legal"` and
  mirrored OpenGraph.
- Content (verbatim from brief):
  - **About this site:** "Claude Publishing is an independent digital
    imprint. This website is a portfolio demonstration of our
    editorial process and catalogue."
  - **Trademarks:** "Amazon KDP, OpenRouter, DeepSeek, Claude, and
    GPT-4o are trademarks of their respective owners. Claude
    Publishing is not affiliated with or endorsed by these companies."
  - **Books:** "The books in our catalogue are fictional works created
    for demonstration. Author names, titles, and reviews are
    illustrative."
  - **Privacy:** "Manuscript submissions and contact form data are
    stored securely and used only for editorial communication. We do
    not sell or share your data. Request deletion at any time."
  - **Contact:** "Questions: editorial@claudepublishing.com"
- Heading outline: h1 "Legal information" → sr-only h2 "Legal
  details" (labels the content list for screen readers) → 5 × h2
  (section titles) → no further heading for the CTA (the back-link
  and Submit button are nav, not a new section).

## Verification

- **`bun run lint`** — **PASS** (0 errors, 0 warnings, exit code 0).
  Transient errors appeared in `src/components/site/manuscript-submit.tsx`
  during the run (BarChart3 / Layers / BookOpen undefined) but those
  were caused by a parallel agent's edits in flight, not by my files.
  `bunx eslint src/components/site/faq.tsx src/app/faq/page.tsx
  src/app/legal/page.tsx` is clean (exit 0).
- **`bunx tsc --noEmit`** — no TypeScript errors in my 3 files.
  Pre-existing TS errors in other files (book-showcase.tsx, intake-popup.tsx,
  author-spotlight.tsx, manuscript-submit.tsx) are out of scope and
  were flagged by Tasks 4a / 7 / 8.
- **Dev server**: `GET /faq 200` (compile ~700ms first hit, then
  40–100ms). `GET /legal 200` (compile ~700ms first hit, then
  40–130ms). `GET / 200` (homepage still works — FAQ component is
  also rendered there).
- **Content checks via curl on /faq**:
  - Page h1 "FAQ" present.
  - FAQ section h2 "Frequently asked questions" present.
  - CTA h2 "Ready to send us your manuscript?" present.
  - All 8 questions present in SSR HTML as button labels.
  - Honest answer for the first (open-by-default) item: "Six to ten
    weeks for a typical 60,000–100,000 word manuscript, depending on
    the scope of edits needed."
  - Contact email `editorial@claudepublishing.com` present.
  - Metadata: title "FAQ · Claude Publishing", description matches
    brief, canonical `https://claudepublishing.com/faq`.
- **Content checks via curl on /legal**:
  - Page h1 "Legal information" present.
  - All 5 section h2s present: "About this site", "Trademarks",
    "Books", "Privacy", "Contact".
  - All 5 honest body paragraphs present.
  - Back-to-home link + Submit-a-manuscript button present.
  - Metadata: title "Legal · Claude Publishing", description matches
    brief, canonical `https://claudepublishing.com/legal`.
- **Banned-phrase checks** on /faq and /legal HTML — zero matches for:
  - "SOC 2", "GDPR compliant", "proprietary", "algorithmic"
  - "questions every author asks"
  - "80%+ market share", "seven models", "20 manuscripts per quarter",
    "5 business days", "Lead-writer", "on-prem vaults"
- **Accessibility checks** on /faq:
  - 9 `aria-expanded` (one per accordion button, plus header state).
  - 9 `aria-controls` (each button controls its panel).
  - 2 `role="region"` (the open panel + label region).
  - 1 `role="search"` (search wrapper).
  - 1 `role="group"` (filter chip container).
  - 5 `aria-pressed` (one per filter chip — "All" + 4 categories).
  - 19 `aria-label` (search input, filter group, contact CTA,
    decorative icons, etc.).
- **Homepage regression**: `/` returns 200 with the rewritten FAQ
  component rendered (honest "Frequently asked questions" heading,
  "Six to ten weeks" answer visible, no "SOC 2" / "questions every
  author asks" anywhere).

## Known follow-up (out of scope)

The brief says: *"Ensure the Q&As match the FAQPage schema in
structured-data.tsx (Task 4a already updated it)."*

The actual `src/components/site/structured-data.tsx` file (written by
Task 4a) has a `FAQ_ITEMS` array with **different questions and
different answers** than Task 13's canonical 8:

| Brief (Task 13) | structured-data.tsx (Task 4a) |
|---|---|
| "How long does the editorial process take?" | "How many editorial passes does each manuscript receive?" |
| "Will AI replace the editor's role?" | "Will AI replace the editor's role in your process?" |
| "Why only Amazon KDP?" | "Why exclusive Amazon KDP distribution? Why not multi-platform?" |
| "Do I keep my rights?" | "Do you ever publish outside Amazon KDP?" |
| "How does the agency tier work?" | "What's the minimum volume to qualify for the Agency tier?" |
| "Can I cancel anytime?" | "How quickly can we onboard?" |
| "What AI models do you use?" | "Which AI models do you actually use, and why?" |
| "How is my manuscript data protected?" | "How is my manuscript data protected?" |

Both sets are honest — Task 4a did remove "SOC 2", "GDPR compliant",
"seven models", "80%+ market share" from the schema — but the
**questions themselves** differ from the canonical 8 in Task 13's
brief.

I cannot edit `structured-data.tsx` (out of scope per the 3-file
constraint). The rendered FAQ component (visible to users) uses the
canonical 8 Q&As from Task 13's brief. The JSON-LD `<script>` block
shipped by `structured-data.tsx` (visible to crawlers) uses Task 4a's
older 8 Q&As. They will need to be synced in a future pass.

Recommended fix: update `FAQ_ITEMS` in `src/components/site/
structured-data.tsx` to mirror the 8 canonical Q&As from
`src/components/site/faq.tsx` exactly. The current rendered HTML on
`/faq` shows BOTH sets side-by-side (visible component + JSON-LD),
which is inconsistent for SEO.

## Issues

- None blocking. Lint clean. Dev server 200 on `/`, `/faq`, `/legal`.
  No runtime errors attributable to my changes.
- The structured-data.tsx mismatch is a follow-up item, not an issue
  caused by this task.

## Stage Summary

- 3 files touched: 1 component rewrite (`faq.tsx`), 2 new routes
  (`/faq`, `/legal`). All within scope. No other files modified.
- Export name `FAQ` preserved (named + default). Section id `faq`
  preserved so the homepage `#faq` anchor still works.
- 8 honest Q&As across 4 categories, with the canonical copy from
  the brief verbatim. Zero fabricated compliance claims ("SOC 2",
  "GDPR compliant" both gone).
- Search + category filter kept and made fully accessible (proper
  `role`s, `aria-label`s, `aria-pressed`, `aria-expanded`,
  `aria-controls`, `role="region"` on panels).
- `prefers-reduced-motion` honoured via `useReducedMotion()`.
- New `/faq` route: server component, SectionLayout, page h1 "FAQ",
  FAQ section, Fleuron divider, CTA → `/submit`. Proper metadata,
  canonical URL, OpenGraph.
- New `/legal` route: server component, SectionLayout, page h1 "Legal
  information", 5 honest sections (About this site / Trademarks /
  Books / Privacy / Contact) as `<article aria-labelledby>` with
  `<h2>` per section, Fleuron divider, nav row (Back to home + Submit
  a manuscript). Proper metadata, canonical URL, OpenGraph.
- Lint clean (exit 0). TypeScript clean for all 3 files. Dev server
  returns 200 on `/`, `/faq`, `/legal`. No runtime errors.
- 1 follow-up: sync `FAQ_ITEMS` in `structured-data.tsx` to match
  Task 13's canonical 8 Q&As (out of scope — file not in this task's
  3-file scope).
