# Task ID: 5 — Case Studies Section

**Agent:** Full-Stack-Developer (Case Studies)
**Status:** COMPLETE
**File created:** `/home/z/my-project/src/components/site/case-studies.tsx`

## What was built
A `"use client"` Case Studies section component for the Claude Publishing landing page — 3 editorial cards showcasing quantified agency results, each with monogram avatar, Challenge/Solution paragraphs, 4 KPI metrics, pull-quote, and a "Read the full case study →" link. Closing CTA band: "Become our next case study." + "Schedule a programme review →" button on `bg-ink` + `.bg-ink-gradient` overlay.

## Case studies encoded
1. **Pacific Ghostwriting** (accent: gold, monogram "PG") — Lena Marchetti
2. **Emerald Ghostwriting** (accent: mauve, monogram "EG") — David Okonkwo
3. **Brooklyn Ghostwriting** (accent: sage, monogram "BG") — Rosa Alvarez

All 4 KPI metrics per case study encoded verbatim from the brief, mapped to Lucide icons (`TrendingUp`/`Clock`/`DollarSign`/`BookOpen`) via a `Record<MetricIcon, LucideIcon>` lookup.

## Verification
- `bunx tsc --noEmit 2>&1 | grep case-studies` → no errors in the new file (6 pre-existing errors in unrelated files: `examples/websocket/*`, `skills/image-edit/*`, `skills/stock-analysis-skill/*`, `src/app/api/books/route.ts`)
- `bun run lint` → clean (0 errors, 0 warnings)
- Dev server healthy: GET / 200, GET /api/books 200, no runtime errors

## Style decisions
- Mirrored the canonical `accentMap` pattern from `leadership.tsx` + `testimonials.tsx`, extended with a static `hoverBorder` key (e.g. `hover:border-gold/40`) so Tailwind 4's scanner can statically extract the class (avoided the `"hover:" + a.border` anti-pattern flagged by Task ID 4).
- Used the `lg:grid-cols-12` split-header pattern from `leadership.tsx` (eyebrow + Playfair headline left in `lg:col-span-7`, supporting paragraph right in `lg:col-span-5`).
- Cards use `editorial-card` hover-lift + `flex flex-col` for equal-height balancing; accent glow corner (`-top-16 -right-16 size-40 blur-2xl opacity-30 → group-hover:opacity-60`) lifted from `leadership.tsx`.
- KPI grid: 2×2 (`grid-cols-2 gap-3`) — works at all card widths (mobile single-col → lg 3-col).
- Section chrome: `id="case-studies"`, `aria-label="Case studies"`, `bg-background` + `parchment-grain` overlay, `section-reveal-top` for the gold top divider.
- Headline "Outcomes, not anecdotes." — "not anecdotes." wrapped in `.text-gradient-gold italic` to match the leadership.tsx emphasis pattern.
- Bottom CTA: separate `rounded-3xl bg-ink text-parchment` card with absolute `bg-ink-gradient` overlay for gold/mauve radial depth; gold pill CTA with `ArrowUpRight` that translates 0.5px up-right on hover.

## Placement recommendation for orchestrator
Between the Awards & Press section (`id="awards"`) and the Pricing section (`id="pricing"`) on `/`, per the Task ID 5 brief.

## Imports
- `framer-motion` `motion`
- `lucide-react`: `TrendingUp`, `Clock`, `DollarSign`, `BookOpen`, `ArrowUpRight`, `Quote`, `type LucideIcon`
- `@/lib/utils`: `cn`
