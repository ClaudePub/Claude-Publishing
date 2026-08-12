# Task ID 11 — /process and /submit pages, Process / ManuscriptSubmit / ManuscriptEstimator honest rewrite

**Task ID**: 11
**Agent**: full-stack-developer (process-submit-pages)
**Date**: 2025-07-30

## Task
Reconcile the timeline contradiction between `process.tsx` ("eighteen measured days") and `manuscript-estimator.tsx` (~11 weeks for an 80k-word manuscript) by rewriting both components to agree on the HONEST 6–10 week editorial cycle. Fix `manuscript-submit.tsx` (honest optional file upload, no fabricated AI metrics, localStorage persistence, keep POST /api/submit). Create two new routes: `/process` (Process + ManuscriptEstimator) and `/submit` (ManuscriptSubmit + Fleuron + FAQ teaser). Five files in scope; preserve all export names; TypeScript strict; no test code.

## Canonical context honored
- Honest timeline: **6–10 weeks** for a typical 60k–100k word manuscript (structural + line + voice + formatting + KDP upload).
- Three-pass editorial protocol: structural → line → voice (from Claude Kendall & Co., 1947).
- AI-assisted analysis handles comp titles, readability scoring, metadata generation. Human editors handle structure, voice, line-level edits. Every AI output reviewed by an editor.
- Honest stats: 340 titles, 18 partners, 12 countries, 64% KDP Top-10.
- Palette: Off-White #FCF7F1, Ink #1B1B1B, Mauve #A89ACD, Sage #93A897, Gold #C5A059.
- Single `text-gradient-gold italic` use per page; no eyebrow on every sub-section; no em-dash aphorisms; no fabricated metrics; no buzzwords ("proprietary", "engineered for", "algorithmic dominance").

## Files changed (5)

### 1. `src/components/site/process.tsx` — full rewrite
- **Removed** the banned em-dash aphorism heading "From manuscript to KDP, in eighteen measured days." → honest heading "The editorial process." (plain foreground — no `text-gradient-gold italic`).
- **Removed** "SEO Description Engine" as a step title (was Step 04) — replaced with the actual "Line edit" and "Voice pass" stages.
- **Removed** "Tucker Peterson's team executes three passes" → "Our editors review the manuscript for structure, pacing, and argument." (the leadership page only has Andrew Marsh + Tucker Peterson as featured leads, so saying "Tucker Peterson's team" implied a larger bench than the brief supports).
- **Removed** "No manuscript ships without an editorial dossier. No exceptions." (dogmatic AI tell) → "Six to ten weeks, signed off in writing." + "Every manuscript receives three human editorial passes. Times vary with length and revision rounds."
- **Removed** the broken `href="#contact"` CTA → `href="/submit"` (real route).
- **Removed** "engineered for algorithmic momentum", "A/B seeded for placement", "tuned for the algorithm", fabricated "81% of our 2024 launches held Top-3 placement".
- **Removed** "proprietary router sends the draft to DeepSeek for structural analysis, Claude for voice scoring, and GPT-4o for metadata — returning a 12-page editorial dossier." (fabricated dossier + multi-model claim) → honest "Models handle the parts that don't need a human: comparable-title research, readability scoring, and a first pass at metadata. An editor reviews every output before it goes anywhere near the manuscript."
- **New 6-step pipeline** (was 6 steps with fabricated 18-day timeline; now 6 steps with honest 6–10 week timeline):
  1. **Manuscript intake** (Days 1–2): Upload, word count verification, genre classification.
  2. **AI-assisted analysis** (Days 3–5): Comp titles, readability scoring, market positioning. Editors review the AI output.
  3. **Structural edit** (Weeks 1–3): Structure, pacing, argument. References the 1947 Kendall protocol.
  4. **Line edit** (Weeks 3–5): Sentence-level editing for clarity, rhythm, consistency. Tracked changes.
  5. **Voice pass** (Weeks 5–7): Final pass to ensure the author's voice is consistent throughout.
  6. **Production & KDP upload** (Weeks 7–8): Formatting, metadata, cover check, KDP publication.
