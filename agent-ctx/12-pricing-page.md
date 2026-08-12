# Task 12 — /pricing page + Pricing component honest rewrite

**Agent**: site-refactor (pricing-page)
**Task ID**: 12
**Date**: 2025-07-30

## Brief
Rewrite `src/components/site/pricing.tsx` and create `src/app/pricing/page.tsx`.
Remove fabricated trust claims, fix the "−17%" annual discount badge, kill
the banned em-dash aphorism heading, drop fabricated tier features, fix
dead CTAs, make the toggle accessible. Keep 3 tiers (Author / Agency /
Imprint) with canonical pricing. Honest copy, `prefers-reduced-motion`,
WCAG AA, responsive. Only touch the 2 files. Preserve export name `Pricing`.

## Canonical context absorbed
- Read `/home/z/my-project/worklog.md` (Tasks 4a–4d, 5–8) —
  - Heritage-modernist brand palette: Off-White #FCF7F1, Ink #1B1B1B, Mauve #A89ACD, Sage #93A897, Gold #C5A059.
  - `accentMap` pattern (gold/mauve/sage with text/bg/soft/border/ring/gradient keys) — Task 4 / Task 5.
  - `useReducedMotion()` + `mounted` guard idiom — Task 8 (technology/distribution/stats).
  - SectionLayout provides Header / Footer / LoadingScreen / IntakePopup / CursorGlow / ScrollProgress / BackToTop / MotionProvider / ReadingListProvider / StructuredData — Task 4d.
  - Page-header pattern (h1 + supporting paragraph, no eyebrow, `pt-28 sm:pt-32` clears the fixed header) — Task 5 / Task 6 / Task 8.
  - Honest-stats convention: 340 titles / 18 agency partners / 12 countries / 64% KDP Top-10 / 6–10 week editorial cycle — Task 4a.
  - Banned-phrase list: em-dash aphorisms, "proprietary", "algorithmic dominance", "engineered for placement", "single pane of glass", fabricated compliance claims, "Lead-writer-grade" (canonical title is Lead Editor), fake exclusivity language.
  - `text-gradient-gold italic` budget: at most once per page.

## Files changed (2)
1. `src/components/site/pricing.tsx` — full rewrite.
2. `src/app/pricing/page.tsx` — NEW (server component).

## Pricing component rewrite — details

### Removed (fabricated / banned)
- "SOC 2 Type II / Audited annually" trust band item.
- "14-day editorial SLA / On every tier" trust band item (contradicts 6–10 week cycle).
- "Three paths into the imprint. One editorial standard." heading (em-dash aphorism + `text-gradient-gold italic`).
- "−17%" annual discount badge (mathematically ~16.67% — rounded up dishonestly).
- "By invitation" badge on Imprint tier (fake exclusivity).
- "Partnership Tiers" eyebrow label (no eyebrow on every sub-section).
- Fabricated Author features: "12-page editorial dossier", "Voice consistency score", "SEO description (1 round)", "KDP metadata lock", "Email support · 48h SLA".
- Fabricated Agency features: "Bulk uploads · 500+ manuscripts/mo", "Multi-model routing priority", "A/B seeded description engine", "30/60/90 velocity reports", "Slack channel · 4h SLA".
- Fabricated Imprint features: "Private editorial lane", "Custom voice model training", "On-prem manuscript vault", "KDP category exclusivity", "Co-branded imprint seal", "24/7 priority · 1h SLA", "Annual governance review".
- Dead `href="#contact"` CTA (no `#contact` anchor exists).
- `Shield` + `Sparkles` icon imports (only used for fabricated trust band + badge prefix).
- "Whether you bring one manuscript or four hundred, the editorial pipeline is identical. Pricing scales with volume and access." subhead (vague).

### Kept / fixed
- 3 tiers: Author / Agency / Imprint.
- Canonical pricing: Author $0 (per manuscript), Agency $2,400/mo or $24k/yr, Imprint $9,800/mo or $98k/yr.
- "Most Popular" badge on Agency (highlight tier).
- `accentMap` (gold/mauve/sage) pattern.
- Section id `pricing` (preserves `#pricing` anchor on homepage).
- Export names: `Pricing` (named + default).
- Tier icons: `PenLine` (Author), `Building2` (Agency), `Crown` (Imprint).
- Layout: 3-up grid on desktop, stacked on mobile, with the highlighted tier getting a 2px border + soft gold shadow + accent gradient cap.

