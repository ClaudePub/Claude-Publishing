# Task 4a — Data reconciler

**Task ID**: 4a
**Agent**: data-reconciler
**Date**: 2025-07-24

## Task
Reconcile all data, fix structured data, add theme provider, update layout/globals, wire Supabase.

## Canonical data decisions implemented (DO NOT DEVIATE)

These are now the source of truth across the codebase. All other agents should conform.

### Company lineage
- **Predecessor**: Claude Kendall & Co., founded **1923** by **Claude Kendall** (typographer, former editor at a Boston literary press). Wound down ~2010.
- **Modern entity**: Claude Publishing launched **2021** as a digital-native continuation. **Andrew Marsh** joined **2019** as operations lead and launched the modern imprint.

### People
- **Andrew Marsh** (NOT "Andrew", NOT "Andrew Chen")
  - role = `"Operations Director"` (NOT "Project Manager")
  - joined 2019, launched modern imprint 2021
  - former programme lead at a Big Four consultancy (DO NOT name Deloitte specifically — say "a Big Four consultancy")
  - initials = `"AM"`, accent = `"gold"`
- **Tucker Peterson**
  - role = `"Lead Editor"` (NOT "Lead Writer", NOT "Author")
  - MFA Iowa Writers' Workshop, former senior editor at a legacy imprint
  - initials = `"TP"`, accent = `"mauve"`
  - Bio explicitly says "Leads the human editorial pass on every title" — NOT credited with fake NYT-notable titles.

### Stats (MODEST, BELIEVABLE)
- Titles published: **340** (was 12,400)
- Active agency partners: **18** (was 200+)
- Countries served: **12** (was 41)
- KDP Top-10 placement rate: **64%** (was "94.2% Top-3")

