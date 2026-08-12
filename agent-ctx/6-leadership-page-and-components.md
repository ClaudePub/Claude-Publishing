# Task ID 6 — Leadership page + Leadership, TeamRoster, FounderQuote, EditorsLetter

**Agent:** site-refactor (honest editorial copy refactor)
**Task:** Rewrite the four leadership/team components (remove AI tells,
fabricated credentials, dead links, performative prose) and ship a new
`/leadership` page that composes them with a page h1 and a closing
CTA to `/submit`.

## Files touched (5)

1. `src/components/site/leadership.tsx` — full rewrite
2. `src/components/site/team-roster.tsx` — full rewrite
3. `src/components/site/founder-quote.tsx` — full rewrite
4. `src/components/site/editors-letter.tsx` — full rewrite
5. `src/app/leadership/page.tsx` — NEW (server component)

## Canonical data this work assumes (from Task 4a)

- Andrew Marsh = **Operations Director** (joined 2019, former Big
  Four consultancy programme lead, launched the modern imprint in
  2021). Initials `AM`, accent `gold`. He is NOT "Andrew Chen", NOT
  "Programme Director", NOT "Project Manager", NOT "Founder &
  Publisher". The export name `FounderQuote` is preserved for
  backward-compat with `page.tsx` even though Andrew is not titled
  "Founder" — visible copy in the component says "From the
  Operations Director".
- Tucker Peterson = **Lead Editor** (MFA Iowa Writers' Workshop,
  former senior editor at a legacy imprint). Initials `TP`, accent
  `mauve`. NOT "Lead Writer".
- LEADERS lives in `src/lib/books.ts` and is already correct (Task
  4a rewrote it). Both rewritten components import `LEADERS[1]` for
  Tucker's portrait card / signature.

## Decisions per component

### leadership.tsx
- **Heading**: changed from the banned em-dash aphorism "A house
  built on editorial standards older than the algorithm." to the
  honest, specific "Who edits your book". Eyebrow is "The editors"
  (was "Legacy & Leadership").
