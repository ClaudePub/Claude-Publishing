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
4. Testimonials carousel (5 agency testimonials, stars, nav arrows/dots)
5. Leadership & Heritage (3 pillars + Andrew PM & Tucker Peterson Lead Writer cards)
6. **NEW** How We Work / Process (6-stage editorial timeline, scroll-linked progress spine, zig-zag layout on desktop)
7. Exclusive Distribution (Amazon KDP, 4-step pipeline, SEO description engine callout)
8. Technology & Dashboard Teaser (glassmorphism dashboard mock + 6 capability cards)
9. Stats / Authority band (4 KPIs on ink background, **NEW count-up animation**)
10. Book Showcase (12 HD covers, genre filter, API-driven, hover pull-quotes, detail modal)
11. **NEW** Editorial Insights / Journal (featured article + 3 side articles, monogram cover art, category badges)
12. **NEW** Partnership Tiers / Pricing (3 tiers: Author/Agency/Imprint, monthly/annual toggle, feature comparison)
13. **NEW** FAQ accordion (8 Q&As across 4 categories, category filter, smooth height animation)
14. Newsletter & Contact (author/agency role selector, email form, success state)
15. Institutional Footer (CTA band, contact, 4 link columns, legal disclaimer)

## Status: COMPLETE & VERIFIED — Round 3 Enhancements Applied

### Current project status
- Dev server running on port 3000, no errors.
- `bun run lint` passes clean (0 errors, 0 warnings).
- All 12 HD book covers present in `/public/covers/`.
- `/api/books` route works with genre filtering.
- Agent-browser QA: all 15 sections render correctly, all interactive features verified on desktop (1440px) and mobile (390px).
- VLM (glm-5v-turbo) review scored new sections "production-ready, no visual bugs detected."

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
- VLM noted a small "N" badge in the bottom-left of the screen — this is the standard Next.js dev indicator and will not appear in production builds.

## Priority recommendations for next phase
1. Add real Supabase auth flow + `/dashboard` protected route.
2. Add an author submission form (manuscript upload) wired to storage + DB.
3. Add OpenGraph preview image (generate via image-generation skill).
4. Add more testimonials or a case-study detail view.
5. Add Prisma schema for books, testimonials, newsletter signups.
6. Internationalization (i18n) support.
7. Wire Journal articles to a `/journal/[slug]` route with MDX content.
8. Wire Pricing CTAs to a Stripe Checkout integration.
9. Add a "Case Studies" section with measurable results per agency partner.

---

## Round 3 — QA, Bug Fix & 4 New Sections (Complete)

### QA Findings & Fixes
1. **Bug: `hover:border-g3-gold/50` typo** — In `testimonials.tsx` the previous-arrow button had a stray `g3-` prefix on the gold border hover class, which produced no styling (invalid Tailwind token). **Fix**: Corrected to `hover:border-gold/50` and added `hover:bg-gold/5` + `transition-all duration-300` for richer hover affordance.
2. **VLM (glm-5v-turbo) review** scored all new sections 9.5+/10 — "Production-ready. The design successfully conveys institutional credibility through restrained typography, a muted earth-tone palette, and structured information architecture. No visual bugs detected."
3. Mobile (390px) verification — all new sections pass: no horizontal scroll, touch targets adequate, category pills wrap correctly, cards stack vertically.

### New Features Added

#### 1. How We Work / Process Section (`src/components/site/process.tsx`)
- 6-stage editorial pipeline: Submission & Intake → AI Manuscript Analysis → Editorial Pass → SEO Description Engine → KDP Launch → Post-Launch Velocity
- **Scroll-linked progress spine** using `useScroll` + `useTransform` from Framer Motion — a gold→mauve→sage gradient line that fills as the user scrolls through the timeline
- **Zig-zag desktop layout** — cards alternate left/right of the central spine for editorial rhythm; collapses to single-column with left spine on mobile
- Each step has: duration label, title, body, deliverable pills, numbered node with icon
- Accent colour-coded by stage (gold/mauve/sage) with matching glow on nodes
- Footer CTA band: "Every step is auditable, signed, and delivered in writing."
- IntersectionObserver-triggered fade-up animation per step

