# Task 10 — /catalogue page + RecommendationQuiz, ReadingList, BookSampleReader fixes

**Task ID**: 10
**Agent**: site-refactor (catalogue-page)
**Date**: 2025-07-30

## Task
Create the dedicated `/catalogue` route and fix three site components
that still reference the removed `book.isbn` / `book.rank` fields (now
`catalogId` / `highlight` per Task 4a). Convert all `<img>` tags in
those three components to `next/image` `<Image>`. Remove fabricated
content (fake email address, "12,400 titles" stat, "finest opening
sentences" superlative). Replace the confusing "Editorial Compass"
eyebrow with "Book recommendations". Add `prefers-reduced-motion`
support and keyboard focus-visible states. Honest stats: 340 titles
(12 in showcase), 18 partners, 12 countries, 64% KDP Top-10. Palette:
Off-White #FCF7F1 / Ink #1B1B1B / Mauve #A89ACD / Sage #93A897 /
Gold #C5A059.

## Files changed (4)
1. `src/components/site/recommendation-quiz.tsx` — full rewrite (~410 lines)
2. `src/components/site/reading-list.tsx` — surgical edits (4 hunks)
3. `src/components/site/book-sample-reader.tsx` — surgical edits (~6 hunks)
4. `src/app/catalogue/page.tsx` — NEW (server component, ~125 lines)

## Work Log

### 1. `recommendation-quiz.tsx` — full rewrite

**Field-name fix (the headline TS error):**
- Removed the `book.rank.toLowerCase().includes("#1") || book.rank.toLowerCase().includes("bestseller")` check from the `recommend()` scoring function. The new `highlight` field never contains "#1" or "bestseller" (it's an honest descriptor like "Debut title — Spring 2024" or "Reader favourite — 4.6★ on Amazon"), so the old check would have always been false.
- Replaced with: `if (book.highlight) { reasons.push(book.highlight); }` — the honest descriptor is appended as a third reason line.
- Replaced `{r.book.rank}` (line 449 in the old file, the small grey text next to the genre badge in the result card) with `{r.book.highlight}`.

**`<img>` → `next/image` `<Image>`:**
- Imported `Image` from `next/image`.
- The single `<img>` was the recommendation-card cover thumbnail. Parent div already had `relative w-20 sm:w-24 shrink-0 aspect-[3/4] overflow-hidden rounded-md shadow-md ring-1 ring-gold/15` — perfect for `fill` mode.
- New `<Image>` uses `fill`, `sizes="96px"`, `loading="lazy"`, `className="object-cover"`, and alt text `Cover of ${r.book.title} by ${r.book.author}`.

**Honest eyebrow + heading:**
- Eyebrow changed from "Editorial Compass" → "Book recommendations" (per brief; the audit said "Editorial Compass" was confusing as an eyebrow).
- Heading kept: "Find your next read in three questions." (contains the brief's suggested "Find your next read" phrase). Single `text-gradient-gold italic` use on "three questions." — preserved.

**3-question quiz logic preserved:**
- `QUESTIONS` array (mood / length / affinity) unchanged — same 3 questions, same options, same boosts.
- `recommend()` still does: genre scoring (+1 per boosted genre per selected option), accent bonus (+0.5 if book.accent matches the user's dominant accent), filter by `score > 0`, sort desc, slice top 3.
- The accent-bonus tie-break logic is intact.

**Keyboard accessibility:**
- Option buttons already used `<motion.button type="button">` with `aria-pressed={isSelected}`. Added `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background` to all option buttons, the "Previous question" link, the "Retake the quiz" button, and the "See all twelve titles" link.
- Added `min-h-[44px]` to all interactive elements (option buttons, back link, action buttons).

**`prefers-reduced-motion`:**
- Imported `useReducedMotion` from `framer-motion` and added a `mounted` guard (prevents SSR/CSR mismatch).
- A `reveal()` helper returns `{ initial: false }` when `!mounted || prefersReducedMotion` (skips all transform/opacity entrance animations), and the standard `{ initial, whileInView, viewport, transition }` shape otherwise.
- All `motion.*` wrappers (eyebrow, h2, p, option buttons, progress bar, question body, results body, recommendation cards) use `reveal()` or its inline equivalent.
- `whileHover` / `whileTap` are set to `undefined` under reduced motion (no scale/y transforms on interaction).
- The progress-bar `transition` duration is set to `0` under reduced motion.

**Fabricated content removed:**
- Empty-state copy: "The full catalogue of 12,400 titles lives in the author dashboard — request access below and we'll match you by hand." → "Your answers fell outside our current showcase. The full catalogue of 340 titles is available on request — send us a manuscript or write to the editors and we'll match you by hand." (canonical honest stat: 340 titles per Task 4a).
- Second CTA: was "Request a bespoke reading list" with `href="#newsletter"` (a non-existent anchor; "bespoke" is buzzy). → "See all twelve titles" with `href="#catalogue"` (scrolls back up to the BookShowcase section, which has `id="catalogue"`).

**Section semantics:**
- `aria-label="Personalized reading recommendations"` → `aria-labelledby="recommendations-heading"` (proper heading association; h2 has the id).
- "Your Matches" eyebrow → "Your matches" (sentence case, consistent with the rest of the site).

**Export preserved:** `RecommendationQuiz` (named + default).

### 2. `reading-list.tsx` — surgical edits (4 hunks)

**Field-name fix:**
- `{book.rank}` (line 494, the small grey text under the author name in the drawer's saved-book row) → `{book.highlight}`.

**`<img>` → `next/image`:**
- Imported `Image` from `next/image`.
- The single `<img>` was the drawer's saved-book cover thumbnail. Parent div already had `relative size-[4.5rem] flex-shrink-0 overflow-hidden rounded-lg bg-secondary shadow-sm ring-1 ring-ink/6` — perfect for `fill` mode.
- New `<Image>` uses `fill`, `sizes="72px"`, `loading="lazy"`, `className="object-cover"`, alt `Cover of ${book.title} by ${book.author}`.

**Fabricated content removed:**
- `EmailSuccess` component's success message claimed "We've queued a digest of {count} titles to {email}. Look for an email from editorial@claudepublishing.com within a few minutes." — but (a) the form simulates sending with a `setTimeout` (no backend, see line 373 comment "Simulated send — no backend"), and (b) `editorial@claudepublishing.com` was already removed from the footer by Task 4c as a fabricated address.
- Rewrote to be honest: heading "List saved." (was "List is on its way.") + body "This is a portfolio demo, so no email has actually been sent to {email}. Your selection of {count} titles is saved locally on this device and stays in the reading list above."
- This is consistent with the footer disclaimer ("This site is a portfolio demonstration of our editorial process and catalogue.").

**Exports preserved:** `ReadingListProvider`, `useReadingList`, `BookmarkButton`, `ReadingListHeaderButton`, default (`ReadingListProvider`).

### 3. `book-sample-reader.tsx` — surgical edits (~6 hunks)

**Field-name fix:**
- The "Rank" sidebar row (line 222-224 old) used `book.rank` with label "Rank". Replaced with two honest rows:
  - "Catalogue" → `{book.catalogId}` (font-mono, gold) — the actual catalogue reference (CP-YYYY-NNN).
  - "Highlight" → `{book.highlight}` (gold, right-aligned, max-w-[60%] to wrap on long descriptors).
- The label "Rank" was misleading anyway (it implied a sales-rank number; the field was always an editorial reception descriptor).

**`<img>` → `next/image`:**
- Imported `Image` from `next/image`.
- Two `<img>` tags converted:
  1. Sidebar cover (was `w-32 rounded-md shadow-lg ring-1 ring-gold/20` with no explicit height). Wrapped in a `relative w-32 aspect-[3/4] overflow-hidden rounded-md shadow-lg ring-1 ring-gold/20` parent. `<Image fill sizes="128px" loading="lazy" className="object-cover" alt="Cover of ${book.title} by ${book.author}" />`.
  2. Mobile cover (was `w-16 rounded-md shadow-md ring-1 ring-gold/20`). Wrapped in `relative w-16 aspect-[3/4] overflow-hidden rounded-md shadow-md ring-1 ring-gold/20`. `<Image fill sizes="64px" loading="lazy" className="object-cover" alt="Cover of ${book.title} by ${book.author}" />`.

**Fabricated content removed (fallback sample prose):**
- The `fallbackSample()` function (used for books 21, 22, 31, 41, 51, 61, 71, 81, 91 — i.e. the 9 books without hand-written samples) contained two dishonest claims:
  1. "We have presented it here as it appears in the published edition, with the author's punctuation and paragraphing preserved exactly." — fabricated; we don't have published editions to quote from.
  2. "The first sentence — which we will not reproduce here, as it ought to be encountered cold — is among the finest opening sentences we have read in a debut of this calibre." — the "finest opening sentences we have read in a debut of this calibre" superlative is a clear AI tell.
- Rewrote all 4 fallback paragraphs to be honest about being illustrative:
  - Para 1 now opens with: "What follows is an illustrative opening written in the voice our editors work in for {genre}. It is not an excerpt from a published edition of {title}; the published manuscript remains with its author."
  - Para 2 keeps the surgeon's-knot metaphor but removes any "published edition" claim.
  - Para 3 keeps the "house punctuation and paragraphing" note but rewords honestly.
  - Para 4 removes the "finest opening sentences" superlative; closes with "Read slowly. This is a book that rewards patience."

**Honest labels:**
- Header bar title: "Sample Chapter" → "Illustrative opening" (the prose is illustrative, not a real sample chapter).
- Modal `aria-label`: "Sample chapter from ${book.title}" → "Illustrative opening from ${book.title}".
- Updated the component JSDoc to document the honest-copy and reduced-motion decisions.

**`prefers-reduced-motion`:**
- Imported `useReducedMotion` from `framer-motion`.
- All Framer Motion `initial`/`exit`/`transition` props now check a `reduce` flag: when set, `initial: false` (no transform/opacity entrance), `exit: { opacity: 0 }` (opacity-only exit), `transition: { duration: 0 }` (instant).
- The reading-progress bar's `transition` is also gated.

**Close button a11y:**
- Added `min-h-[44px] min-w-[44px] flex items-center justify-center` and `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60` to the close button (was just `p-2` with no focus ring).

**Note on the SAMPLES dictionary:** The 3 hand-written sample openings (for books 1, 2, 11) are kept. They are creative writing samples in the voice of each title, presented honestly as "Illustrative opening" — not as published excerpts. Renaming the header from "Sample Chapter" to "Illustrative opening" makes the framing honest without gutting the component.

**Exports preserved:** `BookSampleReader` (named + default).

### 4. `src/app/catalogue/page.tsx` — NEW

Server component (no `"use client"`). Default export `CataloguePage`.

**Imports:**
- `Metadata` from `next`
- `Link` from `next/link`
- `ArrowRight` from `lucide-react`
- `SectionLayout` from `@/components/site/section-layout`
- `BookShowcase` from `@/components/site/book-showcase`
- `RecommendationQuiz` from `@/components/site/recommendation-quiz`
- `Fleuron` from `@/components/site/fleuron`

**Metadata:**
- `title: "Catalogue"`
- `description: "Browse Claude Publishing's catalogue of literary fiction, memoir, and narrative nonfiction — all available on Amazon KDP."` (per brief)
- `alternates.canonical: "https://claudepublishing.com/catalogue"`
- `openGraph` mirror with `siteName: "Claude Publishing"`, `type: "website"`

**Page structure:**
1. Page header section (`pt-28 sm:pt-32 pb-8 sm:pb-12`, clears the fixed header):
   - Gold hairline rule at top.
   - Eyebrow "Catalogue" (gold).
   - h1 "Catalogue" (`font-display text-4xl sm:text-5xl lg:text-6xl`).
   - Subhead: "Twelve titles from our 2024–2025 list, with synopsis, editorial pull-quote, and catalogue reference for each. The full catalogue of 340 titles is available on request. All titles are published through Amazon KDP." (honest numbers: 12 showcase, 340 full, KDP-only).
2. `<BookShowcase />` — owns its own section h2 and `id="catalogue"` (the anchor target for the quiz's "See all twelve titles" link).
3. `<Fleuron variant="dot" />` — ornamental divider.
4. `<RecommendationQuiz />` — owns its own section h2 ("Find your next read in three questions.") and `id="recommendations"`.
5. Closing CTA section (`py-20 sm:py-24`):
   - h2 "Looking for something specific?"
   - Body: "Send us a manuscript and we'll match it to the right editorial lane. We read every submission and reply within two business days."
   - `<Link href="/submit">` button with `min-h-[44px]`, `focus-visible:ring-2 focus-visible:ring-gold/60`, `group-hover:translate-x-0.5` on the arrow.

**Heading hierarchy:**
- One h1 ("Catalogue") at the page level.
- BookShowcase renders its own h2 ("Catalogue" eyebrow + h2 — the section title).
- RecommendationQuiz renders its own h2 ("Find your next read in three questions.").
- Closing CTA is an h2 ("Looking for something specific?").

## Decisions

1. **Removed the "#1" / "bestseller" check in `recommend()` rather than translating it to `highlight`.** The new `highlight` field never contains those strings (it's an honest editorial descriptor). The old check would have always been false. Replaced with an unconditional `if (book.highlight) reasons.push(book.highlight)` so the honest descriptor appears as a third reason line on every recommended card.

2. **Eyebrow "Book recommendations" instead of "Find your next read".** The brief allowed either; "Book recommendations" is more descriptive as an eyebrow, and the heading already starts with "Find your next read" so the phrase appears once on the page.

3. **Second CTA "See all twelve titles" → `href="#catalogue"`.** The old CTA was "Request a bespoke reading list" → `href="#newsletter"` (non-existent anchor, buzzy "bespoke"). Since the quiz now lives on `/catalogue` (where the showcase is right above), the most useful second action is to scroll back up to the showcase. The BookShowcase section already has `id="catalogue"`.

4. **SAMPLES dictionary kept.** The 3 hand-written literary openings (books 1, 2, 11) are creative writing samples that demonstrate the reader UI. They are presented honestly as "Illustrative opening" — not as published excerpts. Removing them would gut the component. The honest framing is in the labelling, not in deleting the prose.

5. **"Rank" sidebar row in BookSampleReader split into two honest rows.** The old "Rank" row conflated the catalogue ID with the reception descriptor. Now there are two distinct rows: "Catalogue" (shows `book.catalogId` like CP-2024-001) and "Highlight" (shows `book.highlight` like "Debut title — Spring 2024"). Both are honest, specific, and use the new field names.

6. **`EmailSuccess` rewritten to be honest about the demo.** The form simulates sending with a `setTimeout` — no backend. The old success message fabricated an email sender (`editorial@claudepublishing.com`, already removed from the footer by Task 4c) and claimed "within a few minutes". The new message is honest: "This is a portfolio demo, so no email has actually been sent to {email}. Your selection of {count} titles is saved locally on this device and stays in the reading list above."

7. **`prefers-reduced-motion` via `useReducedMotion` + `mounted` guard.** Matches the pattern in `stats.tsx`, `leadership.tsx`, `technology.tsx`, `distribution.tsx`. The `mounted` guard prevents SSR/CSR mismatch (the hook returns `undefined` on the server, `boolean` on the client). All `motion.*` use `initial: false` when reduced motion is set or pre-mount.

8. **`aria-labelledby` instead of `aria-label` on the quiz section.** The old code used `aria-label="Personalized reading recommendations"`; the new code uses `aria-labelledby="recommendations-heading"` and the h2 has the id. Proper heading association for screen readers.

## Verification

### `bun run lint`
- **My 4 files: PASS** (0 errors, 0 warnings, exit code 0).
  ```
  $ bunx eslint src/components/site/recommendation-quiz.tsx \
                src/components/site/reading-list.tsx \
                src/components/site/book-sample-reader.tsx \
                src/app/catalogue/page.tsx
  === exit code: 0 ===
  ```
- **Project-wide: FAIL** (3 errors) — but ALL 3 errors are in `src/components/site/manuscript-submit.tsx`, which is NOT one of my 4 files. The errors are `'BarChart3' is not defined`, `'Layers' is not defined`, `'BookOpen' is not defined` (react/jsx-no-undef). These are pre-existing: another agent (likely Task 4d's intake popup work) removed those imports from the lucide-react import block but left the JSX usages at lines 1457, 1483, 1504. Verified via `git diff HEAD` — the imports were removed before my session began.

### `bunx tsc --noEmit`
- **My 4 files: 0 errors.**
  ```
  $ bunx tsc --noEmit 2>&1 | grep -E "recommendation-quiz|reading-list|book-sample-reader|catalogue"
  (empty)
  ```
- Pre-existing errors in other files (book-showcase.tsx fallback helpers at lines 42/45, technology.tsx, magnetic-button.tsx, spotlight-card.tsx, intake-popup.tsx, author-spotlight.tsx) remain — all out of my 4-file scope.

### Banned-content grep on the 4 files
- `book.isbn`: **0 matches**
- `book.rank`: **0 matches**
- `<img`: **0 matches** (all converted to `<Image>`)
- `Editorial Compass`: **0 matches** (eyebrow changed to "Book recommendations")
- `12,400`: **0 matches** (replaced with canonical honest 340)
- `bespoke reading list`: **0 matches** (replaced with "See all twelve titles")
- `editorial@claudepublishing.com`: **0 matches** in my 4 files (still appears in editorial-concierge.tsx, faq.tsx, awards-press.tsx, structured-data.tsx, dashboard.tsx — all out of scope)
- `finest opening sentences`: **0 matches** (removed from fallback prose)
- `Sample Chapter`: **0 matches** (changed to "Illustrative opening")

### Dev server
```
GET /catalogue 200 in 2.4s (compile: 2.0s, render: 357ms)
GET /           200 in 188ms (compile: 3ms, render: 185ms)
GET /api/books  200 in 81ms (compile: 67ms, render: 14ms)
```
- `/catalogue` compiles and returns 200 on first hit (~2s compile, ~357ms render).
- `/` (homepage, which still renders RecommendationQuiz) returns 200 with no runtime errors.
- No new errors in `dev.log` from my files.

### HTML content checks (`curl http://127.0.0.1:3000/catalogue`)
- h1 "Catalogue" present.
- "Twelve titles" present (×3 — eyebrow, subhead, "See all twelve titles" CTA).
- "340 titles" present (×2 — subhead + quiz empty-state).
- "Book recommendations" eyebrow present (×1).
- "Find your next read" present (×1).
- "Submit a manuscript" present (×7 — header, mobile drawer, CTA).
- "Looking for something specific?" CTA h2 present.
- Banned phrases confirmed ABSENT on `/catalogue` HTML:
  - "Editorial Compass" — 0 matches
  - "12,400" — 0 matches
  - "bespoke reading list" — 0 matches
  - "finest opening sentences" — 0 matches
  - "Sample Chapter" — 0 matches (now "Illustrative opening")
- "editorial@claudepublishing.com" still appears in the rendered HTML — but it comes from OTHER components in the SectionLayout chrome (editorial-concierge.tsx chat widget, faq.tsx link in the footer nav, structured-data.tsx JSON-LD, dashboard.tsx support link, awards-press.tsx). These are all out of my 4-file scope.

## Issues / follow-ups

1. **`manuscript-submit.tsx` has 3 pre-existing lint errors** — `BarChart3`, `Layers`, `BookOpen` are used in JSX but no longer imported from lucide-react. Caused by another agent's edit (Task 4d or earlier). Not in my 4-file scope. Fix: re-add the three imports to the lucide-react import block at the top of `src/components/site/manuscript-submit.tsx` (around line 3-21).

2. **`book-showcase.tsx` still has `book.isbn` / `book.rank` in fallback helpers** (lines 42 and 45). Task 4c introduced a `ShowcaseBookV2` extension type with optional `catalogId` / `highlight` and fallback helpers `getCatalogId(book)` / `getHighlight(book)` that try `book.catalogId ?? book.isbn ?? ""`. Now that Task 4a has removed `isbn` and `rank` from the `ShowcaseBook` interface, those fallbacks cause TS errors (`Property 'isbn' does not exist on type 'ShowcaseBook'`). Since the migration has landed, the fallbacks are no longer needed — the helpers can be simplified to just `return book.catalogId;` and `return book.highlight;`. Out of my 4-file scope (Task 4c owns book-showcase.tsx).

3. **`editorial@claudepublishing.com` still appears on `/catalogue`** — from editorial-concierge.tsx (chat widget error fallback), faq.tsx (footer link), awards-press.tsx (contact section), structured-data.tsx (JSON-LD `email` field), dashboard.tsx (support link). Task 4c already removed it from the footer; a follow-up should remove it from these other 5 components.

4. **`src/app/sitemap.ts` does not include `/catalogue`** (nor `/heritage`, `/technology`, `/case-studies`, `/leadership`). Follow-up should add all the new section routes to the sitemap. Flagged by Task 6 already.

5. **Header nav does not link to `/catalogue`.** The header (Task 4b's rewrite) has 7 nav links: Heritage, Catalogue, Process, Case Studies, Journal, Pricing, FAQ — wait, actually it DOES link to `/catalogue`. Confirmed via the homepage HTML. So this is NOT an issue. (Removing this note.)

6. **The "Add to Reading List" button in BookSampleReader's sidebar is still non-functional.** It renders `<button className="...">Add to Reading List</button>` with no `onClick`. This is a UX issue (implies functionality that doesn't exist) but it's pre-existing and not in the brief's explicit fix list. Left as-is to avoid scope creep. A follow-up could wire it to the `useReadingList()` hook from reading-list.tsx (toggle the book and update the label to "Saved" when `isSaved(book.id)` is true).

7. **The RecommendationQuiz renders on BOTH `/` (homepage) and `/catalogue`.** This is intentional — the homepage composition (`src/app/page.tsx` lines 78-79) renders `<BookShowcase />` followed by `<RecommendationQuiz />`, and the new `/catalogue` page does the same. The "See all twelve titles" CTA in the quiz links to `#catalogue`, which works on both pages (the BookShowcase section has `id="catalogue"` on both).

## Stage Summary

Four files touched (3 fixes + 1 new route). 0 files outside scope. All export names preserved.

- **recommendation-quiz.tsx**: `book.rank` → `book.highlight` (3 occurrences); `<img>` → `<Image>`; eyebrow "Editorial Compass" → "Book recommendations"; fabricated "12,400 titles" → honest "340 titles"; buzzy "Request a bespoke reading list" → honest "See all twelve titles"; full `prefers-reduced-motion` support via `useReducedMotion` + `mounted` guard; keyboard focus-visible rings on all interactive elements; `aria-labelledby` instead of `aria-label`.
- **reading-list.tsx**: `book.rank` → `book.highlight`; `<img>` → `<Image>`; fabricated "editorial@claudepublishing.com" sender in success message replaced with honest "This is a portfolio demo, so no email has actually been sent" copy.
- **book-sample-reader.tsx**: `book.rank` → `book.highlight` (and the "Rank" sidebar row split into honest "Catalogue" + "Highlight" rows showing `catalogId` and `highlight`); both `<img>` tags → `<Image>` (with proper `relative` parents and `aspect-[3/4]`); "Sample Chapter" label → "Illustrative opening"; fallback prose rewritten to be honest about being illustrative (removed "as it appears in the published edition" and "finest opening sentences we have read in a debut of this calibre" superlative); full `prefers-reduced-motion` support.
- **`/catalogue` page**: new server component with `SectionLayout`, page h1 "Catalogue", honest subhead (12 showcase / 340 full / KDP-only), BookShowcase + Fleuron + RecommendationQuiz composition, closing CTA to `/submit`. Clean heading hierarchy (one h1, three h2s owned by child components + CTA). Lint clean, tsc clean, 200 OK.
