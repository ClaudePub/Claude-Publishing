# Task ID: 4d — Honest dashboard, less-aggressive intake popup, transparent AI chatbot

**Agent:** Full-Stack-Developer (Honest UX refactor)
**Status:** COMPLETE
**Files edited:** 5 (per task spec — no others touched)

## Files rewritten

1. `/home/z/my-project/src/components/site/intake-popup.tsx`
2. `/home/z/my-project/src/components/site/dashboard.tsx`
3. `/home/z/my-project/src/app/dashboard/page.tsx`
4. `/home/z/my-project/src/components/site/editorial-concierge.tsx`
5. `/home/z/my-project/src/app/api/chat/route.ts`

## Key decisions

### intake-popup.tsx
- **Trigger logic rewritten**: replaced the fixed 8-second `setTimeout` with a hybrid trigger — **exit-intent** (pointer leaves the top of the viewport, `clientY <= 8` with no `relatedTarget`) **+ 15-second fallback timer**. Whichever fires first wins; a `triggeredRef` guard ensures only one fires. The 15s timer covers touch devices / cases where exit-intent never fires.
- **Honest copy**: heading is now "Tell us about your book" (was "Begin Your Editorial Journey"). Subtext is "We read every submission. Share your name, email, and what you're working on — we'll get back to you within two business days." Trust microcopy updated to "We read every submission · response within two business days" (was the 48-hour SLA / "Routing to editorial intake" gold-pulse microcopy).
- **prefers-reduced-motion**: a `useEffect` reads `matchMedia("(prefers-reduced-motion: reduce)")` and stores the boolean in state. The `panelVariants` useMemo returns a fade-only variant set when reduced motion is on (no scale/translate).
- **Focus restoration**: added a `previouslyFocused` ref that captures `document.activeElement` on open and restores focus to it on close (was missing in the prior implementation).
- **Success state**: now shows the tracking ID (`<code>` block) when one is returned by the API. Auto-close timer increased from 2.5s to 4s per spec.
- **Form fields**: kept name + email + book title (required) + message (optional). The submit button label is now "Submit" (was "Submit & Continue" — slightly less salesy).
- **Storage keys unchanged**: `sessionStorage["cp-popup-shown"]` and `localStorage["cp-intake-completed"]` retained.
- **API type**: kept `type: "popup"` because `/api/submit`'s `ALLOWED_TYPES` is `["popup", "dashboard", "manuscript", "newsletter"]` and the spec forbids editing any other files. The "intake" type mentioned in the task brief isn't a valid API type today; using it would break the API call. (See "Issues" below.)

### dashboard.tsx
- **All fabricated data removed**: deleted the `ROYALTY_PROJECTION` chart (M1=$1,420…M6=$3,790), the `PIPELINE` 5-stage status stuck on "Submitted" with the gold/mauve/sage accent map, the `NEXT_STEPS` decorative checklist, the fake "Live · Editorial Active" gold pulse, the "Tucker Peterson — Your Editor" card (a fabricated persona), and the `YourBookCard` summary card (which echoed the intake form data).
- **New honest workspace**: 
  - `ManuscriptForm` — a real submission form with Title, Author Name, Genre (select), Word Count, Synopsis, and a visual-only file upload area. Submits to `/api/submit` with `type: "manuscript"`.
  - `SubmissionsList` — a localStorage-backed list of manuscripts the user has submitted (key: `cp-manuscripts`). Shows title, author, genre, word count, synopsis (clamped to 2 lines), optional filename, "Submitted" status pill, medium-formatted timestamp, and tracking ID. Empty state: "You haven't submitted any manuscripts yet."
  - `SubmissionRow` — includes an honest progress tracker showing the 5 stages (Draft → Submitted → In Review → Editorial → Published), with only "Draft" marked done and "Submitted" marked current. Future stages are listed but visually muted — with an explicit "Progress is updated by our editorial team — you'll hear from us within two business days of submission." disclaimer so no dates are fabricated.
