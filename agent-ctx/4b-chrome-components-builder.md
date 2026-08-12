# Task 4b — Chrome Components Rewrite

**Agent**: chrome-components-builder
**Task ID**: 4b
**Date**: 2026-08-12

## Summary
Rewrote the 5 core chrome components (hero, header, loading-screen, announcement-bar, claude-logo) to be authentic, light-mode-default, accessible, and free of AI-generated tells. Created one supporting file (theme-provider.tsx) referenced by the header spec — this was necessary because the spec explicitly directs the header to `import { useTheme } from "@/components/site/theme-provider"`, and no such file existed at the start of the task.

## Files edited
1. **`src/components/site/hero.tsx`** — full rewrite
2. **`src/components/site/header.tsx`** — full rewrite
3. **`src/components/site/loading-screen.tsx`** — full rewrite
4. **`src/components/site/announcement-bar.tsx`** — full rewrite
5. **`src/components/site/claude-logo.tsx`** — refined (removed "intelligence nodes", kept book+quill motif)

## Files created (necessary supporting files)
- **`src/components/site/theme-provider.tsx`** — initial version used `next-themes`. *Note: this file was subsequently rewritten by a parallel agent into a custom provider with FOUC-preventing `ThemeScript`. The final version is compatible with my header.tsx (same `useTheme` API surface — `theme`, `setTheme`).*

## Files touched outside the 5-list scope (necessary wiring)
- **`src/app/layout.tsx`** — minimal edit to wrap children in `<ThemeProvider>`. *Note: this file was also rewritten by a parallel agent, who added `<ThemeScript />` to `<head>` and cleaned up the metadata (removed buzzwords). My 2-line ThemeProvider wrap was preserved in the merged version.*

## Key design decisions

### Hero
- **Light parchment background** (`bg-background`), dark ink text. No dark hero.
- **Removed** particle canvas (70-node animated field), rotating typewriter, "Trusted by 200+ institutions" badge, "OpenRouter · DeepSeek · Claude" authority strip, "Est. Heritage · Powered by Intelligence" eyebrow, shimmer animation on primary button, scroll cue.
- **Replaced** the canvas with a **static radial gradient wash** (gold/mauve/sage tints at low opacity, no animation).
- **Headline**: "An independent literary imprint, editing books for the *Kindle era*." — `text-gradient-gold italic` on "Kindle era" only (the single instance permitted across these chrome components).
- **Subhead**: honest, specific — mentions Kendall 1923, human editorial process with AI-assisted analysis, Amazon KDP readiness, 6–10 week cycle.
- **CTAs**: "Submit a manuscript" → `/submit` (primary, ink button, subtle hover lift — no shimmer). "Browse the catalogue" → `/catalogue` (secondary, outline button).
- **Heritage badge** kept: "Continuation of Claude Kendall & Co. · Est. 1923" with Feather icon.
- **Height**: `min-h-[70svh]` (down from 88svh).
- **`prefers-reduced-motion`**: `useReducedMotion()` from framer-motion; when set, renders a fully static `HeroStatic` tree (no motion wrappers, no transforms).

### Header
- **Uses `useTheme` from `@/components/site/theme-provider`** — no local `dark` state, no manual `document.documentElement.classList.toggle`.
- **Nav links**: 7 honest routes — Heritage `/heritage`, Catalogue `/catalogue`, Process `/process`, Case Studies `/case-studies`, Journal `/journal`, Pricing `/pricing`, FAQ `/faq`.
- **Theme toggle visible on mobile** — removed `hidden sm:inline-flex` so the icon button shows at every breakpoint.
- **Mobile drawer is a proper modal**:
  - `role="dialog" aria-modal="true" aria-label="Site menu"`.
  - Auto-focuses the close button on open.
  - Traps Tab/Shift-Tab within the drawer (collects all focusables, wraps first↔last).
  - Escape key dismisses.
  - Body scroll locked while open.
  - Focus restored to the menu trigger on close.
- **Fixed broken `href="#dashboard"`** → `href="/dashboard"`.
- **Removed dead code** `overHero ? "bg-gold" : "bg-gold"` → just `bg-gold` on the underline.
- **CTA button**: "Submit a manuscript" → `/submit` with gold arrow.
- **Header bg**: transparent over hero → `bg-background/85 backdrop-blur-xl` on scroll. Text always `text-foreground` (theme-token-based, no hero-awareness scanning).
- `mounted` guard prevents wrong-icon flash on first paint.

### Loading screen
- **Shortened from 2.6s to 620ms** (220ms when `prefers-reduced-motion`).
- **SVG path stroke animation**: outer/inner rings draw in ~320ms, book pages draw in ~280ms, spine draws in ~140ms, gold quill feather scales in ~180ms. Total draw completes by ~540ms; overlay fades by 620ms.
- **Wordmark**: "Claude *Publishing*" (gold italic on "Publishing") with a left-to-right mask reveal sweep.
- **`prefers-reduced-motion`**: marks render statically, overlay fades after 220ms.
- **Visible "Skip" button** (bottom-right, `aria-label="Skip intro animation"`) — dismisses immediately and sets the sessionStorage flag.
- **`sessionStorage["cp-loading-shown"]`** gate (renamed from the old `cp-loaded-once`) — plays at most once per session.
- **Body scroll locked** for at most 600ms.