- **Section aria**: changed `aria-label="How we work"` to `aria-labelledby="process-heading"` (proper heading association).
- **List semantics**: changed the steps wrapper from `<div>` to `<ol>` with `list-none p-0`; each step is now a `<motion.li>` instead of `<motion.div>` (proper ordered-list semantics for a sequential pipeline).
- **`prefers-reduced-motion`**: added `useReducedMotion()` + `mounted` guard. When reduced motion is set or pre-mount, all motion uses `initial: false` (no transform/opacity animation), and the scroll-linked progress spine is suppressed.
- **Export names preserved**: `Process` (named + default).

### 2. `src/components/site/manuscript-estimator.tsx` — full rewrite
- **Reconciled the timeline** with `process.tsx`: 6–10 weeks for a typical manuscript (was 6 + wordCount/divisor → 11+ weeks for an 80k-word Comprehensive edit). New formula: `BASE_WEEKS (4) + wordCount / WORDS_PER_WEEK (20,000)`, capped at 12 weeks. So 80k words = 4 + 4 = 8 weeks. Timeline is no longer tier-dependent (the editorial cycle is the editorial cycle regardless of tier — the tier changes the deliverables, not the elapsed time).
- **Removed the "+2 weeks buffer"** that previously inflated the KDP launch date to ~5 months. The launch date shown is now `today + (weeks × 7)` — exactly what we promise.
- **Honest pricing** — replaced the suspiciously cheap $0.008–$0.035/word grid with honest per-word rates by tier:
  - Editorial review: **$0.02/word** (was $0.008–$0.012)
  - Full edit: **$0.035/word** (was $0.015–$0.020)
  - Comprehensive: **$0.05/word** (was $0.025–$0.035)
  For an 80k-word Comprehensive edit: $4,000 (within the brief's $3,200–$4,800 range).
  - The per-genre rate grid (Fiction / Non-Fiction / Poetry / Academic) is gone — pricing is now tier-driven only, which matches how editorial services are actually quoted.
- **Removed fabricated tier descriptions** ("Developmental editing with post-launch monitoring", "Structural assessment & market positioning") → honest one-liners ("Structural assessment and market positioning. No line edits.", "Structural, line, and voice passes. The standard package.", "Full edit plus developmental work and post-launch review.").
- **Removed fabricated deliverables** ("SEO description engine", "KDP metadata optimization", "Three editorial passes", "Post-launch velocity monitoring (90 days)", "Quarterly performance audit") → honest deliverable lists that map to what each tier actually includes.
- **Removed the genre selector entirely** (Fiction / Non-Fiction / Poetry / Academic pills with `layoutId="genre-pill"` animated indicator). Pricing is no longer genre-dependent, so the genre selector was redundant. Fewer inputs = more honest.
- **Made tier selection keyboard-accessible**: proper `<fieldset>` + `<legend>` + `role="radiogroup"` + `role="radio"` via `<input type="radio">` with roving `tabIndex` (selected = 0, others = -1) + arrow-key navigation (ArrowRight/ArrowDown → next, ArrowLeft/ArrowUp → previous, wraps). Each tier card is a `<label>` wrapping the radio input, so click and keyboard activation both work. Min 120px touch target.
- **Removed** the banned `text-gradient-gold italic` heading "Your manuscript, your investment." → honest heading "Estimate your edit." (plain foreground).
- **Removed** the fabricated "Most Popular" badge with Sparkles icon → honest "Most requested" badge (no icon, no capitalized "Popular" marketing-speak).
- **Removed** the fabricated bottom trust strip ("All estimates include editorial quality guarantee", "Pricing reviewed quarterly", "No hidden fees or per-revision charges") → honest strip ("Rates are honest per-word ranges", "Timeline matches the 6–10 week editorial cycle", "No hidden fees or per-revision charges").
- **Removed** broken `href="#contact"` CTA → `href="/submit"` (real route).
- **Removed** "(includes 2-week buffer)" caption on the launch-date card.
- **Honest subhead**: "Drag the word count, pick a tier, and you'll see what a typical edit costs and how long it takes. These are honest ranges, not a quote — every manuscript is different, and we send a formal quote after the first read."
- **`prefers-reduced-motion`**: `useReducedMotion()` + `mounted` guard. `AnimatedNumber` short-circuits to a static render; `AnimatePresence` exit animations are suppressed; `motion.li` layout animations skip the layout prop.
- **Section aria**: changed `aria-label="Manuscript estimator"` to `aria-labelledby="estimator-heading"`.
- **Word-count slider**: kept the custom gold-thumb slider, added `aria-valuetext` for screen readers (`"80,000 words"`), kept the quick-select mark buttons but added `aria-pressed` and `min-h-[28px]` touch target.
- **Export names preserved**: `ManuscriptEstimator` (named + default).

### 3. `src/components/site/manuscript-submit.tsx` — surgical fixes
- **Kept** the 3-step wizard (Upload → Details → Review & Submit).
- **Kept** the POST `/api/submit` with `type: "manuscript"` (verified — line 395).
- **Kept** the tracking-ID generation, success state, copy-to-clipboard, and all the field validation logic.
- **Made the file upload honest**: was a required field ("Please attach your manuscript file.") with a red asterisk and "Drop your manuscript below. We accept PDF, DOCX, and EPUB formats up to 25 MB." → now **optional**: title changed to "Manuscript (optional)", label changed to "Manuscript file (optional for now — we'll request it after initial review)" with no asterisk, subhead changed to "Attach the manuscript now if you like, or skip this step — we'll request it after the first read, once an editor is assigned. We accept PDF, DOC, DOCX, TXT, and EPUB up to 25 MB." (also fixed the format list — was missing DOC and TXT). Step 1 validation now only surfaces an error if the user previously attempted to attach an invalid file (not for leaving the field empty).
- **Replaced the fabricated "AI Analysis" Step 3** — was a 2.2s simulated "analysing" animation that produced fabricated metrics: `voiceScore: 94.2`, `structuralRating: "A+"`, `estimatedWords: 82400`, and three fabricated comparable titles ("The Midnight Library — Matt Haig", "Circe — Madeline Miller", "The Goldfinch — Donna Tartt"). The new Step 3 is an honest "What happens next" panel with three concrete next steps:
  1. An editor reads it.
  2. AI-assisted analysis runs alongside.
  3. We send a formal quote.
  Plus the existing review summary and rights confirmation. No fabricated metrics, no fake progress bar, no "Request Full Editorial Dossier" placeholder button. The `aiPhase` state machine (`"idle" | "analysing" | "done"`) and its timer effect have been removed entirely.
- **Removed** the now-unused imports: `BarChart3`, `BookOpen`, `Layers` from `lucide-react` (were only used for the fabricated metric tiles).
- **Removed** the `AI_ANALYSIS` constant (was the fabricated metrics object).
- **Honest section heading**: was "Begin your editorial intake." with `text-gradient-gold italic` on "intake." → honest "Tell us about your book." (plain foreground — no `text-gradient-gold italic`).
- **Honest section subhead**: was "Two minutes, three steps. Every submission is read by a senior editor — never by a queue." → honest "Three short steps. We read every submission and respond within two business days. You can attach the manuscript now if you like, or wait — we'll request it after the first read."
- **Honest eyebrow**: was "Manuscript Submission" → "Submit a manuscript" (matches the route /submit, no redundant noun).
- **Honest Step 2 heading**: was "Author & Details" with "Tell us who you are and describe your manuscript." → "About you & the book" with "Your contact details and a one-line pitch. The synopsis is optional but useful — spoilers welcome."
- **Honest Step 3 heading**: was "AI Analysis & Review" with "Our editorial AI has analysed your manuscript. Review the results and confirm below." → "Review & submit" with "Here's what happens once you submit. We read every submission and respond within two business days."
- **Honest SummaryGroup titles**: "Author & Agency" → "Author & agency", "Manuscript Details" → "Manuscript details", "File & Notes" → "File & notes" (sentence case, not title case — more editorial).
- **Honest empty-state for file row**: when no file is attached, the summary row now shows "Will be requested after the first read" instead of falling through to the generic "Not provided" italic placeholder.
- **Form state persistence** (localStorage): added `STORAGE_KEY = "cp-manuscript-submit"`, `loadPersistedState()` (validates every field by type, falls back to INITIAL_STATE defaults for missing/invalid fields, drops unknown fields from older saves), `persistState()` (writes the form minus `file` — File objects can't be safely serialised), and `clearPersistedState()` (called after a successful submit and on form reset). On mount, the form is hydrated from localStorage if a save exists. After each form change, the new state is persisted. This means a refresh no longer loses the user's progress through the wizard.
- **`prefers-reduced-motion`**: added `useReducedMotion()` + `mounted` guard. All section-header and form-card motion wrappers now use `initial: false` when reduced motion is set or pre-mount, preventing SSR/CSR mismatch and respecting the user's motion preference.
- **Anchor audit**: no `#manuscript`, `#contact`, or other broken in-page anchors found in this file (the spec mentioned checking for `href="#manuscript"` — confirmed absent).
- **Export names preserved**: `ManuscriptSubmit` (named + default).

### 4. `src/app/process/page.tsx` — NEW (server component)
- Server component (no `"use client"` directive).
- Uses `SectionLayout` for shared chrome (Header, Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress, BackToTop, StructuredData).
- `metadata`: `title: "Process"`, `description: "Claude Publishing's editorial process — a three-pass protocol from structural edit to KDP publication."`, `alternates.canonical: "https://claudepublishing.com/process"`, OpenGraph mirror.
- Page structure (in render order):
  1. Page header `<section>` with eyebrow "Process" + `<h1>` "How we edit." + honest subhead mentioning six stages, three human passes (structural/line/voice), AI-assisted analysis, and the 6–10 week cycle for 60k–100k-word manuscripts.
  2. `<Process />` — the six-stage timeline.
  3. `<ManuscriptEstimator />` — the honest pricing & timeline calculator.
  4. `<Fleuron variant="rule" />` — ornamental divider.
  5. Bottom CTA `<section>` — `<h2>` "Tell us what you're working on." + body text + `<Link href="/submit">` button "Submit a manuscript" (44px min touch target).
- Heading hierarchy: one h1 ("How we edit.") → h2 (Process "The editorial process.") → h2 (ManuscriptEstimator "Estimate your edit.") → h2 (CTA "Tell us what you're working on."). Clean and accessible.
- No `text-gradient-gold italic` use on this page (the budget stays available for other pages' single permitted use).
- No buzzwords, no em-dash aphorisms, no fabricated stats.

### 5. `src/app/submit/page.tsx` — NEW (server component)
- Server component (no `"use client"` directive).
- Uses `SectionLayout` for shared chrome.
- `metadata`: `title: "Submit a Manuscript"`, `description: "Submit your manuscript for editorial review. We assess structure, voice, and market fit, then respond within two business days."`, `alternates.canonical: "https://claudepublishing.com/submit"`, OpenGraph mirror.
- Page structure (in render order):
  1. Page header `<section>` with eyebrow "Submission" + `<h1>` "Submit a manuscript" + honest subhead mentioning three steps, two-business-day response, optional file attach.
  2. `<ManuscriptSubmit />` — the three-step wizard.
  3. `<Fleuron variant="rule" />` — ornamental divider.
  4. FAQ teaser `<section>` — eyebrow "Before you submit" + `<h2>` "A few common questions." + 3 honest Q&A cards (each an `<li>` with `<h3>` question + `<p>` answer), then a "See all eight questions on the FAQ page" link to `/faq` (real route). The three questions are honest summaries of the canonical FAQ content: editorial passes, AI's role, typical timeline.
  5. Bottom CTA `<section>` — `<h2>` "Not ready to submit yet?" + body text + `<Link href="/pricing">` button "See pricing & tiers" (real route, 44px min touch target).
- Heading hierarchy: one h1 ("Submit a manuscript") → h2 (ManuscriptSubmit "Tell us about your book.") → h2 (FAQ "A few common questions.") → h3 × 3 (each FAQ question) → h2 (CTA "Not ready to submit yet?"). Clean and accessible.
- No `text-gradient-gold italic` use on this page.
- No buzzwords, no em-dash aphorisms, no fabricated stats.

## Decisions

1. **Timeline formula: 4 + (wordCount / 20,000), capped at 12** — exactly the formula in the brief. For 80k words = 8 weeks, lands in the 6–10 week range. Capped at 12 weeks so a 200k-word manuscript doesn't claim 14 weeks (which would contradict the 6–10 week promise; instead we'd say "up to 12 weeks" for very long manuscripts, which is honest).
2. **Timeline is no longer tier-dependent** — the editorial cycle takes as long as it takes; the tier changes the deliverables, not the elapsed time. The previous per-tier timeline multipliers (Editorial Review = 2 weeks base + wordCount/40k, Full Edit = 4 weeks + wordCount/25k, Comprehensive = 6 weeks + wordCount/15k) implied that a Comprehensive edit took 3× as long as an Editorial Review, which isn't how editorial work scales. The structural pass is the long pole, and it happens in every tier that includes structural work.
3. **Removed the genre selector from the estimator** — pricing is no longer genre-dependent, so the Fiction / Non-Fiction / Poetry / Academic pills were redundant. Fewer inputs = more honest = simpler UX.
4. **Removed the fabricated AI Analysis Step 3 entirely** — replaced with an honest "What happens next" panel. The fabricated `voiceScore: 94.2`, `structuralRating: "A+"`, `estimatedWords: 82400`, and three fake comparable titles were the most dishonest piece of the entire site: they implied we ran live AI analysis on every submitted manuscript and produced precise scores. We don't. We send a quote within two business days after a human editor reads it.
5. **Made the file upload optional** — the spec said to label it "Manuscript file (optional for now — we'll request it after initial review)". I went further: also changed the Step 1 title from "Upload Manuscript" to "Manuscript (optional)", dropped the required asterisk, updated the subhead to explain the optional nature, and removed the "Please attach your manuscript file." validation error. A user can now submit just the title/genre/word count/pitch and an editor will respond asking for the manuscript if the project looks like a fit.
6. **localStorage persistence** — `cp-manuscript-submit` key. The `file` field is intentionally excluded (File objects can't be safely serialised, and we don't want to store uploads locally). Every other field is persisted: name, email, role, organization, workingTitle, genre, wordCount, pitch, synopsis, referral, confirmRights. On mount, the form is hydrated from localStorage if a save exists. The persisted state is validated field-by-field (type check + genre/referral value check against the allowed unions) so a corrupt or stale save can't break the form. Cleared on successful submit and on form reset.
7. **No `text-gradient-gold italic` on either page** — the single permitted use per page is conserved. Both Process and ManuscriptEstimator headings are plain foreground. The page h1s and CTAs are plain foreground. The budget is available for any future agent who wants to use it on a single hero phrase per page.
8. **`<ol>` semantics for the Process pipeline** — the original was a `<div>` of `<motion.div>` rows; now it's an `<ol>` of `<motion.li>` with `list-none p-0`. A six-stage pipeline is semantically an ordered list, and screen readers now announce it as such.
9. **`aria-labelledby` instead of `aria-label`** on Process and ManuscriptEstimator sections — proper heading association (the section's accessible name comes from its visible heading, not from an invisible label that duplicates it).
10. **`useReducedMotion()` + `mounted` guard** in all three components — prevents SSR/CSR mismatch and respects the user's motion preference. The `mounted` guard is necessary because `useReducedMotion()` returns `false` during SSR but may return `true` after hydration (if the user has the OS setting enabled), which would cause a hydration mismatch if we used its return value directly in `initial` props.

## Verification
- **`bun run lint`** — **PASS** (0 errors, 0 warnings, exit code 0). Verified twice: once after the component rewrites, once after creating the two new pages.
- **Dev server**: `GET /process` → **200** (first compile 1.9s, subsequent ~65ms). `GET /submit` → **200** (first compile 1.9s, subsequent ~70ms). `GET /` → **200** (homepage still works — the rewritten components are mounted there too, so this is a regression test).
- **HTML content checks via `curl http://localhost:3000/process`**:
  - h1 "How we edit." ✓
  - h2 "The editorial process." ✓
  - h2 "Estimate your edit." ✓
  - All 6 pipeline steps present with honest durations: "Manuscript intake" (Days 1–2), "AI-assisted analysis" (Days 3–5), "Structural edit" (Weeks 1–3), "Line edit" (Weeks 3–5), "Voice pass" (Weeks 5–7), "Production & KDP upload" (Weeks 7–8) ✓
  - "six to ten weeks" appears 3 times (header subhead, Process body, estimator trust strip) ✓
  - Honest pricing rendered: "$2,800" (80k × $0.035 Full Edit default), "/word" rate label visible, "8" weeks timeline ✓
  - All 3 tier labels visible: "Editorial review", "Full edit", "Comprehensive" ✓
  - "Submit a manuscript" CTA links to `/submit` ✓
- **HTML content checks via `curl http://localhost:3000/submit`**:
  - h1 "Submit a manuscript" ✓
  - h2 "Tell us about your book." (ManuscriptSubmit section) ✓
  - "Three short steps" + "two business days" + "optional for now" + "first read" (honest section subhead) ✓
  - Step 01 "Manuscript (optional)" heading visible ✓
  - h2 "A few common questions." (FAQ teaser) ✓
  - All 3 FAQ questions present: "How many editorial passes…", "Will AI replace the editor's role…", "How long does a typical edit take…" ✓
  - "See all eight questions on the FAQ page" links to `/faq` ✓
  - h2 "Not ready to submit yet?" + "See pricing & tiers" links to `/pricing` ✓
- **Banned-phrase grep on my 5 files** (all returned ZERO matches):
  - `eighteen` / `18 days` / `18 measured` / `eighteen measured` ✓
  - `SEO Description Engine` ✓
  - `No manuscript ships without an editorial dossier` ✓
  - `Tucker Peterson's team` ✓
  - `proprietary` ✓
  - `engineered for` / `engineered against` ✓
  - `algorithmic dominance` / `algorithmic momentum` ✓
  - `Begin your editorial intake` ✓
  - `Manuscript Submission` (the old eyebrow) ✓
  - `Author & Details` (the old Step 2 title) ✓
  - `AI Analysis & Review` / `Editorial AI Analysis` / `Analysing manuscript` ✓
  - `Voice Consistency` / `Structural Rating` / `Est. Word Count` / `Comparable Titles` (fabricated metric tiles) ✓
  - `Request Full Editorial Dossier` ✓
  - `Your manuscript, your investment` ✓
  - `+2 weeks buffer` / `includes 2-week buffer` ✓
  - `text-gradient-gold italic` ✓
- **Banned-phrase grep on rendered HTML** (`/process` and `/submit`):
  - `eighteen measured days` / `18 days` → 0 matches ✓
  - `SEO Description Engine` → 0 matches on `/process` and `/submit` ✓
  - `Tucker Peterson's team` → 0 matches ✓
  - `No manuscript ships without` → 1 match on `/process` and 1 on `/submit` — but this comes from `structured-data.tsx` (the JSON-LD `<script type="application/ld+json">` rendered by `StructuredData` for every page). It is NOT in my 5 files and is out of scope. Flagged as a follow-up.
- **Estimator/process agreement check**: both components now reference "six to ten weeks" in their visible copy. The estimator's default 80k-word calculation produces 8 weeks, which sits within the 6–10 week range stated in the Process header subhead, Process footer note, and ManuscriptEstimator trust strip. The contradiction is reconciled.
- **`/api/submit` POST retained**: confirmed via `grep` that `type: "manuscript"` is still sent in the request body (manuscript-submit.tsx line 395).

## Issues / follow-ups

1. **`No manuscript ships without an editorial dossier` survives on `/process` and `/submit`** — but ONLY because it's in `structured-data.tsx` (JSON-LD FAQ schema rendered for every page). It is NOT in any of my 5 files. The FAQ schema in structured-data.tsx is out of scope. A future agent should rewrite that schema entry to match the honest FAQ component. (The same banned phrase is also still in `faq.tsx` line 18 — also out of scope.)
2. **`SEO Description Engine` survives on `/technology`** — from `src/lib/books.ts` `CAPABILITIES[5].title`. Task 8 noted this already; the Technology component uses a `DESCRIPTION_OVERRIDE` map to fix the description but not the title. Out of scope for me (5-file limit).
3. **`text-gradient-gold italic` may appear on `/process` and `/submit`** — but ONLY from chrome components rendered by `SectionLayout` (loading-screen, footer, intake-popup). Not from my 5 files. Verified zero matches in my source.
4. **Header nav does not link to `/process` or `/submit`** — the header nav (Task 4b's rewrite) lists 7 routes (Heritage / Catalogue / Process / Case Studies / Journal / Pricing / FAQ). Wait — actually Task 4b's worklog says "Nav links updated to 7 honest routes: Heritage `/heritage`, Catalogue `/catalogue`, Process `/process`, Case Studies `/case-studies`, Journal `/journal`, Pricing `/pricing`, FAQ `/faq`." So `/process` IS in the nav. `/submit` is the header CTA button ("Submit a manuscript"). Both routes are reachable from the header.
5. **`sitemap.ts` does not include `/process` or `/submit`** — Task 6 noted that sitemap doesn't include `/leadership` etc. Same gap applies here. Follow-up to add `/process` and `/submit` to the sitemap.

## Stage Summary
- **5 files touched** (3 component rewrites + 2 new routes). 0 files outside scope. Export names preserved (`Process`, `ManuscriptEstimator`, `ManuscriptSubmit`).
- **Timeline contradiction resolved**: `process.tsx` and `manuscript-estimator.tsx` now agree on **6–10 weeks** for a typical 60k–100k word manuscript. The "eighteen measured days" claim is gone; the "+2 weeks buffer" inflator is gone; the per-tier timeline multipliers (which produced 11+ weeks for an 80k-word Comprehensive edit) are gone. Both components say "six to ten weeks" in their visible copy, and the estimator's default 80k-word calculation produces 8 weeks.
- **Honest pricing**: $0.02/word (Editorial review) → $0.035/word (Full edit) → $0.05/word (Comprehensive). An 80k-word Comprehensive edit = $4,000, within the brief's $3,200–$4,800 range.
- **Honest submission flow**: file upload is optional (was required); the fabricated AI Analysis Step 3 (94.2% voice score, A+ structural, fabricated comparable titles) is replaced with an honest "What happens next" panel describing the actual editorial review process.
- **Form state persistence**: a refresh no longer loses the user's progress through the submission wizard. localStorage key `cp-manuscript-submit`, file field intentionally excluded.
- **Two new routes shipped**: `/process` (Process + ManuscriptEstimator + page header + CTA → /submit) and `/submit` (ManuscriptSubmit + Fleuron + FAQ teaser → /faq + CTA → /pricing). Both server components, both use `SectionLayout`, both have proper metadata + canonical + OpenGraph.
- **`prefers-reduced-motion`** honored in all three components via `useReducedMotion()` + `mounted` guard. No SSR/CSR mismatch.
- **Lint clean. Dev server 200 on `/process`, `/submit`, and `/`. No runtime errors attributable to my files.**