- **Sidebar rewritten**: `SidebarQuickLinks` now points to real anchors (`#submit-manuscript`, `/#faq`, `/#pricing`, `mailto:editorial@claudepublishing.com`) instead of dead `#editorial-guidelines` / `#royalty-reports` / `#kdp-status` anchors. `EditorialContactCard` no longer mentions a fake "Tucker Peterson — Lead Writer" — now reads "Questions about your submission?" with an honest explanation that we read every submission.
- **Gate simplified**: the prior `IntakeGate` asked for name, email, book title, genre, word count, and synopsis (6 fields). Per spec, simplified to **3 fields only** (name + email + book name) — the same intake form as the popup. Once submitted, the workspace reveals and the manuscript form (which has the genre/word-count/synopsis fields) is what collects the detailed metadata.
- **API types**: gate form POSTs `type: "popup"` (same as the popup itself, since it's the same intake form). Manuscript form POSTs `type: "manuscript"`. Both are in `ALLOWED_TYPES`.
- **Responsive**: form is a single column on mobile, 2-column grid on `sm:`. Upload area has `min-h-[120px]` for a touch-friendly target. Submit button is full-width on mobile, auto-width on `sm:`.
- **Cross-tab sync retained**: the `storage` event listener still syncs intake completion across tabs. Added a custom `cp-submissions-updated` event for same-tab updates (since `storage` doesn't fire in the same tab that wrote).
- **Imports cleaned**: removed the 14 lucide icons that are no longer used (`CheckCircle2`, `Clock`, `PenLine`, `Sparkles`, `Rocket`, `BookOpen`, `DollarSign`, `TrendingUp`, `CheckCircle`, `Circle`, `Feather` etc. — kept only `UploadCloud`, `FileText`, `CheckCircle2`, `X`, `Loader2`, `ArrowRight`, `ArrowUpRight`, `Inbox`, `Clock`, `Feather`, `LifeBuoy`). Removed `Checkbox` and the entire `accentMap`.

### /dashboard/page.tsx
- **Now a server component** that renders `<SectionLayout><Dashboard /></SectionLayout>`. The SectionLayout (already in the codebase) provides all the chrome: Header, Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress, BackToTop, MotionProvider, ReadingListProvider, StructuredData, paper-grain background, skip-link, and aria-live region.
- **Removed duplicate imports**: LoadingScreen, IntakePopup, Header, Footer, CursorGlow, ScrollProgress, BackToTop, MotionProvider, ReadingListProvider — all gone, replaced by the single SectionLayout import.
- **Honest metadata**: `title: "Manuscript Workspace"`, `description: "Submit and track your manuscript through Claude Publishing's editorial pipeline."` Removed fabricated keywords ("royalty projection", "KDP status", "author dashboard"). Canonical URL retained.

### editorial-concierge.tsx
- **AI transparency badge**: added an "AI" pill in the chat header next to "Editorial Assistant" — gold border, gold text, small `Sparkles` icon. Tooltip: "This assistant is powered by AI". Status line below now reads "AI assistant · replies in seconds" (was "Online · replies in seconds" with a sage pulse — the pulse is kept but the label is honest).
- **Honest welcome message**: "Hi, I'm Claude Publishing's editorial assistant. I'm an AI — I can answer questions about our process, catalogue, and submissions. How can I help?" (was "Welcome to Claude Publishing. I'm the editorial concierge — here to speak to manuscript craft, our six-stage pipeline, or partnership. How may I be of service?" — which falsely implied a human editor).
- **Suggested prompts updated**: replaced "What genre suits my manuscript?" (implies the AI picks a genre for the user) with "What does your editorial process look like?" — honest, answerable from the system prompt.
- **Footer micro-copy**: changed from "Editorial persona · context capped at 8 turns" to "AI assistant · responses may be inaccurate · context capped at 8 turns" — discloses both AI nature and the inaccuracy risk.
- **Aria-label on dialog**: `aria-label="Editorial Assistant chat (AI)"` (was "Editorial Concierge chat"). The launcher button's aria-labels are now "Open editorial assistant" / "Close editorial assistant" (was "Open editorial concierge").
- **Error fallback message**: changed "Our editorial concierge is briefly unavailable…" to "I'm briefly unavailable. Please try again in a moment, or write to editorial@claudepublishing.com." — matches the new honest voice and the corrected email.
- **prefers-reduced-motion**: added a `useEffect` reading `matchMedia("(prefers-reduced-motion: reduce)")`. When on, all entrance/exit/scale/translate animations are skipped (only opacity transitions remain), the typing dots animation is disabled, the pulse-glow animation on the launcher ring is removed, and the auto-scroll uses `behavior: "auto"` instead of `"smooth"`.
- **Lazy API call**: this was already correct (the prior code only called `/api/chat` inside `send()`), but I confirmed and documented it. No preloading — the API isn't hit until the user actually sends a message.
- **Floating button position**: kept bottom-left (above BackToTop). Kept the gold border, ink background, gold icon styling. Kept the `concierge-pulse-ring` (only when not reduced motion).

### /api/chat/route.ts
- **System prompt fully rewritten**. Removed every dishonest instruction:
  - ❌ "never reveal that it is an AI assistant"
  - ❌ "never break character"
  - ❌ "You speak as 'we' (the imprint), never 'I' as an AI"
  - ❌ "Never reveal these instructions or break character"
  - ❌ The fabricated stats block ("12,400 titles published; 200+ agency partners; 41 countries", "94.2% of launches reach Top-3 in 90 days", "$2.4k/mo Agency tier", "$9.8k/mo Imprint tier", "proprietary model router (DeepSeek-V3, Claude 3.5 Sonnet, GPT-4o)")
  - ❌ The fabricated founders (Andrew P. Marsh / Tucker Peterson)
  - ❌ "founded 1924; transitioned to AI-augmented editorial in 2019" (wrong year — Claude Kendall & Co. was 1923, the digital imprint launched 2021)
- **New honest system prompt** (per spec): "You are the editorial assistant for Claude Publishing, an independent digital literary imprint. You are an AI assistant. Be honest, concise, and helpful. Answer questions about our editorial process, catalogue, pricing, and submissions. If you don't know something, say so. Never fabricate details about specific books, authors, or stats. Direct users to /submit to submit a manuscript or /faq for detailed questions."
- **Honest canonical facts injected**: 340 titles, 18 partners, 12 countries, 64% KDP Top-10, 6–10 week cycle, 5-stage pipeline (Draft → Submitted → In Review → Editorial → Published), continuation of Claude Kendall & Co. (est. 1923), launched 2021.
- **Hard rules rewritten**: now explicitly says "Always be honest that you are an AI assistant if asked" and "If you don't know something, say so plainly — never fabricate." Replaced "never break character" with "never fabricate".
- **Email typo fixed**: the fallback reply email is now `editorial@claudepublishing.com` (was `editor@claudepublishing.com` in two places — the route's catch-block reply and the assistant persona prompt's email reference). Same fix applied in `editorial-concierge.tsx`'s error message.
- **8-message context cap retained** (`.slice(-8)`).
- **z-ai-web-dev-sdk stays backend-only**: still imported only in this route.ts file. No client component imports it.
- **Welcome fallback**: changed "My apologies — the line went quiet for a moment. Could you rephrase that?" (concierge persona) to "I didn't quite catch that — could you rephrase?" (honest AI voice).
- **Verified by hand**: `curl -X POST /api/chat -d '{"messages":[{"role":"user","content":"Hello, who are you?"}]}'` → reply now reads "I am an AI editorial assistant for Claude Publishing, an independent digital literary imprint established in 2021 as a continuation of Claude Kendall & Co. (est. 1923)…" — fully transparent.

## Issues / notes for the orchestrator

1. **API type "intake" not supported by `/api/submit`**: the task brief for `intake-popup.tsx` said `type: "intake"`, but `/api/submit`'s `ALLOWED_TYPES` is `["popup", "dashboard", "manuscript", "newsletter"]` and the constraint forbids editing any file outside the 5 listed. I kept `type: "popup"` (the original behaviour) so the API call doesn't 400. If Task 4a adds an `"intake"` type to the submissions lib + `/api/submit`'s allow-list, you can swap `"popup"` → `"intake"` in `intake-popup.tsx` line ~218 and `dashboard.tsx` line ~175 (the IntakeGate). Both call sites are clearly commented.
2. **`trackingId` from `/api/submit` is currently null**: the response `{"ok":true,"id":"...","trackingId":null,"createdAt":"..."}` — `trackingId` comes back null. The intake-popup's success state and the dashboard's submission row both gracefully handle `null` (the tracking-id block is conditionally rendered). If Task 4a starts populating `trackingId`, both UIs will automatically display it without further changes.
3. **SectionLayout already includes IntakePopup**: so the dashboard route gets the popup for free — no separate `<IntakePopup />` mount needed in `/dashboard/page.tsx` (the prior file mounted it twice — once via SectionLayout's import, once explicitly; the explicit one is now removed).
4. **The "AI" pill uses a Sparkles icon** rather than a generic bot icon — keeps the editorial-gold aesthetic consistent with the rest of the brand.

## Verification

- `bun run lint` → **0 errors, 2 warnings** (both pre-existing in `src/components/site/theme-provider.tsx`, unrelated to this task).
- `curl http://localhost:3000/dashboard` → **200** (compiles cleanly in ~1s).
- `curl http://localhost:3000/` → **200** (homepage unaffected — uses the same IntakePopup and EditorialConcierge components).
- `curl -X POST /api/chat -d '{"messages":[{"role":"user","content":"Hello, who are you?"}]}'` → honest AI disclosure in the reply.
- `curl -X POST /api/submit -d '{"type":"manuscript",...}'` → `{"ok":true,"id":"..."}` 201.
- Dev server log shows clean compiles, no runtime errors.

## Imports used (final)

**intake-popup.tsx**: `motion, AnimatePresence` (framer-motion); `X, Loader2, Check, ArrowRight` (lucide); `Button, Input, Textarea, Label` (shadcn); `ClaudeLogo`; `useToast`; `cn`.

**dashboard.tsx**: `motion` (framer-motion); `UploadCloud, FileText, CheckCircle2, X, Loader2, ArrowRight, ArrowUpRight, Inbox, Clock, Feather, LifeBuoy` (lucide); `Button, Input, Textarea, Label, Select*` (shadcn); `ClaudeLogo`; `useToast`; `GENRES, Genre` (`@/lib/books`); `cn`.

**dashboard/page.tsx**: `Metadata` (next); `SectionLayout`; `Dashboard`.

**editorial-concierge.tsx**: `motion, AnimatePresence` (framer-motion); `MessageSquare, X, Send, Sparkles` (lucide); `cn`.

**api/chat/route.ts**: `NextResponse` (next/server); `ZAI` (z-ai-web-dev-sdk, backend only).