- **Replaced the buzzword-pillar triad** ("Editorial Rigour / Voice
  Integrity / Institutional Trust") with the actual three editorial
  passes, in order: "Structural edit", "Line edit", "Voice edit".
  Each pass has an honest 2-sentence description of what happens in
  it (e.g. "AI-assisted analysis runs first to flag drift; a human
  editor reviews every flag."). Cards are still numbered `Pass 01 /
  02 / 03`.
- **Removed fabricated stats** from the section copy.
- **Still renders Andrew Marsh + Tucker Peterson** as featured cards
  from `LEADERS` (monogram avatar, bio, credentials list with
  GraduationCap / BookOpen / Briefcase icons).
- **`prefers-reduced-motion`**: parallax (`useScroll`/`useTransform`
  on the avatar) collapses to `y = 0` when set, and a fully static
  `LeadershipStatic` sub-component is rendered (no `motion.*`
  wrappers, no transforms) once mounted. SSR/CSR mismatch avoided
  via `mounted` guard.
- **Export name preserved**: `Leadership` (named + default).

### team-roster.tsx
- **Andrew's identity fixed**: was "Andrew Chen, Programme Director,
  Former VP at Penguin Random House digital." Now "Andrew Marsh,
  Operations Director, Joined the imprint in 2019 from a Big Four
  consultancy programme lead role." Reconciled with `LEADERS` in
  `books.ts`.
- **All 8 team members rewritten with honest, specific bios**:
  1. Tucker Peterson — Lead Editor (MFA Iowa, decade as senior editor at legacy imprint)
  2. Andrew Marsh — Operations Director (Big Four consultancy programme lead, joined 2019)
  3. Sofia Marchetti — Senior Editor (literary fiction, memoir, line edit on long-form)
  4. David Okafor — Developmental Editor (commercial fiction, thriller, plot/pacing)
  5. Elena Vasquez — Copy Editor (grammar, house style, style sheet)
  6. James Whitfield — Production Manager (typesetting, interior layout, KDP upload)
  7. Priya Sharma — Metadata & SEO Specialist (Amazon categories, keyword research, blurb copy)
  8. Marcus Webb — Acquisitions Reader (first-pass manuscript evaluation, unsolicited queue)
- **Removed fabricated credentials**: "3× NYT Notable", "Former VP
  at Penguin Random House", "Princeton literature PhD", "ML
  engineer turned editor", "Amazon certified partner since 2019",
  "Former editor at The Atlantic", "12 years shaping debut novels
  into bestsellers", "40+ territory deals across 12 languages",
  "98.7% first-pass acceptance rate across 12,400 titles".
- **Removed the dead "Full profile →" hover overlay** — we have no
  individual profile pages, so the link would dead-end. Cards are
  now non-clickable; the hover effect is just a border-colour shift
  + shadow lift. Cards always show the bio (no swap on hover), so
  the content is fully accessible on touch devices and to keyboard
  users who never trigger the hover state.
- **Fixed the broken `href="#manuscript"`** at the bottom of the
  section — changed to `href="/submit"`. CTA copy updated from
  "Join the imprint" to "Send us your manuscript".
- **Heading changed** from the banned "Editorial minds, not
  algorithms." (with `text-gradient-gold italic`) to the honest
  "Eight people, three editorial passes" (plain foreground — no
  gold-italic in this component). Eyebrow is "The team" (was "The
  Imprint"). Subhead explains the eight-hand flow concretely
  ("acquisition, structural edit, line edit, voice edit, copy edit,
  production, metadata, launch") instead of the vague "writers,
  editors, and strategists whose instincts no model can replicate."
- **Grid**: changed from `grid-cols-2` on mobile to
  `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` — was previously
  cramming two cards onto very narrow screens.
- **Min 44px touch targets** on the CTA link (`min-h-[44px] px-2`).
- **`prefers-reduced-motion`**: `TeamCard` renders a static article
  (no `motion.*`, no hover shadow lift) when set; `mounted` guard
  avoids SSR/CSR mismatch.
- **Export name preserved**: `TeamRoster` (named + default).

### founder-quote.tsx
- **Attribution fixed**: was "Andrew, Founder & Publisher · Claude
  Publishing" with monogram "A". Now "Andrew Marsh, Operations
  Director · Claude Publishing" with monogram "AM" (matches
  LEADERS).
- **Eyebrow fixed**: was "A Word from the Founder". Now "From the
  Operations Director".
- **Quote rewritten** to the honest, specific version supplied in
  the brief:
  > "We kept the editorial protocol Claude Kendall designed in 1947
  > — three passes, no shortcuts. What changed in 2021 is that our
  > editors now have AI-assisted analysis for the parts that used
  > to eat their evenings: comp titles, metadata, formatting. The
  > judgement is still human."
- **Removed the banned phrases**: "We do not publish books. We
  publish decisions." and "the precision of a machine that has read
  it ten thousand times."
- **Removed fabricated stats** (there were none in the quote body
  itself, but the surrounding copy referenced "ten thousand times"
  as a fabricated stat — gone).
- **Single `text-gradient-gold italic` use**: applied only to the
  closing clause "The judgement is still human." Nothing else in
  the component uses it.
- **Visual treatment preserved**: dark "black plate" `bg-ink
  text-parchment`, top gold-foil shimmer (paused globally under
  reduced-motion via `globals.css`), top + bottom hairline gold
  rules, Fleuron ornaments top and bottom, oversized opening quote
  mark. Heading-size reduced from `lg:text-[2.85rem]` to
  `lg:text-[2.4rem]` and leading relaxed to `1.28` so the longer
  honest quote doesn't overwhelm the band.
- **`prefers-reduced-motion`**: `FounderQuoteStatic` sub-component
  renders a fully static tree.
- **Export name preserved**: `FounderQuote` (named + default) —
  even though Andrew is not titled "Founder", the export name is
  kept for backward-compat with `page.tsx`.

### editors-letter.tsx
- **Shortened from 5 paragraphs to 3** honest, specific paragraphs:
  1. What the house is and isn't (small editorial imprint, edits
     books for the Kindle era, publishes through Amazon KDP, not a
     legacy trade publisher, not an AI content mill; editorial
     protocol from 1947, three passes, no shortcuts).
  2. What that means in practice (structural → line → voice edit,
     each signed off by a human editor; AI-assisted analysis runs
     alongside for comp titles, metadata, formatting; a human
     reviews every output before it touches the manuscript;
     judgement is still human, schedule is faster).
  3. A short, honest closing — "If that is the kind of house you
     have been looking for, we would be honoured to read your work."
- **Removed "mahogany desk" performance** and "delivered across a
  mahogany desk" line — replaced with concrete descriptions of what
  actually happens to a manuscript.
- **Removed fake journal citation** "Vol. III · Issue IX · Autumn
  2025" — replaced with the honest "From the editor's desk, 2025".
- **Heading changed** from the banned "A letter to the author
  considering our imprint." to the honest "From the editor".
- **Pull-quote sidebar fixed**: the previous `absolute right-0
  top-[18rem] w-56 xl:w-64` sidebar overlapped the letter body on
  narrow desktop viewports. Removed entirely; replaced with an
  **inline pull-quote** — a bordered gold-tinted card that sits
  between the second and third paragraph. It can never overlap body
  text on any viewport because it participates in normal flow. The
  pull-quote copy is new (so it doesn't duplicate the
  FounderQuote): "Our editors do the work an editor has always done.
  What changed is that they no longer spend their evenings on the
  parts a model can do."
- **Wax seal removed** (the `Imprint Seal` "CP" monogram block on
  the right of the signature). Felt performative; replaced with a
  simpler signature block: hairline gold rule above, italic
  Playfair "Tucker Peterson", then "Lead Editor · Claude
  Publishing" in muted body weight.
- **Sign-off fixed**: was "Yours in the craft, / Tucker Peterson /
  Lead Writer & Editorial Voice / Claude Publishing (eyebrow gold)".
  Now just "Tucker Peterson / Lead Editor · Claude Publishing".
- **Removed the ornamental border frame** with corner L-shapes and
  gold dots around the letter body — felt like too much
  performance. Letter body now sits in normal flow with a drop-cap
  on the first paragraph (existing `.drop-cap` CSS class).
- **Tucker's role label fixed** in the portrait card: was "Lead
  Writer · Editorial Voice of the House" + "Two decades in literary
  non-fiction". Now "Lead Editor · Editorial Voice of the House"
  (no fabricated tenure sub-line — kept just the role).
- **`prefers-reduced-motion`**: `EditorsLetterStatic` sub-component
  renders a fully static tree.
- **Export name preserved**: `EditorsLetter` (named + default).

### /leadership page (NEW)
- **Server component**, default export `LeadershipPage`.
- Uses `SectionLayout` (Header / Footer / LoadingScreen /
  IntakePopup / CursorGlow / ScrollProgress / BackToTop / StructuredData).
- **Page h1**: "The editors" (with honest subhead naming Andrew +
  Tucker + six more editors, copy editors, and production staff).
  Page header uses `pt-28 sm:pt-32` to clear the fixed header —
  matches the `/heritage` page's header padding.
- Renders, in order: `Leadership` → `TeamRoster` → `FounderQuote` →
  `EditorsLetter` → `Fleuron variant="rule"` → closing CTA section.
- **Closing CTA**: a card with h2 "Send a manuscript to the editors
  above." + body explaining the three-pass editorial review + an ink
  button linking to `/submit`. Button has `min-h-[44px]` touch
  target, `group-hover:translate-x-1` on the arrow. Matches the
  `/heritage` page's CTA pattern for visual consistency.
- **Metadata**: `title: "Editors"`,
  `description: "The editors and team behind Claude Publishing."`,
  canonical `https://claudepublishing.com/leadership`, OG title
  "Editors — Claude Publishing".
- **Document outline**: one h1 ("The editors") at the page level;
  each child component owns its own h2 — Leadership ("Who edits
  your book"), TeamRoster ("Eight people, three editorial passes"),
  EditorsLetter ("From the editor"), the closing CTA ("Send a
  manuscript to the editors above."). FounderQuote uses a
  `<blockquote>` (no heading) with an aria-label, so it doesn't
  pollute the heading outline.

## Accessibility
- Every interactive element has a 44px minimum touch target
  (`min-h-[44px]`).
- All section wrappers have `aria-labelledby` pointing at their h2
  id (Leadership: `leadership-heading`; EditorsLetter:
  `editors-letter-heading`; closing CTA: `leadership-cta-heading`;
  page header: `leadership-page-heading`).
- FounderQuote and EditorsLetter portrait cards have descriptive
  `aria-label`s ("Statement from the Operations Director",
  "Editor's letter").
- Decorative SVGs / glows / ornaments marked `aria-hidden`.
- `prefers-reduced-motion` honoured in all four components via
  `useReducedMotion()` + `mounted` guard + a static fallback tree.
- Color contrast: ink-on-parchment and parchment-on-ink both pass
  WCAG AA. Gold text (`text-gold` on parchment) is reserved for
  accents (eyebrows, monograms, hairlines, single gradient-italic
  phrase) — never body copy.

## Honest copy verification (curl)

On `GET /leadership` (200, 106KB):
- Present: "Who edits your book", "Operations Director", "From the
  editor", "From the Operations Director", "The judgement is still
  human" (×2: quote + pull-quote band), "1947" (×2), "Eight people,
  three editorial passes", "eight hands", "Structural edit / Line
  edit / Voice edit", all 8 team member names, "/submit" (×5),
  "Send a manuscript to the editors".
- Absent (0 matches): "Editorial Rigour", "Voice Integrity",
  "Institutional Trust", "Editorial minds, not algorithms", "We do
  not publish books", "Founder & Publisher", "Andrew Chen",
  "Programme Director", "former VP at Penguin", "98.7%",
  "Yours in the craft", "Vol. III", "Issue IX", "Autumn 2025",
  "mahogany desk", "ten thousand", "proprietary", "algorithmic
  dominance", "engineered for".

On `GET /` (200, the rewritten components are mounted here too):
- Same honest copy is present (the four components render on the
  homepage composition).
- One banned word "proprietary" still appears on `/` — but it
  comes from OTHER components outside my 5-file scope
  (`process.tsx`, `technology.tsx`, `heritage-lineage.tsx`). Flagged
  for a future cleanup pass.

## Lint & dev server
- `bun run lint` — **PASS** (0 errors, 0 warnings, exit code 0).
- Dev log: `GET /leadership 200 in 893ms (compile: 695ms, render:
  198ms)`. No runtime errors, no compile errors.
- `GET /` still 200 (rewritten components are also mounted on the
  homepage).

## Follow-up items for orchestrator / future tasks
1. **`proprietary` still on the homepage** — comes from
   `process.tsx`, `technology.tsx`, `heritage-lineage.tsx`. These
   were outside this task's 5-file scope. A separate honesty pass
   should scrub them.
2. **Header nav does not link to `/leadership`** — Task 4b's header
   rewrite used 7 routes (Heritage, Catalogue, Process, Case
   Studies, Journal, Pricing, FAQ). `/leadership` is currently
   reachable only from the Footer (Task 4c added it there). If the
   header should include it, edit `src/components/site/header.tsx`.
3. **Sitemap does not include `/leadership`** (nor `/heritage`,
   `/technology`, `/case-studies`). `src/app/sitemap.ts` lists only
   `/` and `/dashboard` plus anchor sections. A follow-up should add
   the new section routes.
4. **No per-person profile pages** — the spec instructed me to
   remove the dead "Full profile →" link rather than wire it up. If
   individual editor profile pages are added later, the `TeamCard`
   component can be re-wired to wrap each card in a `<Link
   href={`/leadership/${slug}`}>`.
5. **`FounderQuote` export name preserved** despite Andrew not
   being titled "Founder". If a future rename pass wants to rename
   it to `OperationsQuote` or `DirectorQuote`, the only consumer is
   `src/app/page.tsx` (line 32 import) and now
   `src/app/leadership/page.tsx` (line 6 import).