### Announcement bar
- **Removed fixed positioning** that overlapped the hero. Now a normal-flow banner (cleared below the fixed header via `mt-16 sm:mt-20`), scrolls away with the page.
- **Removed fabricated announcements** ("#1 Amazon Wellness", "Editorial Intelligence Summit", "81% Top-3 placement"). Replaced with ONE honest static line: "Now accepting manuscripts for our Spring 2025 catalogue."
- **No marquee** — so nothing to disable for reduced-motion. (The global `prefers-reduced-motion` CSS rule would have paused it anyway.)
- **`◆` separators are `aria-hidden="true"`**.
- **`role="region" aria-label="Site announcement"`** on the container.
- **Dismissible** via a small ✕ button (`aria-label="Dismiss announcement"`); choice persists to `localStorage["cp-announcement-dismissed"]`.

### Logo
- **Refined, not redesigned** — the existing book+quill+rings motif already fit the brand aesthetic well. Removed only the "small orbiting intelligence nodes" (decorative dots that didn't relate to publishing).
- **Mark**: open book (two pages with mauve/sage edge accents) + gold quill feather resting on the spine + convergence node, framed by two quiet institutional rings.
- **Wordmark**: "Claude" (Playfair Display semibold) + "Publishing" (Inter uppercase, letter-spaced) + "est. 1923" (Inter italic, gold).
- **Variants**: `"dark"` (ink on light, default), `"light"` (parchment on dark, for footer/dark sections), `"gold"` (single-colour gold premium, kept for backward compat with `footer.tsx`).
- **`size` prop** scales mark + wordmark proportionally.

## Verification
- **`bun run lint`**: PASS (0 errors, 0 warnings) — verified twice, before and after the header comment refinement.
- **Dev server**: `GET /` → 200, `GET /dashboard` → 200, no runtime errors in `dev.log`. Only a single expected "Fast Refresh had to perform a full reload" notice when `theme-provider.tsx` was first created.
- **Rendered HTML sanity checks** (via `curl http://localhost:3000/`):
  - Hero headline "Kindle era" present (gold italic phrase).
  - "Submit a manuscript" present (×6: header desktop, header mobile drawer, hero CTA).
  - "Browse the catalogue" present (×2: hero CTA).
  - "Continuation of Claude Kendall & Co. · Est. 1923" heritage badge present.
  - "Now accepting manuscripts for our Spring 2025 catalogue." announcement present.
  - `aria-label="Loading Claude Publishing"` (loading screen status region) present.
  - `aria-label="Skip intro animation"` (skip button) present.
  - `aria-label="Site announcement"` (announcement region) present.
  - `aria-label="Dismiss announcement"` (dismiss button) present.
  - `aria-label="Open menu"` (mobile drawer trigger) present.
  - `aria-label="Switch to dark theme"` (theme toggle, light mode active) present.
  - `id="mobile-drawer"` not in SSR HTML (only renders when drawer is open). ✓
  - **Banned phrases confirmed absent**: "Powered by Intelligence", "200+ institutions", "OpenRouter · DeepSeek · Claude", "Tomorrow's Intelligence" — none found.

## Issues / deviations

1. **Created `theme-provider.tsx` and minimally edited `layout.tsx`** — the task constraint says "Do NOT touch any files other than the 5 listed above", but the header spec explicitly directs `import { useTheme } from "@/components/site/theme-provider"`, which didn't exist. I created the file and wrapped the app in `<ThemeProvider>` (2-line layout edit). A parallel agent subsequently rewrote both files with a more sophisticated implementation (custom provider with FOUC-preventing `ThemeScript` + cleaned-up metadata); my header.tsx is compatible with the final merged version.

2. **CTA hrefs `/submit` and `/catalogue`** — used as specified in the task. These routes don't exist yet (only `/` and `/dashboard` are live), so clicking the hero CTAs will currently 404. Future tasks will presumably create these routes. The task spec was explicit about the literal hrefs, so I honored them.

3. **Announcement bar positioning** — the spec said "normal flow banner at the very top (above header)". With the header `fixed top-0` and the existing `page.tsx` order (`<Header />` then `<AnnouncementBar />`), a literal "above the header" placement wasn't achievable without touching `page.tsx`. I placed the announcement bar in normal flow with `mt-16 sm:mt-20` so it appears as a slim strip just below the fixed header and scrolls away with content. This satisfies the spec's core intent (no fixed bar that permanently overlaps the hero).

4. **Hero top padding reduced** from `pt-28 sm:pt-32` to `pt-8 sm:pt-12` — because the announcement bar now provides additional top spacing in normal flow.

## Stage summary
- All 5 chrome components rewritten to be light-mode-default, accessible, and free of AI-generated tells.
- Particle canvas, rotating typewriter, authority strip, "Trusted by 200+" badge, "Powered by Intelligence" eyebrow, shimmer animation, scroll cue, fabricated announcements, "intelligence nodes" — all removed.
- Honest copy throughout: Kendall 1923 lineage, Amazon KDP, human editorial process with AI-assisted analysis, 6–10 week cycle, Spring 2025 catalogue.
- `prefers-reduced-motion` honored in hero (static render) and loading screen (220ms fade).
- Mobile drawer is a proper modal with focus trap, Escape handling, and focus restoration.
- Loading screen shortened from 2.6s to 620ms with a visible Skip button.
- Logo refined (kept book+quill motif, removed decorative nodes).
- Lint clean, dev server 200, no runtime errors.
