"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ClaudeLogo } from "@/components/site/claude-logo";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

/**
 * IntakePopup — a low-pressure editorial intake modal.
 *
 * Trigger behaviour (less aggressive than a fixed 8s timer):
 *  - On mount, listens for **exit intent** (pointer leaving the top of
 *    the viewport — the canonical "user is about to leave" signal).
 *  - Also arms a **15-second fallback timer** so the popup still shows
 *    on touch devices / when exit-intent never fires.
 *  - Whichever fires first wins; the other is cancelled.
 *  - Per-session guard via `sessionStorage["cp-popup-shown"]` — once
 *    shown (or dismissed) it won't reappear until the next session.
 *  - Cross-session guard via `localStorage["cp-intake-completed"]` —
 *    if the user has already completed intake, we never show.
 *
 * Accessibility (unchanged from the prior implementation):
 *  - role="dialog" + aria-modal="true", labelled by the popup title.
 *  - Focus is trapped inside the modal while open; Escape closes.
 *  - Each field has a proper <Label> and aria-describedby for the
 *    inline error message.
 *  - Backdrop click closes but not when the click started inside the
 *    panel (mouse-down guard).
 *  - Focus is restored to the previously focused element on close.
 *
 * Motion:
 *  - Honours `prefers-reduced-motion`: if the user has reduced motion
 *    enabled, the panel just fades in (no scale/translate).
 *
 * Submission:
 *  - POSTs to `/api/submit` with `{ type: "popup", name, email,
 *    bookTitle, message }` (message optional).
 *  - On success: shows a confirmation with the tracking id, then
 *    auto-closes after 4 seconds. Writes
 *    `localStorage["cp-intake-completed"] = "1"`.
 */

const POPUP_STORAGE_KEY = "cp-popup-shown";
const INTAKE_COMPLETED_KEY = "cp-intake-completed";
const SHOW_DELAY_MS = 15_000; // 15-second fallback timer
const SUCCESS_AUTOCLOSE_MS = 4_000; // 4-second success view
const EXIT_INTENT_TOP_THRESHOLD = 8; // px from top — pointer leaving above this triggers