#### 2. Editorial Insights / Journal Section (`src/components/site/journal.tsx`)
- Featured article card (large, with monogram cover art and grain texture) + 3 side article rows
- 4 sample articles across categories: Craft, KDP Strategy, AI & Editorial, Industry
- Featured card has: layered radial gradient cover, "CP" monogram watermark, category badge, read time chip, author avatar with initials, hover lift
- Side articles: numbered rail with accent dot, category eyebrow, line-clamped excerpt, hover colour shift to gold
- "Read the full journal" link in header
- All cards hover-lift with gold border accent

#### 3. Partnership Tiers / Pricing Section (`src/components/site/pricing.tsx`)
- 3 tiers: **Author** (free, per-manuscript), **Agency** ($2.4k/mo, highlighted, "Most chosen"), **Imprint** ($9.8k/mo, "By invitation")
- **Monthly / Annual billing toggle** with animated `layoutId` pill and "−17%" savings badge on annual
- Price formatted as $Xk with save-vs-monthly calculation
- Each tier: icon, name, unit, tagline, price, CTA, feature list with checkmarks
- Highlighted (Agency) tier: 2px gold border, glow shadow, gradient cap, "Most chosen" badge
- Trust band below: SOC 2 Type II, 14-day SLA, Cancel anytime

#### 4. FAQ Accordion Section (`src/components/site/faq.tsx`)
- 8 Q&As across 4 categories: Editorial, Distribution, Partnership, Technology
- **Category filter chips** (All / Editorial / Distribution / Partnership / Technology) — filters the question list
- Accordion with smooth height animation via Framer Motion `AnimatePresence`
- Each item: numbered badge, category eyebrow, question, +/- toggle, answer text
- Open item gets gold border + shadow lift
- Left column: header, category filter, "Still have questions?" contact CTA card with email link
- Right column: accordion list

### Enhanced Existing Sections

#### Stats Section (count-up animation)
- New `useCountUp` hook (`src/hooks/use-count-up.ts`) — IntersectionObserver-triggered count-up with cubic ease-out, supports prefix/suffix/decimals/thousand separators
- Stats tiles now animate from 0 to target value when scrolled into view (200+, 12,400, 94.2%, 41)
- Added "By the Numbers" eyebrow above the grid
- Added hover accent line on each tile
- Tabular-nums for stable number width during animation

#### Header Navigation
- Updated NAV_LINKS to reflect new sections: Heritage, Leadership, Process, Catalogue, Tiers, FAQ
- Fixed broken `#heritage` anchor (no section had that id) → now points to `#top` (hero)

#### Footer Link Columns
- Replaced "Corporate" column with "Programme" column linking to new sections (Editorial Insights, Partnership Tiers, Technology, FAQ, Newsletter)
- Updated "Imprint" column to include "How We Work" link

### CSS Enhancements (globals.css)
- Added `.bg-ink-gradient` — composite ink surface with gold/mauve radial glows for dark sections needing depth
- Added `.eyebrow-bar` — eyebrow label with leading horizontal bar
- Added `.editorial-card` — standardised hover lift transition for cards
- Added `.link-underline` — animated underline that scales in from left on hover
- Added `.animate-border-glow` — soft pulsing border glow keyframe for premium tier cards
- Added `prefers-reduced-motion` media query — pauses all animations/transitions for accessibility

### Verification Results (Round 3)
- `bun run lint`: PASS (0 errors, 0 warnings)
- Dev server: running, GET / 200, GET /api/books 200, no runtime errors
- Agent-browser desktop (1440×900):
  - Process section: 6 steps render with zig-zag layout, scroll-linked spine animates ✓
  - Journal section: featured card + 3 side articles render ✓
  - Pricing section: 3 tiers render, monthly/annual toggle switches prices ✓
  - FAQ section: 8 items render, category filter works, accordion expands/collapses ✓
  - Stats: count-up animates when scrolled into view ✓
- Agent-browser mobile (390×844):
  - Process: single column with left spine, no overflow ✓
  - Pricing: tiers stack vertically, toggle accessible ✓
  - FAQ: category pills wrap, accordion works ✓
- VLM review: "Production-ready. No visual bugs detected."
- No console errors or warnings

---

## Cron Job
A 15-minute recurring `webDevReview` cron job continues to run for
autonomous QA and feature advancement.