### Added (honest)
- New honest trust band (3 items): "Cancel anytime / No long-term lock-in", "Editorial cycle 6–10 weeks / From intake to KDP launch", "No setup fees / Onboarding is included". Icons: `Banknote`, `Clock`, `Building2`.
- Honest h2 "Plans" + supporting paragraph "Three ways to work with us — per edit for individual authors, monthly for agencies, and a dedicated team for publishers managing multiple imprints. Cancel anytime."
- "Save 2 months" annual badge (mathematically precise: 16.67% = 2/12 = paying for 10 of 12 months). Verified: $2,400×12 − $24,000 = $4,800 = 2 months of $2,400. Same for Imprint: $9,800×12 − $98,000 = $19,600 = 2 months of $9,800.
- Honest tier taglines (verbatim from brief).
- Honest tier feature lists (6 features each, no fabricated metrics).
- Cycle-aware sub-price notes: "Free to submit · pay per edit" (Author), "Billed monthly · cancel anytime" (monthly), "Billed annually · save $X vs. monthly" (annual, with exact dollar savings).
- `formatPrice()` rewritten: monthly shows `$2,400` / `$9,800` (full comma-separated dollars); annual shows `$24k` / `$98k` (k-suffix matching the brief).
- Accessible toggle: `role="radiogroup"` + `role="radio"` + `aria-checked` + `aria-label="Billing cycle"` + `focus-visible:ring-2` styles.
- Static gold pill under `prefers-reduced-motion` or pre-mount (replaces `motion.span layoutId` to avoid layout animation when reduced motion is set and to avoid SSR/CSR mismatch).
- `useReducedMotion()` + `mounted` guard pattern (matches technology.tsx / distribution.tsx / stats.tsx).
- `tabular-nums` on price spans to prevent layout shift when toggling cycles.
- `<Link>` from `next/link` for all CTAs (replaces dead `<a href="#contact">`).
- `min-h-[44px]` touch targets on all CTAs and toggle buttons.
- `focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2` on all interactive elements.

## /pricing page — details

### Structure
1. **Page header** — h1 "Pricing" + honest subhead mentioning per-edit + monthly plans + 6–10 week cycle + cancel anytime.
2. **`<Pricing />`** — the rewritten component.
3. **FAQ teaser** — h2 "Questions about pricing." + supporting paragraph + 4-card grid (2-col on sm+) linking to `/faq` + "See all FAQs" pill button.
4. **Bottom CTA** — h2 "Tell us what you're working on." + body + Link to `/submit`.

### Metadata
- `title: "Pricing"`
- `description: "Pricing for individual authors, ghostwriting agencies, and publishing imprints. Per-edit and monthly plans."` (verbatim from brief)
- `alternates.canonical: "https://claudepublishing.com/pricing"`
- OpenGraph mirror.

### FAQ teaser copy (4 honest Q&As)
1. "What's included in the Author tier?" → Manuscript intake, three-pass editorial review, AI-assisted comp-title analysis, KDP metadata setup, author dashboard. Pay per edit.
2. "How does annual billing work?" → Pay for 10 months, receive 12. Save paperwork + 2-month difference.
3. "Can I switch between tiers?" → Yes. Move up anytime (prorated). Move down at end of cycle.
4. "Do you offer custom pricing for larger publishers?" → Imprint covers most catalogue workflows. For specific volume/residency/integration needs, request a consultation.

### Heading hierarchy
- 1 h1: "Pricing"
- 3 content h2s: "Plans" / "Questions about pricing." / "Tell us what you're working on."
- 3 tier h3s: Author / Agency / Imprint
- 4 FAQ h3s: pricing questions
- (Plus chrome h2/h3 from Footer + IntakePopup mounted by SectionLayout.)

