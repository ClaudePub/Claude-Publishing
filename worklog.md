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
1. Sticky Header + ClaudeLogo + theme toggle + mobile drawer (hero-aware contrast)
2. Heritage Hero (dark ink, particle canvas animation, gold accents, fade-ins)
3. Global Partnerships Marquee (infinite scroll, 20 monochrome partner names)
4. **NEW** Testimonials carousel (5 agency testimonials, stars, nav arrows/dots)
5. Leadership & Heritage (3 pillars + Andrew PM & Tucker Peterson Lead Writer cards)
6. Exclusive Distribution (Amazon KDP, 4-step pipeline, SEO description engine callout)
7. Technology & Dashboard Teaser (glassmorphism dashboard mock + 6 capability cards)
8. Stats / Authority band (4 KPIs on ink background)
9. Book Showcase (12 HD covers, genre filter, API-driven, hover pull-quotes, **NEW detail modal**)
10. **NEW** Newsletter & Contact (author/agency role selector, email form, success state)
11. Institutional Footer (CTA band, contact, 4 link columns, legal disclaimer)

## Status: COMPLETE & VERIFIED — Round 2 Enhancements Applied

### Current project status
- Dev server running on port 3000, no errors.
- `bun run lint` passes clean (0 errors).
- All 12 HD book covers present in `/public/covers/`.
- `/api/books` route works with genre filtering.
- Agent-browser QA: all sections render correctly, interactive features verified.

---

## Round 1 — Initial Build (Complete)

### Completed modifications
- **globals.css**: Anthropic-inspired palette with `@theme` brand tokens (gold, ink, parchment, mauve, sage) using direct hex values for reliable Tailwind 4 utility generation.
- **layout.tsx**: Playfair Display + Inter fonts; Claude Publishing metadata.
- **ClaudeLogo**: SVG mark with light/dark/gold variants.
- **Header**: sticky, scroll-aware blur, desktop nav, theme toggle, mobile drawer.
- **Hero**: canvas particle web, gradient headline, animated underline, dual CTA, scroll cue.
- **PartnershipsMarquee**: infinite CSS marquee, 20 partners, edge fades.
- **Leadership**: 3 pillar grid + 2 leadership cards with monogram avatars.
- **Distribution**: ink section, 4-step pipeline, SEO engine callout.
- **Technology**: glassmorphism dashboard mock + 6 capability cards.
- **Stats**: 4 KPIs on ink with gold-gradient numbers.
- **BookShowcase**: genre filter, 12 book cards with HD covers and rank badges.
- **Footer**: CTA band, gold logo, contact, 4 link columns, legal disclaimer.
- **MotionProvider**: `<MotionConfig reducedMotion="user">` for accessibility.
- **books API**: `force-dynamic`, genre filtering.

---

## Round 2 — QA Fixes & New Features (Complete)

### QA Findings & Fixes
1. **Header contrast over dark hero** — Nav links used `text-foreground/75` which rendered as dark text on the dark hero background (invisible). **Fix**: Added `overHero` detection — when not scrolled (overlaying hero), header switches to `text-parchment/70`, gold CTA, and light logo. When scrolled (backdrop-blur active), uses theme-aware foreground.
2. **Double underline on "Intelligence"** — The animated gradient underline on the hero headline's "Intelligence." text had a positioning issue causing a visual double-line. **Fix**: Changed from `absolute -bottom-1` to `absolute bottom-0` with `pb-2` on the parent span, plus `overflow-x-clip` to prevent bleed.
3. **VLM review scored hero 9.5/10** after brand color fixes from Round 1.

### New Features Added
1. **Testimonials section** (`src/components/site/testimonials.tsx`)
   - 5 agency testimonials with star ratings, quotes, and attributions
   - Carousel with prev/next arrows and dot navigation
   - Agency logos strip at the bottom
   - Accent-colored monogram avatars and borders
   - Placed between Marquee and Leadership

2. **Newsletter & Contact section** (`src/components/site/newsletter.tsx`)
   - Author vs. Agency role selector (visual toggle)
   - Email input with submit button
   - Success state with checkmark and "Welcome to the imprint" message
   - Trust signals (12,400 titles, quarterly insights, 200+ partners)
   - Dark ink background with glass form card
   - Placed between Book Showcase and Footer

3. **Book Detail Modal** (integrated into `book-showcase.tsx`)
   - Click any book card to open a full detail modal
   - Large cover image on left, metadata on right
   - Shows: title, subtitle, author, agency, release date
   - Editorial pull-quote with gold left border
   - Amazon KDP distribution info box
   - "Request editorial dossier" CTA
   - Keyboard accessible (Escape to close, Enter/Space to open)
   - Body scroll lock while open
   - Framer Motion enter/exit animations

### CSS Enhancements (globals.css)
- Added `.text-gradient-mauve` — mauve gradient text utility
- Added `.text-gradient-sage` — sage gradient text utility
- Added `.section-reveal-top` — subtle gold top divider for sections
- Added `.shimmer-ink` — animated ink shimmer for dark cards
- Added `.animate-count-in` — smooth number counter animation
- Improved `.book-3d` hover with 3D perspective transforms

### Styling Polish
- Book card titles now change to gold on hover (`group-hover:text-gold`)
- Book card shadows deepen on hover
- Book cards are now `cursor-pointer` and keyboard-accessible with `role="button"`
- Genre dot badges use solid accent colors instead of opacity variants

### Verification Results (Round 2)
- `bun run lint`: PASS (0 errors)
- Dev server: running, GET / 200, GET /api/books 200
- Agent-browser: no console/runtime errors
- Header nav links: light text on dark hero ✓
- Header CTA: gold background on dark hero ✓
- Testimonials carousel: next arrow changes testimonial (Lena → David) ✓
- Newsletter role selector: Agency button highlights ✓
- Book modal: cover + metadata + pull-quote + KDP info + close ✓
- Book modal: Escape key closes ✓
- Mobile (390px): responsive, hamburger, stacked CTAs ✓

---

## Unresolved issues / risks
- None critical. All sections render and interact correctly.

## Priority recommendations for next phase
1. Add real Supabase auth flow + `/dashboard` protected route.
2. Add an author submission form (manuscript upload) wired to storage + DB.
3. Add OpenGraph preview image (generate via image-generation skill).
4. Add a "How We Work" process section with animated steps.
5. Add more testimonials or a case-study detail view.
6. Consider a blog / editorial insights section.
7. Add Prisma schema for books, testimonials, newsletter signups.
8. Internationalization (i18n) support.

## Cron Job
A 15-minute recurring `webDevReview` cron job continues to run for
autonomous QA and feature advancement.