type FormState = {
  name: string;
  email: string;
  bookTitle: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function IntakePopup() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    bookTitle: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});

  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);
  // Records the element that had focus before the modal opened —
  // we restore focus to it on close.
  const previouslyFocused = useRef<HTMLElement | null>(null);
  // Records whether the pointer-down started inside the panel —
  // prevents a backdrop-close when the user clicks inside the panel
  // and drags out before releasing.
  const pointerDownOnPanel = useRef(false);
  // Guards so each trigger (exit-intent / timer) only fires once.
  const armedRef = useRef(false);
  const triggeredRef = useRef(false);

  /* ─── prefers-reduced-motion ───────────────────────── */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* ─── Mark popup shown on unmount if it was ever opened ─── */
  const markShown = useCallback(() => {
    try {
      sessionStorage.setItem(POPUP_STORAGE_KEY, "1");
    } catch {
      /* ignore storage errors (private mode, etc.) */
    }
  }, []);

  /* ─── Trigger arming: exit-intent + 15s fallback ─────── */
  const trigger = useCallback(() => {
    if (triggeredRef.current) return;
    // Re-check storage in case intake was completed elsewhere mid-session.
    try {
      if (sessionStorage.getItem(POPUP_STORAGE_KEY)) return;
      if (localStorage.getItem(INTAKE_COMPLETED_KEY) === "1") return;
    } catch {
      /* ignore */
    }
    triggeredRef.current = true;
    setOpen(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (armedRef.current) return;
    // Don't arm if the user already completed intake or already saw
    // the popup this session.
    try {
      if (sessionStorage.getItem(POPUP_STORAGE_KEY)) return;
      if (localStorage.getItem(INTAKE_COMPLETED_KEY) === "1") return;
    } catch {
      /* ignore */
    }
    armedRef.current = true;

    // 15-second fallback timer — covers touch devices where
    // exit-intent never fires.
    const timer = window.setTimeout(trigger, SHOW_DELAY_MS);

    // Exit-intent — pointer leaving the top of the viewport.
    const onMouseOut = (e: MouseEvent) => {
      // Only trigger when the pointer is leaving toward the top of
      // the viewport (e.clientY <= small threshold) and not entering
      // a child element.
      if (e.relatedTarget && e.relatedTarget !== null) return;
      if (e.clientY <= EXIT_INTENT_TOP_THRESHOLD) {
        trigger();
      }
    };
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [trigger]);

  /* ─── Body scroll lock + Escape handler while open ─── */
  useEffect(() => {
    if (!open) return;
    // Capture the previously focused element so we can restore it.
    previouslyFocused.current = document.activeElement as HTMLElement | null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    markShown();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
      if (e.key === "Tab") {
        trapTab(e);
      }
    };
    window.addEventListener("keydown", onKey);

    // Move focus to the first field after the entrance animation
    const focusT = window.setTimeout(() => {
      firstFieldRef.current?.focus();
    }, 80);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusT);
      // Restore focus to whatever opened the popup.
      try {
        previouslyFocused.current?.focus?.();
      } catch {
        /* ignore */
      }
    };
  }, [open]);

  /* ─── Focus trap ────────────────────────────────────── */
  const trapTab = useCallback((e: KeyboardEvent) => {
    const panel = panelRef.current;
    if (!panel) return;
    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter((el) => el.offsetParent !== null);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (e.shiftKey) {
      if (active === first || !panel.contains(active)) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, []);

  /* ─── Validation ────────────────────────────────────── */
  const validate = useCallback((state: FormState): FieldErrors => {
    const errs: FieldErrors = {};
    if (!state.name.trim()) errs.name = "Please enter your name.";
    if (!state.email.trim()) {
      errs.email = "Please enter your email.";
    } else if (!EMAIL_RE.test(state.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!state.bookTitle.trim()) {
      errs.bookTitle = "Please tell us the working title of your book.";
    }
    return errs;
  }, []);

  /* ─── Submit handler ────────────────────────────────── */
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const errs = validate(form);
      setErrors(errs);
      if (Object.keys(errs).length > 0) {
        // Focus the first invalid field
        const firstErr = Object.keys(errs)[0];
        const el = panelRef.current?.querySelector<HTMLElement>(
          `[name="${firstErr}"]`
        );
        el?.focus();
        return;
      }

      setSubmitting(true);
      try {
        const res = await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "popup",
            name: form.name.trim(),
            email: form.email.trim(),
            bookTitle: form.bookTitle.trim(),
            message: form.message.trim() || undefined,
          }),
        });
        const data = (await res.json().catch(() => null)) as
          | { ok: true; id?: string; trackingId?: string }
          | { ok: false; error?: string }
          | null;

        if (!res.ok || !data || data.ok !== true) {
          const msg =
            (data && "error" in data && data.error) ||
            "Something went wrong. Please try again.";
          throw new Error(msg);
        }

        // Success — persist intake-completed flag for the rest of the site
        try {
          localStorage.setItem(INTAKE_COMPLETED_KEY, "1");
        } catch {
          /* ignore */
        }
        setTrackingId(data.trackingId ?? null);
        setSuccess(true);
        toast({
          title: "Submission received",
          description: "We'll respond within two business days.",
        });

        // Auto-close after 4s
        window.setTimeout(() => {
          setOpen(false);
          // Keep success state mounted briefly so the exit animation reads cleanly
          window.setTimeout(() => {
            setSuccess(false);
            setTrackingId(null);
          }, 400);
        }, SUCCESS_AUTOCLOSE_MS);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Unknown error submitting form.";
        toast({
          title: "Submission failed",
          description: message,
        });
      } finally {
        setSubmitting(false);
      }
    },
    [form, validate, toast]
  );

  /* ─── Close (X / backdrop / Escape) ─────────────────── */
  const handleClose = useCallback(() => {
    setOpen(false);
    markShown();
  }, [markShown]);

  const onBackdropPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      pointerDownOnPanel.current = panelRef.current?.contains(
        e.target as Node
      ) ?? false;
    },
    []
  );

  const onBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (pointerDownOnPanel.current) return;
      if (panelRef.current?.contains(e.target as Node)) return;
      handleClose();
    },
    [handleClose]
  );

  /* ─── Field change helper ───────────────────────────── */
  const updateField = useCallback(
    (key: keyof FormState, value: string) => {
      setForm((s) => ({ ...s, [key]: value }));
      if (errors[key]) {
        setErrors((e) => ({ ...e, [key]: undefined }));
      }
    },
    [errors]
  );

  /* ─── Memoised motion variants ──────────────────────── */
  const backdropVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
      exit: { opacity: 0, transition: { duration: 0.2, ease: "easeIn" } },
    }),
    []
  );
  const panelVariants = useMemo(
    () =>
      reducedMotion
        ? {
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { duration: 0.2 } },
            exit: { opacity: 0, transition: { duration: 0.15 } },
          }
        : {
            hidden: { opacity: 0, scale: 0.94, y: 12 },
            show: {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
            },
            exit: {
              opacity: 0,
              scale: 0.96,
              y: 8,
              transition: { duration: 0.22, ease: "easeIn" },
            },
          },
    [reducedMotion]
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          onPointerDown={onBackdropPointerDown}
          onClick={onBackdropClick}
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="presentation"
          style={{
            background: "rgba(27,27,27,0.55)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="intake-popup-title"
            aria-describedby="intake-popup-subtitle"
            variants={panelVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className={cn(
              "relative w-full sm:max-w-md max-h-[92svh] overflow-y-auto",
              "rounded-t-3xl sm:rounded-2xl border border-gold/20 bg-card/95 backdrop-blur-xl",
              "shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]"
            )}
          >
            {/* Top decorative gold hairline */}
            <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-60 rounded-t-3xl sm:rounded-t-2xl" aria-hidden />

            {/* Close button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close intake form"
              className="absolute top-3.5 right-3.5 z-20 flex size-8 items-center justify-center rounded-full bg-secondary/80 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <X className="size-4" />
            </button>

            {success ? (
              <SuccessState trackingId={trackingId} />
            ) : (
              <div className="p-6 sm:p-8">
                {/* Logo + title */}
                <div className="flex flex-col items-center text-center mb-6">
                  <ClaudeLogo variant="dark" size={36} showWordmark={false} />
                  <span
                    id="intake-popup-title"
                    className="mt-4 font-display text-2xl sm:text-[1.65rem] font-medium leading-tight text-foreground text-balance"
                  >
                    Tell us about your <span className="text-gradient-gold italic">book</span>
                  </span>
                  <p
                    id="intake-popup-subtitle"
                    className="mt-2 text-sm text-muted-foreground text-pretty max-w-xs"
                  >
                    We read every submission. Share your name, email, and what
                    you&apos;re working on — we&apos;ll get back to you within
                    two business days.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <Label htmlFor="intake-name" className="text-xs uppercase tracking-wider text-muted-foreground">
                      Name <span className="text-gold" aria-hidden>*</span>
                    </Label>
                    <Input
                      ref={firstFieldRef}
                      id="intake-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "intake-name-error" : undefined}
                      className={cn(
                        "rounded-lg bg-background/60 border-border/70",
                        errors.name && "border-destructive/60 focus-visible:ring-destructive/20"
                      )}
                    />
                    {errors.name && (
                      <p id="intake-name-error" role="alert" className="text-xs text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <Label htmlFor="intake-email" className="text-xs uppercase tracking-wider text-muted-foreground">
                      Email <span className="text-gold" aria-hidden>*</span>
                    </Label>
                    <Input
                      id="intake-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@institution.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "intake-email-error" : undefined}
                      className={cn(
                        "rounded-lg bg-background/60 border-border/70",
                        errors.email && "border-destructive/60 focus-visible:ring-destructive/20"
                      )}
                    />
                    {errors.email && (
                      <p id="intake-email-error" role="alert" className="text-xs text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Book title */}
                  <div className="space-y-1.5">
                    <Label htmlFor="intake-book" className="text-xs uppercase tracking-wider text-muted-foreground">
                      Book Name / Working Title <span className="text-gold" aria-hidden>*</span>
                    </Label>
                    <Input
                      id="intake-book"
                      name="bookTitle"
                      type="text"
                      required
                      value={form.bookTitle}
                      onChange={(e) => updateField("bookTitle", e.target.value)}
                      placeholder="e.g. The Infinite Return"
                      aria-invalid={!!errors.bookTitle}
                      aria-describedby={errors.bookTitle ? "intake-book-error" : undefined}
                      className={cn(
                        "rounded-lg bg-background/60 border-border/70",
                        errors.bookTitle && "border-destructive/60 focus-visible:ring-destructive/20"
                      )}
                    />
                    {errors.bookTitle && (
                      <p id="intake-book-error" role="alert" className="text-xs text-destructive">
                        {errors.bookTitle}
                      </p>
                    )}
                  </div>

                  {/* Message (optional) */}
                  <div className="space-y-1.5">
                    <Label htmlFor="intake-message" className="text-xs uppercase tracking-wider text-muted-foreground">
                      Message{" "}
                      <span className="text-muted-foreground/50 text-[0.6rem] normal-case tracking-normal">
                        (optional)
                      </span>
                    </Label>
                    <Textarea
                      id="intake-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Anything else you'd like our editorial desk to know?"
                      className="rounded-lg bg-background/60 border-border/70 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-11 rounded-full bg-ink text-parchment hover:bg-ink/90 font-medium tracking-wide disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        Submit
                        <ArrowRight className="size-4" />
                      </>
                    )}
                  </Button>

                  {/* Trust microcopy */}
                  <p className="text-center text-[0.7rem] text-muted-foreground/80 pt-1">
                    We read every submission · response within two business days
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Success state ───────────────────────────────────── */

function SuccessState({ trackingId }: { trackingId: string | null }) {
  return (
    <div className="p-8 sm:p-10 flex flex-col items-center text-center gap-4">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex size-16 items-center justify-center rounded-full bg-sage/15 ring-1 ring-sage/40 text-sage"
      >
        <Check className="size-8" strokeWidth={2.5} />
      </motion.div>
      <h3 className="font-display text-2xl font-medium text-foreground">
        Thank you.
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs text-pretty">
        Your submission has been received. Our editorial desk will be in
        touch within two business days.
      </p>
      {trackingId && (
        <div className="mt-1 flex flex-col items-center gap-1.5">
          <span className="eyebrow text-[0.6rem] text-muted-foreground">
            Your tracking ID
          </span>
          <code className="rounded bg-secondary px-2.5 py-1 text-xs font-mono text-foreground">
            {trackingId}
          </code>
        </div>
      )}
    </div>
  );
}

export default IntakePopup;