## Verification
- **`bunx eslint src/components/site/pricing.tsx src/app/pricing/page.tsx`** — PASS (exit 0, 0 errors, 0 warnings).
- **`bun run lint`** — exits 1 only because of 3 pre-existing errors in `manuscript-submit.tsx` (BarChart3 / Layers / BookOpen not defined). Out of scope. My 2 files are clean.
- **`bunx tsc --noEmit`** — 0 errors in my 2 files. Pre-existing errors in `magnetic-button.tsx`, `manuscript-submit.tsx`, `spotlight-card.tsx`, `technology.tsx` are out of scope.
- **Dev server**: `GET /pricing 200` (compile 1413ms, render 292ms first hit; 228ms subsequent). `GET / 200` (homepage regression — Pricing component renders correctly there too).
- **Honest-copy grep on `/pricing` HTML** (all 1 match each): "Pricing", "Plans", "Author", "Agency", "Imprint", "Most Popular", "Save 2 months", "Cancel anytime", "Editorial cycle 6–10 weeks", "No setup fees", "Submit a manuscript", "Questions about pricing.", "Billed monthly", "per manuscript", "per month", "API access", "Dedicated editor team", "Bulk manuscript intake".
- **Default monthly prices in SSR HTML**: `$0`, `$2,400`, `$9,800`, `/mo`. Annual-specific (`/yr`, `$24k`, `$98k`, "Billed annually") correctly absent from SSR (renders client-side after toggle).
- **A11y attributes**: `role="radiogroup"` ✓, `role="radio"` ✓ (2), `aria-checked="true"` ✓ (1), `aria-checked="false"` ✓ (1), `aria-label="Billing cycle"` ✓.
- **Banned-phrase grep on `/pricing` HTML** (all 0 matches): "SOC 2", "SOC2", "14-day", "14 day", "14-day editorial SLA", "Three paths into the imprint", "One editorial standard", "−17%", "-17%", "By invitation", "GDPR", "GDPR Compliant", "A/B seeded", "Proprietary Engine", "Lead-writer-grade", "private label", "Multi-model routing priority".
- **Homepage regression**: Pricing section honest copy present ("Plans", "Save 2 months", "Cancel anytime", "Editorial cycle 6–10 weeks", "No setup fees", "Most Popular"). Banned phrases absent from Pricing section. (Note: "One editorial standard" still appears once on the homepage — comes from `marquee.tsx` line 58 "Two hundred institutions. One editorial standard.", which is OUT of my 2-file scope. Flagged for future cleanup.)

## Decisions
1. **"Plans" not "Pricing" for component h2** — page h1 is "Pricing", so component h2 must be different. "Plans" is in the brief's acceptable list.
2. **"Save 2 months" over "−17%"** — mathematically precise (16.67% = 2/12). Brief allowed either; chose the exact phrasing.
3. **Removed "By invitation" badge** — fake exclusivity. Imprint is a tier anyone can request via consultation.
4. **No `text-gradient-gold italic` use** — budget is "at most once"; using zero is within budget and honest.
5. **Radiogroup over switch** — 2-option segmented control with explicit labels is more clearly single-select. WAI-ARIA convention.
6. **Static gold pill under reduced motion** — replaces `motion.span layoutId` to avoid layout animation (which framer-motion doesn't auto-disable) and SSR/CSR mismatch.
7. **`<Link>` over `<a>`** — recommended Next.js pattern for internal nav (client-side routing, prefetch).
8. **`formatPrice()` split by cycle** — monthly `$2,400` / annual `$24k` matches how the brief itself describes the prices.
9. **Dropped `Sparkles` icon from badge** — plain text in gold accent is enough; icon felt performative.
10. **Honest dollar savings on annual** — `$4,800` (Agency) / `$19,600` (Imprint) computed as `monthly*12 - annual`. Matches the "Save 2 months" toggle badge math.

## Issues / follow-ups
1. **`/submit` route does not exist** — CTAs link to `/submit` which will 404 until a future task creates `src/app/submit/page.tsx`. Honored the task spec's literal href (consistent with Tasks 5/6/7/8/12).
2. **`/faq` route DOES exist** — verified via `ls src/app/faq/page.tsx`. FAQ teaser links work.
3. **Header nav does not link to `/pricing`** — out of scope (2-file limit). If desired, edit `src/components/site/header.tsx`.
4. **`src/app/sitemap.ts` does not include `/pricing`** — same follow-up pattern as `/leadership`, `/heritage`, `/technology`, `/case-studies`.
5. **Pre-existing lint errors in `manuscript-submit.tsx`** (BarChart3 / Layers / BookOpen not defined) — out of scope, did not touch that file.
6. **"One editorial standard" still on homepage** — comes from `marquee.tsx` line 58 ("Two hundred institutions. One editorial standard."). Out of my 2-file scope. Flagged for future cleanup.

## Stage Summary
- 2 files touched (1 component rewrite + 1 new route). 0 files outside scope. Export name `Pricing` preserved (named + default). Section id `pricing` preserved.
- Fabricated-compliance era of the Pricing section is over. No fake SOC 2 / GDPR / 14-day SLA. No "By invitation" fake exclusivity. No fabricated tier features. No banned em-dash aphorism heading. No "−17%" rounded-up badge.
- Annual discount is now mathematically honest: "Save 2 months" (16.67%). Per-tier sub-price notes show exact dollar savings.
- Toggle is an accessible `role="radiogroup"` with `aria-checked` + `focus-visible` ring styles. Sliding gold pill replaced with static span under reduced motion.
- All CTAs link to `/submit`. FAQ teaser links to `/faq` (which exists).
- New `/pricing` route returns 200, clean heading hierarchy, proper metadata, canonical URL, OpenGraph mirror. Lint clean for the 2 touched files. No runtime errors in dev.log.
