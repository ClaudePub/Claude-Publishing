# Task ID: 7 — Manuscript Submission Section

**Agent:** Full-Stack-Developer (Manuscript Submission)
**Status:** COMPLETE
**File created:** `/home/z/my-project/src/components/site/manuscript-submit.tsx`

## What was built
A `"use client"` Manuscript Submission multi-step form section for the Claude Publishing landing page — a 4-step wizard (Author & Agency → Manuscript Details → File → Review & Submit) rendered inside a single parchment card with a 4-circle progress indicator above. On submit the card collapses into a centered success state with a gold checkmark, generated tracking ID, copy-to-clipboard button, and a reset link.

## Form structure
- **Step 1 — Author & Agency:** name (required) + email (required, regex-validated) + 3 radio cards (Author/Agent/Imprint editor with Lucide `User`/`Briefcase`/`Building2` icons, single-select, native radio inputs sr-only with styled `<label>` cards) + organization (optional).
- **Step 2 — Manuscript Details:** working title (required) + genre select (from `GENRES`, filtered to exclude "All", required) + word count number input with live "≈ X pages" hint (250 wpp) + one-line pitch textarea (maxLength 280, live counter that turns destructive when over).
- **Step 3 — Manuscript File:** dashed-border drop zone with full drag-and-drop (click-to-browse + drag-drop), accepts `.pdf,.doc,.docx,.txt,.epub`, max 25MB, shows file name + size + Remove button when selected. Synopsis textarea (maxLength 1000, live counter). Optional referral select with 5 options.
- **Step 4 — Review & Submit:** Three `SummaryGroup` cards (Author & Agency / Manuscript Details / File & Notes) each with Edit link that jumps back to that step. Rights confirmation checkbox (required) with `data-[state=checked]:bg-gold` styling.
- **Success state:** Replaces form card. Gold circular checkmark (`bg-gold/15 ring-4 ring-gold/20` + Lucide `Check`), Playfair headline "Your submission is in our inbox.", muted body paragraph, monospaced tracking ID `CP-YYYY-MM-DD-XXXX` generated client-side, "Save tracking ID" button (clipboard + `useToast`), "Submit another manuscript" reset link.

## Key design decisions
- Used shadcn `Input`/`Textarea`/`Select`/`Checkbox`/`Label` primitives with `className` overrides (`h-auto px-3.5 py-2.5 text-sm focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/20`) to match the editorial gold-on-parchment aesthetic — the shadcn default `--ring` token is already gold so the focus rings stay on-brand.
- Used `useToast` hook from `@/hooks/use-toast` (not sonner) for the copy-to-clipboard toast, since `layout.tsx` mounts `<Toaster />` from that hook.
- Progress indicator: semantic `<ol>` with `aria-current="step"` on active item; on desktop, a CSS-grid `auto 1fr auto 1fr auto 1fr auto` layout places 4 circle `<button>`s and 3 connector `<li aria-hidden>` line segments. Connector lines animate `w-0 → w-full bg-gold` when `step + 1 <= activeStep`. On mobile: collapses to "Step X of 4" eyebrow + thin gold `motion.div` progress bar that fills `((activeStep - 1) / 3) * 100`%.
- Step transitions: `AnimatePresence mode="wait" custom={direction}` with direction-aware variants (forward = slide left + fade, back = slide right + fade) using `transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}` — matches the canonical editorial easing from `case-studies.tsx` / `process.tsx`.
- Section chrome: `id="submit-manuscript"`, `aria-label="Manuscript submission"`, `relative py-24 sm:py-32 overflow-hidden section-reveal-top parchment-grain`, plus a `radial-gradient(900px 500px at 50% 0%, rgba(197,160,89,0.06), transparent 60%)` parchment glow at the top — matches `journal.tsx` pattern.
- Section header: eyebrow "Manuscript Submission" in `text-gold`, Playfair headline "Begin your editorial intake." with "intake." wrapped in `.text-gradient-gold italic`, plus muted-foreground supporting paragraph. All three use `motion` + `whileInView` + `viewport={{ once: true, margin: "-80px" }}` with staggered delays for the editorial cascade.
- Primary CTA is gold (`bg-gold text-ink hover:bg-gold/90 rounded-full`) for all steps including the final submit, matching the spec note that "the gold primary CTA on the final step is the strongest visual".
- All form state lives in `useState` — no external state management, no API calls. Pure client-side per spec.
- Accessibility: visible `<Label htmlFor={id}>` for every input; errors via `<p role="alert">` + `aria-describedby` + `aria-invalid`; `<ol>` progress with `aria-current="step"`; native radio inputs (sr-only) with styled `<label>` cards for keyboard accessibility; drop zone is `role="button" tabIndex={0}` with Enter/Space support; all step buttons `type="button"` except final submit (`type="submit"`); Enter on last text input of steps 1-2 triggers Continue, Cmd/Ctrl+Enter on textareas triggers Continue.

## Verification
- `bunx tsc --noEmit 2>&1 | grep manuscript-submit` → no errors in the new file (6 pre-existing errors in unrelated files: `examples/websocket/*`, `skills/image-edit/*`, `skills/stock-analysis-skill/*`, `src/app/api/books/route.ts`)
- `bun run lint` → clean (0 errors, 0 warnings, exit 0)
- Dev server healthy after write: `✓ Compiled in 256ms`, GET / 200, no runtime errors

## Imports used
- `framer-motion`: `motion`, `AnimatePresence`
- `lucide-react`: `ArrowLeft`, `ArrowRight`, `Briefcase`, `Building2`, `Check`, `Copy`, `FileText`, `RefreshCw`, `UploadCloud`, `User`, `X`, `type LucideIcon`
- `@/components/ui/input`: `Input`
- `@/components/ui/textarea`: `Textarea`
- `@/components/ui/label`: `Label`
- `@/components/ui/checkbox`: `Checkbox`
- `@/components/ui/select`: `Select`, `SelectContent`, `SelectItem`, `SelectTrigger`, `SelectValue`
- `@/lib/utils`: `cn`
- `@/lib/books`: `GENRES`, `type Genre`
- `@/hooks/use-toast`: `useToast`

## Placement recommendation for orchestrator
Between the Case Studies section (`id="case-studies"`) and the Pricing section (`id="pricing"`) on `/`, per the Task ID 7 brief.

### Suggested wiring in `src/app/page.tsx`:
```tsx
import { ManuscriptSubmit } from "@/components/site/manuscript-submit";
// ...
<CaseStudies />
<ManuscriptSubmit />
<Pricing />
```