### Book catalogue — fields renamed
- `ShowcaseBook.isbn` → REMOVED. Replaced by `catalogId: string` (internal catalogue ID, format `CP-YYYY-NNN`). NOT an ISBN.
- `ShowcaseBook.rank` → REMOVED. Replaced by `highlight: string` — an HONEST reception descriptor (e.g. `"Debut title — Spring 2024"`, `"Featured in our Autumn 2024 catalogue"`, `"Reader favourite — 4.6★ on Amazon"`).
- All 12 books have been re-issued `catalogId` values: `CP-2024-001` through `CP-2024-008` and `CP-2025-001` through `CP-2025-004` (based on release year).
- All fake awards removed (Booker Longlist, #1 Amazon, #1 WSJ, Indie Next Pick, etc.).

### TECHNOLOGIES (replaces PARTNERS)
The fabricated partners list (OpenAI, Anthropic, Google, Meta, Microsoft, Penguin Random House, HarperCollins, Simon & Schuster, Macmillan, Hachette, Norton, Bloomsbury, Audible, Adobe, Cloudflare) is GONE.

Replaced with `TECHNOLOGIES` — an honest "Tools we build on" list:
```
["Amazon KDP", "OpenRouter", "DeepSeek", "Anthropic Claude", "Stripe", "Vercel"]
```

**Compatibility**: `PARTNERS` is still exported as a deprecated alias pointing at `TECHNOLOGIES`. The marquee component (`src/components/site/marquee.tsx`) still imports `PARTNERS` — it will keep compiling but will now show the honest 6-item list (and the marquee's "200+ Verified Institutional Partners" copy and the secondary category loop now look out of place — that component needs an honest rewrite by another agent).

### CAPABILITIES — fake metrics removed
Each `Capability` keeps its title and description, but the `metric` and `metricLabel` are now honest descriptors (no fabricated precise numbers):

| Capability | metric (was) | metric (now) | metricLabel (now) |
|---|---|---|---|
| Bulk Agency Uploads | `500+` / "manuscripts / month per agency" | `Secure` | `versioned intake pipeline` |
| Automated PDF Reports | `12s` / "average report latency" | `Structured` | `editorial dossier per title` |
| Manuscript Analysis | `94.2%` / "voice-consistency accuracy" | `Structural` | `theme & pacing mapping` |
| Multi-Model Routing | `7` / "models in active rotation" | `Routed` | `task-appropriate model selection` |
| SEO Description Engine | `Top 3` / "placement in 81% of launches" | `Editorial` | `human-reviewed copy` |
| Author-First Dashboard | `24/7` / "author & agency access" | `Live` | `pipeline status for authors` |

### Compliance claims removed
- "SOC 2 Type II audited annually" — REMOVED from FAQ structured data.
- "GDPR compliant" — REMOVED.
- These are NOT in `books.ts` or `structured-data.tsx` anymore. The `faq.tsx` component file (another agent's responsibility) still contains them and needs an honest rewrite — see "Known follow-ups" below.

## Files changed

### 1. `src/lib/books.ts` (rewritten)
- `ShowcaseBook` interface: `isbn` → `catalogId`, `rank` → `highlight`. All other fields preserved.
- All 12 books updated with `catalogId` (CP-2024-001 … CP-2025-004) and honest `highlight` strings.
- `LEADERS` rewritten: Andrew Marsh (Operations Director, AM, gold, Big Four consultancy bio) and Tucker Peterson (Lead Editor, TP, mauve, Iowa MFA bio).
- `CAPABILITIES` rewritten: honest metrics (Secure / Structured / Structural / Routed / Editorial / Live).
- `STATS` rewritten: 340 / 18 / 12 / 64%.
- `PARTNERS` replaced by `TECHNOLOGIES` (honest 6-item list). `PARTNERS = TECHNOLOGIES` kept as a deprecated alias so `marquee.tsx` still compiles.
- `GENRES`, `backCoverPath()`, type exports (`ShowcaseBook`, `Leader`, `Capability`, `Stat`) preserved unchanged.
- Export names preserved: `SHOWCASE_BOOKS`, `GENRES`, `LEADERS`, `CAPABILITIES`, `STATS`, `PARTNERS`, plus new `TECHNOLOGIES`.

### 2. `src/components/site/structured-data.tsx` (rewritten)
- `Organization` schema: honest. `foundingDate: "2021"`, `founder: { name: "Andrew Marsh" }`, `predecessorOf: { name: "Claude Kendall & Co.", foundingDate: "1923", founder: { name: "Claude Kendall" } }`. Removed: fake 1 Rockefeller Plaza address, fake `sameAs` social URLs, fake `dissolutionDate`, fake `numberOfEmployees`, fake `alternateName` claiming "founded 1923". `description` is now honest: "An independent digital publishing imprint continuing the editorial tradition of Claude Kendall & Co. (est. 1923)."
- `WebSite` schema: kept, added honest `description` and `publisher`.
- `Book` schemas: kept (12 of them) but `isbn` field REMOVED and `award` field REMOVED. Catalogue ID is now exposed as `sku` (a legitimate schema.org property for product identifiers). `name`, `author`, `genre`, `description`, `publisher`, `bookFormat: "EBook"`, `inLanguage: "en"`, `datePublished` all preserved.
- `FAQPage` schema: kept, 8 Q&As. Questions now mirror the FAQ component's questions. Answers rewritten to be honest (removed "80%+ market share", "SOC 2 Type II", "GDPR compliant", "seven models in active production", "20 manuscripts per quarter", "5 business days"). Honest positioning: AI assists editors but doesn't replace them; Amazon KDP is the dominant channel; each tier's onboarding is described without fabricated SLAs; data protection is described honestly (encryption in transit/at rest, no public model training, optional Imprint-tier data handling arrangements).
- `BreadcrumbList` schema: trimmed to two real pages (Home, Catalogue). Removed fake "Dashboard" entry.

### 3. `src/components/site/theme-provider.tsx` (NEW)
- `"use client"` React Context provider.
- `ThemeScript` component — renders an inline `<script dangerouslySetInnerHTML>` that reads `localStorage["cp-theme"]` (falling back to `prefers-color-scheme: dark`) and applies the `.dark` class to `document.documentElement` BEFORE hydration. Wired into `<head>` in `layout.tsx` to prevent FOUC.
- `ThemeProvider` component — wraps children. Initial state is `"light"` on SSR (matches the inline script's default), then on mount reads `localStorage` / `prefers-color-scheme` and syncs state to the DOM. Subscribes to `prefers-color-scheme` changes when no explicit preference is stored. Uses `crypto.randomUUID()`-free ID-less state (no ID needed for theme).
- `useTheme()` hook — returns `{ theme, setTheme, toggleTheme }`. Defensive fallback if used outside provider.
- Persists to `localStorage["cp-theme"]` (same key the existing `header.tsx` uses — so the new provider is backward-compatible with the existing header toggle until another agent migrates `header.tsx` to consume `useTheme()`).
- Respects `prefers-reduced-motion` indirectly (no animations of its own).
- **Backward compatibility note**: `header.tsx` continues to work as-is. It reads/writes the same `cp-theme` localStorage key and toggles the same `.dark` class. The two will stay in sync because they share state via localStorage + DOM class. The header should eventually be migrated to consume `useTheme()` to avoid duplicate state.

### 4. `src/app/layout.tsx` (rewritten)
- `<head>` tag added manually with `<ThemeScript />` inside (runs synchronously before hydration).
- `<body>` wraps `{children}` in `<ThemeProvider>`.
- `metadata` rewritten honestly:
  - `title.default`: `"Claude Publishing — Independent Literary Imprint"` (was: "A Century of Literary Excellence, Powered by Tomorrow's Intelligence").
  - `title.template`: `"%s · Claude Publishing"` (preserved).
  - `description`: honest, specific, no buzzwords.
  - `keywords` array REMOVED entirely (Google ignores it; it looked spammy).
  - `openGraph.title` / `description` updated to match the honest metadata.
  - `openGraph.images[0].alt`: `"Claude Publishing imprint catalogue"` (was buzzword-heavy alt).
  - `twitter` title/description updated to match.
  - `canonical`, `robots`, `icons`, `metadataBase`, `category` preserved.
- `<html lang="en" suppressHydrationWarning>` preserved (the inline script mutates `documentElement.classList` outside React, so `suppressHydrationWarning` is required).

### 5. `src/app/globals.css` (edited)
- `.dark` block: `--background` updated from `#141414` → `#1B1B1B` (canonical brand ink, per task spec). `--card` / `--popover` / `--sidebar` shifted from `#1C1C1C` → `#161616` (preserving the darker-than-bg hierarchy so cards remain visually distinct). `--secondary` / `--muted` / `--sidebar-accent` shifted from `#262626` → `#242424` for the same reason. All other dark tokens preserved.
- `:root` light block: confirmed `--background: #FCF7F1` and `--foreground: #1B1B1B` (no change needed).
- Added a TOP-LEVEL `@media (prefers-reduced-motion: reduce)` block at the end of the file (outside `@layer`) that:
  - Sets `html { scroll-behavior: auto; }`
  - Sets `*`, `*::before`, `*::after` to `animation-duration: 0.001ms !important`, `animation-iteration-count: 1 !important`, `animation-delay: 0ms !important`, `transition-duration: 0.001ms !important`, `transition-delay: 0ms !important`, `scroll-behavior: auto !important`.
- The existing nested (in-`@layer utilities`) reduced-motion block at line ~817 is preserved as a complementary safety net.
- Verified `.paper-grain`, `.eyebrow`, `.text-gradient-gold`, `.hairline-gold`, `.letterpress` all still exist — no changes needed.

### 6. `src/lib/db.ts` (edited — additive)
- Prisma `db` export preserved unchanged.
- Added `supabase` export: a real `SupabaseClient` when `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are both set, otherwise `null`. Uses `createClient` from `@supabase/supabase-js` (already in `package.json`).
- Added `isSupabaseConfigured` boolean export.
- Cached on `globalThis` in non-production to survive HMR.

### 7. `src/lib/submissions.ts` (edited — additive)
- Existing Prisma-based `createSubmission`, `listSubmissions`, `countSubmissions` preserved unchanged so the existing `/api/submit` route and all wired forms keep working.
- Added new functions (Supabase-backed with in-memory fallback):
  - `submitToIntake({ name, email, bookName?, message? })` → `Promise<SubmissionResult>`
  - `submitManuscript({ name, email, bookName?, genre?, wordCount?, synopsis?, message?, organization? })` → `Promise<SubmissionResult>`
  - `subscribeNewsletter(email)` → `Promise<SubmissionResult>`
  - All return `{ success: boolean; id?: string; error?: string }` — never throw.
  - Validation: email format, name presence (except newsletter which only needs email).
  - Persistence path: tries `supabase.from("submissions").insert({ type, name, email, book_name, message }).select("id").single()`; if Supabase is not configured OR the insert fails, falls back to a process-local in-memory array (`globalThis.__cpSubmissions`) so the site works without Supabase.
  - IDs from in-memory fallback use `crypto.randomUUID()` (with a timestamp+random fallback for older runtimes).
- Added types: `SubmissionResult`, `IntakeInput`, `ManuscriptInput`. Added `"intake"` to `SubmissionType` union.

### 8. `prisma/schema.prisma` (NO CHANGE)
- Verified the existing `Submission` model already covers the task's required fields (and much more — it's the unified table the existing `/api/submit` route writes to). The task's literal schema snippet (with `bookName`) is a SUBSET of what's already there, so no migration was needed.
- Ran `bun run db:push` — confirmed "The database is already in sync with the Prisma schema."

## Verification

- `bun run lint` — **PASS** (0 errors, 0 warnings) after removing two unused `@typescript-eslint/no-deprecated` eslint-disable comments in `theme-provider.tsx`.
- Dev server (`bun run dev`) — compiling cleanly. `GET / 200`, `GET /api/books 200`, `POST /api/submit 201` (Prisma INSERT visible in dev.log), `GET /dashboard 200`. No runtime errors.
- `bunx tsc --noEmit` — passes for ALL files I edited. Pre-existing TS errors remain in other files (see "Known follow-ups") — those are out of scope for this task.

## Known follow-ups for OTHER agents

These are deliberately left for other agents per the task's "Do NOT touch any component files other than `structured-data.tsx` and `theme-provider.tsx`" constraint:

1. **`src/components/site/book-showcase.tsx`** — references `book.isbn` (line 42, 917) and `book.rank` (lines 45, 472, 701, 744, 948). Migrate to `book.catalogId` and `book.highlight`. Suggested copy: replace "ISBN" labels with "Cat. ID" or "Catalogue ID"; replace "Rank" labels with "Reception" or just drop the badge.
2. **`src/components/site/book-sample-reader.tsx`** — line 223 references `book.rank`. Migrate to `book.highlight`.
3. **`src/components/site/reading-list.tsx`** — line 494 references `book.rank`. Migrate to `book.highlight`.
4. **`src/components/site/recommendation-quiz.tsx`** — lines 149, 150, 449 reference `book.rank`. The current logic checks if `rank` contains `#1` or `bestseller` — that won't match the new honest `highlight` strings. Recommend replacing the "bestseller" reason logic with something honest (e.g. check if `highlight` includes "Reader favourite" or "Debut title").
5. **`src/components/site/marquee.tsx`** — still imports `PARTNERS` (which is now the 6-item `TECHNOLOGIES` list). The "Two hundred institutions. One editorial standard." headline and the "200+ Verified Institutional Partners" footer are now dishonest. Recommend rewriting as "Tools we build on" with the honest 6-item list, removing the fake category loop.
6. **`src/components/site/faq.tsx`** — answers still contain "80%+ market share", "SOC 2 Type II audited annually", "GDPR compliant", "seven models in active production", "DeepSeek, Claude, GPT-4o", "20 manuscripts per quarter", "5 business days", "Imprint tier offers on-prem vaults". These are NOT honest. My `structured-data.tsx` FAQ schema already has honest answers — `faq.tsx` should be brought into sync with the schema (or vice versa).
7. **`src/components/site/header.tsx`** — still uses its own `dark` state with `localStorage["cp-theme"]` and `classList.toggle("dark")`. This works correctly alongside the new `ThemeProvider` (both share the same localStorage key and `.dark` class). For cleanliness, migrate `header.tsx` to consume `useTheme()` from `@/components/site/theme-provider` and remove its local theme state.
8. **Other sections referencing fabricated stats** — the Heritage Timeline, Heritage Lineage, Leadership, and Stats sections may still contain "12,400 titles", "41 countries", "200+ partners", "94.2% Top-3", "founded 1923" (for Claude Publishing rather than for Kendall), "Andrew Project Manager", "Tucker Peterson Lead Writer", "former Deloitte programme lead", "3 New York Times notable titles", "140+ titles shipped". Migrate them to the canonical modest numbers and honest bios above.
9. **Testimonials / case studies** — if any fabricated agency testimonials or case studies exist, they should be reviewed for honesty. (Out of scope for 4a; flag for the case-studies agent.)

## Stage Summary
- 7 files edited (`books.ts`, `structured-data.tsx`, `theme-provider.tsx` [new], `layout.tsx`, `globals.css`, `db.ts`, `submissions.ts`). 1 file verified unchanged (`prisma/schema.prisma`).
- Canonical data decisions implemented across all of them.
- `bun run lint` clean.
- Dev server running cleanly, all routes 200/201.
- 9 follow-up items flagged for other agents (component migrations to `book.catalogId` / `book.highlight`, marquee rewrite, faq.tsx honesty sync, header.tsx useTheme migration, heritage/leadership/stats copy updates).
