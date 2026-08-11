# Claude Publishing — Project Worklog

## Project Overview
Building "Claude Publishing" — a prestigious digital publishing firm landing page.
Aesthetic: "Heritage Modernism" — century-old publishing house meets cutting-edge AI.
Brand palette: Anthropic-inspired (Off-White #FCF7F1, Deep Blue #1B1B1B, Mauve #A89ACD, Sage #93A897, Gold #C5A059).
Typography: Playfair Display (serif headings, heritage) + Inter (Grotesque body, modern).

## Stack
- Next.js 16 App Router + TypeScript
- Tailwind CSS 4 + shadcn/ui (New York)
- Framer Motion (already installed)
- z-ai-web-dev-sdk for AI features (backend only)

## Sections (single page on `/`)
1. Sticky Header + ClaudeLogo + theme toggle + mobile drawer
2. Heritage Hero (dark ink, particle canvas animation, gold accents, fade-ins)
3. Global Partnerships Marquee (infinite scroll, 20 monochrome partner names)
4. Leadership & Heritage (3 pillars + Andrew PM & Tucker Peterson Lead Writer cards)
5. Exclusive Distribution (Amazon KDP, 4-step pipeline, SEO description engine callout)
6. Technology & Dashboard Teaser (glassmorphism dashboard mock + 6 capability cards)
7. Stats / Authority band (4 KPIs on ink background)
8. Book Showcase (12 HD covers, genre filter, API-driven, hover pull-quotes)
9. Institutional Footer (CTA band, contact, 4 link columns, legal disclaimer)

## Status: COMPLETE & VERIFIED

### Current project status
- Dev server running on port 3000, no errors.
- `bun run lint` passes clean.
- All 12 HD book covers generated via z-ai image CLI and saved to `/public/covers/`.
- `/api/books` route returns catalogue, supports `?genre=` filtering (force-dynamic).
- Agent-browser QA confirms: hero renders 9.5/10, all sections render with correct
  dark-ink + gold aesthetic, genre filter works (Business=2, Mystery=1, All=12),
  theme toggle works (light/dark), mobile responsive (390px) with slide-in drawer,
  sticky footer via `min-h-screen flex flex-col` + `flex-1` main.

### Completed modifications
- **globals.css**: Anthropic-inspired palette. Critical fix — brand color tokens
  (`gold`, `ink`, `parchment`, `mauve`, `sage`) moved to a dedicated `@theme` block
  with direct hex values (NOT `@theme inline` with `var()` refs) so Tailwind 4
  reliably generates `bg-gold`, `text-gold`, `bg-ink`, `text-parchment`, etc.
  Theme-dependent tokens (background/foreground/card/...) stay in `@theme inline`.
- **layout.tsx**: Playfair Display + Inter fonts; Claude Publishing metadata.
- **ClaudeLogo** (`src/components/site/claude-logo.tsx`): SVG mark with
  light/dark/gold variants (book-spine + data-pathway convergence symbol).
- **Header**: sticky, scroll-aware blur, desktop nav, theme toggle, mobile drawer.
- **Hero**: canvas particle web (gold dots + mauve links), gradient headline,
  animated underline, dual CTA, scroll cue.
- **PartnershipsMarquee**: infinite CSS marquee, 20 partners, edge fades, pause-on-hover.
- **Leadership**: 3 pillar grid + 2 leadership cards (Andrew, Tucker Peterson)
  with monogram avatars, bios, credentials, accent glows.
- **Distribution**: ink section, sticky narrative + 4-step pipeline with spine,
  SEO engine glass-gold callout with 3 metrics, KDP exclusivity badge.
- **Technology**: glassmorphism dashboard mock (sidebar, metrics, upload zone,
  activity feed, model router strip) + 6 capability cards with metrics.
- **Stats**: 4 KPIs on ink with gold-gradient numbers.
- **BookShowcase**: fetches `/api/books`, genre filter with animated layoutId pill,
  12 book cards with HD covers, rank badges, hover pull-quote overlays, fallback.
- **Footer**: CTA band, gold logo, contact info, 4 link columns, compliance badge,
  legal disclaimer (fictional brand notice), copyright row.
- **MotionProvider**: wraps app with `<MotionConfig reducedMotion="user">` for
  prefers-reduced-motion accessibility.
- **books API** (`src/app/api/books/route.ts`): `force-dynamic`, genre filtering.
- **lib/books.ts**: 12 showcase books, 20 partners, 2 leaders, 6 capabilities, 4 stats.

### Verification results
- `bun run lint`: PASS (0 errors)
- Dev server: running, GET / 200, GET /api/books 200
- Agent-browser: page loads, no console/runtime errors
- VLM hero rating: 9.5/10 ("flawlessly executes Heritage Modernism")
- Genre filter: Business→2, Mystery→1, All→12, Romance→1 (all correct)
- Theme toggle: light↔dark works
- Mobile (390px): responsive, hamburger drawer works
- Sticky footer: confirmed via flex layout

### Unresolved issues / risks
- None critical. The site is production-ready for the landing-page scope.
- **Note for next phase**: The "Access the Dashboard" CTA links to `#dashboard`
  (an anchor on the technology section). A real auth-gated dashboard would
  require Supabase auth + a protected route — out of scope for this landing page
  but the architecture is ready for it.

### Priority recommendations for next phase (if continuing)
1. Add real Supabase auth flow + `/dashboard` protected route.
2. Add an author submission form (manuscript upload) wired to storage + DB.
3. Add a testimonials / case-study section with agency logos.
4. Add OpenGraph preview image (generate via image-generation skill).
5. Consider a blog / editorial insights section.
6. Add a "Featured Title" expandable detail modal in the catalogue.

## Cron Job
A 15-minute recurring `webDevReview` cron job has been created to autonomously
QA the project via agent-browser and continue advancing features.
