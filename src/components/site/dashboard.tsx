"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  Clock,
  PenLine,
  Sparkles,
  Rocket,
  BookOpen,
  DollarSign,
  ArrowRight,
  ArrowUpRight,
  LifeBuoy,
  TrendingUp,
  CheckCircle,
  Circle,
  X,
  Loader2,
  Feather,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ClaudeLogo } from "@/components/site/claude-logo";
import { useToast } from "@/hooks/use-toast";
import { GENRES, type Genre } from "@/lib/books";
import { cn } from "@/lib/utils";

/**
 * Dashboard — the author & agency portal.
 *
 * Gated by a one-time editorial intake form: if the user hasn't
 * completed intake (signalled by `localStorage["cp-intake-completed"]`),
 * a prominent intake form is shown first. On submit it POSTs to
 * `/api/submit` with `type: "dashboard"`, persists the completion
 * flag, then reveals the dashboard.
 *
 * The dashboard itself is a fantasised ebook-submission workspace:
 *  - Manuscript upload dropzone (visual only)
 *  - 5-stage pipeline status (Submitted → In Review → Editorial →
 *    AI Analysis → KDP Launch), with "Submitted" active
 *  - "Your Book" summary card (title / genre / word count)
 *  - Royalty projection widget (decorative bar chart)
 *  - "Recommended Next Steps" checklist (decorative checkboxes)
 *  - Sidebar of quick links
 */

const INTAKE_COMPLETED_KEY = "cp-intake-completed";
const INTAKE_CACHE_KEY = "cp-intake-cache";

interface IntakeRecord {
  name: string;
  email: string;
  bookTitle: string;
  genre: Genre;
  wordCount: string;
  synopsis: string;
  message?: string;
  trackingId?: string;
  submittedAt?: string;
}

/* ─── Pipeline definition ─────────────────────────────── */

const PIPELINE = [
  {
    key: "submitted",
    label: "Submitted",
    description: "Manuscript & metadata received.",
    icon: CheckCircle2,
    accent: "gold" as const,
  },
  {
    key: "review",
    label: "In Review",
    description: "Editorial desk reviewing structure & voice.",
    icon: Clock,
    accent: "mauve" as const,
  },
  {
    key: "editorial",
    label: "Editorial",
    description: "Three-pass editorial revision underway.",
    icon: PenLine,
    accent: "mauve" as const,
  },
  {
    key: "ai",
    label: "AI Analysis",
    description: "Structural analysis & SEO description engine.",
    icon: Sparkles,
    accent: "sage" as const,
  },
  {
    key: "kdp",
    label: "KDP Launch",
    description: "Metadata seeded, Amazon KDP launch.",
    icon: Rocket,
    accent: "gold" as const,
  },
];

const accentMap = {
  gold: { text: "text-gold", bg: "bg-gold", soft: "bg-gold/10", border: "border-gold/40" },
  mauve: { text: "text-mauve", bg: "bg-mauve", soft: "bg-mauve/10", border: "border-mauve/40" },
  sage: { text: "text-sage", bg: "bg-sage", soft: "bg-sage/10", border: "border-sage/40" },
} as const;

/* ─── Decorative royalty projection ───────────────────── */

const ROYALTY_PROJECTION = [
  { month: "M1", value: 38, est: "$1,420" },
  { month: "M2", value: 52, est: "$1,980" },
  { month: "M3", value: 64, est: "$2,430" },
  { month: "M4", value: 78, est: "$2,960" },
  { month: "M5", value: 92, est: "$3,490" },
  { month: "M6", value: 100, est: "$3,790" },
];

const NEXT_STEPS = [
  {
    id: "upload",
    title: "Upload your final manuscript",
    detail: "PDF, DOC, DOCX, TXT or EPUB — up to 25MB.",
    done: false,
  },
  {
    id: "synopsis",
    title: "Confirm your synopsis",
    detail: "Locked-in summary used for the SEO description engine.",
    done: false,
  },
  {
    id: "categories",
    title: "Review KDP category tree",
    detail: "Three categories selected for algorithmic placement.",
    done: false,
  },
  {
    id: "kickoff",
    title: "Schedule your editorial kickoff call",
    detail: "30-minute call with your assigned editor.",
    done: false,
  },
];

const SIDEBAR_LINKS = [
  { label: "Editorial Guidelines", icon: Feather, href: "#editorial-guidelines" },
  { label: "Royalty Reports", icon: DollarSign, href: "#royalty-reports" },
  { label: "KDP Status", icon: Rocket, href: "#kdp-status" },
  { label: "Support", icon: LifeBuoy, href: "#support" },
];

/* ═══════════════════════════════════════════════════════ */

export function Dashboard() {
  const [hydrated, setHydrated] = useState(false);
  const [intakeCompleted, setIntakeCompleted] = useState(false);
  const [intake, setIntake] = useState<IntakeRecord | null>(null);

  /* ─── Hydration: read localStorage on mount ─────────── */
  useEffect(() => {
    try {
      const done = localStorage.getItem(INTAKE_COMPLETED_KEY) === "1";
      setIntakeCompleted(done);
      if (done) {
        const cached = localStorage.getItem(INTAKE_CACHE_KEY);
        if (cached) setIntake(JSON.parse(cached) as IntakeRecord);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  /* ─── Cross-tab sync: if intake is completed elsewhere ─── */
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === INTAKE_COMPLETED_KEY && e.newValue === "1") {
        setIntakeCompleted(true);
        try {
          const cached = localStorage.getItem(INTAKE_CACHE_KEY);
          if (cached) setIntake(JSON.parse(cached) as IntakeRecord);
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleIntakeComplete = useCallback((record: IntakeRecord) => {
    setIntake(record);
    setIntakeCompleted(true);
  }, []);

  // Avoid hydration flash: render a minimal placeholder until mounted
  if (!hydrated) {
    return (
      <div className="min-h-[60svh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="size-6 animate-spin text-gold" />
          <span className="eyebrow text-[0.6rem]">Preparing your dashboard</span>
        </div>
      </div>
    );
  }

  if (!intakeCompleted) {
    return <IntakeGate onComplete={handleIntakeComplete} />;
  }

  return <DashboardWorkspace intake={intake} />;
}

export default Dashboard;

/* ═══════════════════════════════════════════════════════
   Intake Gate — shown when the user hasn't completed intake
   ═══════════════════════════════════════════════════════ */

type IntakeForm = {
  name: string;
  email: string;
  bookTitle: string;
  genre: Genre | "";
  wordCount: string;
  synopsis: string;
  message: string;
};

type IntakeErrors = Partial<Record<keyof IntakeForm, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function IntakeGate({
  onComplete,
}: {
  onComplete: (record: IntakeRecord) => void;
}) {
  const { toast } = useToast();
  const [form, setForm] = useState<IntakeForm>({
    name: "",
    email: "",
    bookTitle: "",
    genre: "",
    wordCount: "",
    synopsis: "",
    message: "",
  });
  const [errors, setErrors] = useState<IntakeErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = useCallback((state: IntakeForm): IntakeErrors => {
    const errs: IntakeErrors = {};
    if (!state.name.trim()) errs.name = "Please enter your name.";
    if (!state.email.trim()) {
      errs.email = "Please enter your email.";
    } else if (!EMAIL_RE.test(state.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!state.bookTitle.trim()) errs.bookTitle = "Please enter a book title.";
    if (!state.genre) errs.genre = "Please select a genre.";
    if (!state.wordCount.trim()) {
      errs.wordCount = "Please enter an approximate word count.";
    } else if (!/^\d[\d,\s]*$/.test(state.wordCount.trim())) {
      errs.wordCount = "Word count must be a number.";
    }
    if (!state.synopsis.trim()) {
      errs.synopsis = "Please write a short synopsis.";
    } else if (state.synopsis.trim().length < 20) {
      errs.synopsis = "Synopsis should be at least 20 characters.";
    }
    return errs;
  }, []);

  const update = useCallback(
    (key: keyof IntakeForm, value: string) => {
      setForm((s) => ({ ...s, [key]: value }));
      if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    },
    [errors]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const errs = validate(form);
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;

      setSubmitting(true);
      try {
        const res = await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "dashboard",
            name: form.name.trim(),
            email: form.email.trim(),
            bookTitle: form.bookTitle.trim(),
            message: form.message.trim() || undefined,
            genre: form.genre,
            wordCount: form.wordCount.trim(),
            synopsis: form.synopsis.trim(),
          }),
        });
        const data = (await res.json().catch(() => null)) as
          | { ok: true; trackingId?: string }
          | { ok: false; error?: string }
          | null;

        if (!res.ok || !data || data.ok !== true) {
          const msg =
            (data && "error" in data && data.error) ||
            "Submission failed. Please try again.";
          throw new Error(msg);
        }

        const record: IntakeRecord = {
          name: form.name.trim(),
          email: form.email.trim(),
          bookTitle: form.bookTitle.trim(),
          genre: form.genre as Genre,
          wordCount: form.wordCount.trim(),
          synopsis: form.synopsis.trim(),
          message: form.message.trim() || undefined,
          trackingId: data.trackingId,
          submittedAt: new Date().toISOString(),
        };

        try {
          localStorage.setItem(INTAKE_COMPLETED_KEY, "1");
          localStorage.setItem(INTAKE_CACHE_KEY, JSON.stringify(record));
        } catch {
          /* ignore */
        }

        toast({
          title: "Welcome to your dashboard",
          description: "Your intake has been received by our editorial desk.",
        });

        onComplete(record);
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
    [form, validate, onComplete, toast]
  );

  // Genres list (excluding "All")
  const genreOptions = useMemo(
    () => GENRES.filter((g): g is Genre => g !== "All"),
    []
  );

  return (
    <section
      aria-labelledby="intake-gate-heading"
      className="relative py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-4">
            <ClaudeLogo variant="dark" size={40} showWordmark={false} />
          </div>
          <span className="eyebrow text-gold">Author Dashboard · Intake</span>
          <h1
            id="intake-gate-heading"
            className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            Begin your <span className="text-gradient-gold italic">editorial intake.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty max-w-xl mx-auto">
            Tell us about your manuscript. Once submitted, you&apos;ll unlock
            your author dashboard — pipeline status, royalty projections,
            and your editorial next steps.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-[0_30px_80px_-40px_rgba(27,27,27,0.25)]"
        >
          {/* Decorative gold glow */}
          <div
            className="absolute -top-20 -right-20 size-56 rounded-full bg-gold/10 blur-3xl pointer-events-none"
            aria-hidden
          />

          <div className="relative grid sm:grid-cols-2 gap-5">
            {/* Name */}
            <Field
              id="intake-gate-name"
              label="Name"
              required
              error={errors.name}
            >
              <Input
                id="intake-gate-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "intake-gate-name-error" : undefined}
                className="bg-background/60"
              />
            </Field>

            {/* Email */}
            <Field
              id="intake-gate-email"
              label="Email"
              required
              error={errors.email}
            >
              <Input
                id="intake-gate-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@institution.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "intake-gate-email-error" : undefined}
                className="bg-background/60"
              />
            </Field>

            {/* Book title */}
            <Field
              id="intake-gate-book"
              label="Book Name / Working Title"
              required
              error={errors.bookTitle}
            >
              <Input
                id="intake-gate-book"
                name="bookTitle"
                type="text"
                value={form.bookTitle}
                onChange={(e) => update("bookTitle", e.target.value)}
                placeholder="e.g. The Infinite Return"
                aria-invalid={!!errors.bookTitle}
                aria-describedby={errors.bookTitle ? "intake-gate-book-error" : undefined}
                className="bg-background/60"
              />
            </Field>

            {/* Genre */}
            <Field
              id="intake-gate-genre"
              label="Genre"
              required
              error={errors.genre}
            >
              <Select
                value={form.genre}
                onValueChange={(v) => update("genre", v)}
              >
                <SelectTrigger
                  id="intake-gate-genre"
                  className="w-full bg-background/60"
                  aria-label="Genre"
                  aria-invalid={!!errors.genre}
                  aria-describedby={errors.genre ? "intake-gate-genre-error" : undefined}
                >
                  <SelectValue placeholder="Select a genre" />
                </SelectTrigger>
                <SelectContent>
                  {genreOptions.map((g) => (
                    <SelectItem key={g} value={g}>
                      {g}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            {/* Word count */}
            <Field
              id="intake-gate-words"
              label="Word Count"
              required
              error={errors.wordCount}
            >
              <Input
                id="intake-gate-words"
                name="wordCount"
                type="text"
                inputMode="numeric"
                value={form.wordCount}
                onChange={(e) => update("wordCount", e.target.value)}
                placeholder="e.g. 82,400"
                aria-invalid={!!errors.wordCount}
                aria-describedby={errors.wordCount ? "intake-gate-words-error" : undefined}
                className="bg-background/60"
              />
            </Field>

            {/* Synopsis */}
            <div className="sm:col-span-2">
              <Field
                id="intake-gate-synopsis"
                label="Synopsis"
                required
                error={errors.synopsis}
              >
                <Textarea
                  id="intake-gate-synopsis"
                  name="synopsis"
                  rows={4}
                  value={form.synopsis}
                  onChange={(e) => update("synopsis", e.target.value)}
                  placeholder="Two or three sentences on the heart of your book."
                  aria-invalid={!!errors.synopsis}
                  aria-describedby={errors.synopsis ? "intake-gate-synopsis-error" : undefined}
                  className="bg-background/60 resize-none"
                />
              </Field>
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <Field
                id="intake-gate-message"
                label="Message"
                optional
              >
                <Textarea
                  id="intake-gate-message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Anything else our editorial desk should know?"
                  className="bg-background/60 resize-none"
                />
              </Field>
            </div>
          </div>

          {/* Submit */}
          <div className="relative mt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground/80">
              By submitting, you agree to our{" "}
              <a href="#privacy" className="underline underline-offset-2 hover:text-foreground">
                Privacy Policy
              </a>
              .
            </p>
            <Button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto h-11 px-7 rounded-full bg-ink text-parchment hover:bg-ink/90 font-medium tracking-wide disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Submitting…
                </>
              ) : (
                <>
                  Submit &amp; Continue
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="text-xs uppercase tracking-wider text-muted-foreground"
      >
        {label}
        {required && <span className="text-gold ml-1" aria-hidden>*</span>}
        {optional && (
          <span className="ml-2 text-[0.6rem] normal-case tracking-normal text-muted-foreground/60">
            (optional)
          </span>
        )}
      </Label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Dashboard Workspace — shown after intake is complete
   ═══════════════════════════════════════════════════════ */

function DashboardWorkspace({ intake }: { intake: IntakeRecord | null }) {
  const firstName = useMemo(() => {
    const n = intake?.name?.trim() ?? "";
    return n ? n.split(/\s+/)[0] : "Author";
  }, [intake]);

  const wordCountDisplay = useMemo(() => {
    const w = intake?.wordCount ?? "—";
    return w;
  }, [intake]);

  return (
    <section
      aria-labelledby="dashboard-welcome-heading"
      className="relative px-5 sm:px-8 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* ─── Welcome header ─────────────────────────── */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-gold">Author Dashboard</span>
              <h1
                id="dashboard-welcome-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-medium leading-tight tracking-tight text-foreground"
              >
                Welcome to Your Author Dashboard,
                <span className="text-gradient-gold italic"> {firstName}.</span>
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {intake?.trackingId ? (
                  <>
                    Tracking ID{" "}
                    <code className="rounded bg-secondary px-1.5 py-0.5 text-xs font-mono text-foreground">
                      {intake.trackingId}
                    </code>
                  </>
                ) : (
                  "Your editorial pipeline at a glance."
                )}
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3.5 py-1.5 text-xs text-foreground/80">
              <span className="size-1.5 rounded-full bg-gold animate-pulse-glow" />
              <span className="eyebrow text-[0.6rem]">Live · Editorial Active</span>
            </div>
          </div>
        </motion.header>

        {/* ─── Layout: main + sidebar ────────────────── */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Main column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Manuscript upload */}
            <ManuscriptUpload />

            {/* Pipeline status */}
            <PipelineStatus />

            {/* Your book summary */}
            <YourBookCard
              title={intake?.bookTitle ?? "Untitled"}
              genre={intake?.genre ?? "—"}
              wordCount={wordCountDisplay}
              synopsis={intake?.synopsis ?? ""}
            />

            {/* Royalty projection */}
            <RoyaltyProjection />

            {/* Recommended next steps */}
            <NextSteps />
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <SidebarQuickLinks />
            <EditorialContactCard />
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ─── Manuscript upload (visual dropzone) ─────────────── */

function ManuscriptUpload() {
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 editorial-card"
    >
      <header className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-gold/10 text-gold">
            <FileText className="size-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-medium text-foreground">
              Manuscript Upload
            </h2>
            <p className="text-xs text-muted-foreground">
              PDF · DOC · DOCX · TXT · EPUB · up to 25 MB
            </p>
          </div>
        </div>
        {fileName && (
          <button
            type="button"
            onClick={() => setFileName(null)}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
            aria-label="Clear selected file"
          >
            <X className="size-3" />
            Clear
          </button>
        )}
      </header>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) setFileName(f.name);
        }}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Upload manuscript — drag and drop or click to browse"
        className={cn(
          "group relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 sm:p-10 cursor-pointer transition-all",
          dragging
            ? "border-gold bg-gold/5"
            : "border-border hover:border-gold/40 hover:bg-secondary/40"
        )}
      >
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-full transition-colors",
            dragging ? "bg-gold/15 text-gold" : "bg-secondary text-muted-foreground group-hover:text-gold"
          )}
        >
          <UploadCloud className="size-6" />
        </span>
        <div className="text-center">
          <p className="text-sm font-medium text-foreground">
            {fileName ? (
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-sage" />
                {fileName}
              </span>
            ) : dragging ? (
              "Drop your manuscript here"
            ) : (
              "Drag & drop your manuscript"
            )}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {fileName ? "Click to replace" : "or click to browse — purely visual"}
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx,.txt,.epub"
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setFileName(f.name);
          }}
        />
      </div>
    </motion.article>
  );
}

/* ─── Pipeline status (5 stages) ──────────────────────── */

function PipelineStatus() {
  const activeIndex = 0; // "Submitted" is active
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <header className="flex items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="font-display text-lg font-medium text-foreground">
            Pipeline Status
          </h2>
          <p className="text-xs text-muted-foreground">
            Stage 1 of 5 · Editorial intake received
          </p>
        </div>
        <span className="rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-[0.7rem] eyebrow text-gold">
          Active
        </span>
      </header>

      <ol className="relative space-y-5" aria-label="Editorial pipeline stages">
        {PIPELINE.map((stage, i) => {
          const a = accentMap[stage.accent];
          const isActive = i === activeIndex;
          const isDone = i < activeIndex;
          const Icon = stage.icon;
          return (
            <li key={stage.key} className="relative flex items-start gap-4">
              {/* Node */}
              <div className="relative flex flex-col items-center">
                <div
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full border-2 transition-all",
                    isActive
                      ? cn(a.border, a.soft, a.text, "shadow-[0_0_20px_-4px_rgba(197,160,89,0.4)]")
                      : isDone
                      ? "border-sage/40 bg-sage/10 text-sage"
                      : "border-border bg-secondary text-muted-foreground"
                  )}
                >
                  <Icon className="size-4" />
                </div>
                {/* Connector */}
                {i < PIPELINE.length - 1 && (
                  <div
                    className={cn(
                      "absolute top-10 left-1/2 -translate-x-1/2 w-px h-[calc(100%+0.5rem)]",
                      isDone ? "bg-sage/40" : "bg-border"
                    )}
                    aria-hidden
                  />
                )}
              </div>
              {/* Label */}
              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-sm font-medium text-foreground">
                    {stage.label}
                  </h3>
                  {isActive && (
                    <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[0.6rem] eyebrow text-gold">
                      Now
                    </span>
                  )}
                  {isDone && (
                    <CheckCircle className="size-3.5 text-sage" aria-label="Completed" />
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{stage.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </motion.article>
  );
}

/* ─── Your book summary card ──────────────────────────── */

function YourBookCard({
  title,
  genre,
  wordCount,
  synopsis,
}: {
  title: string;
  genre: string;
  wordCount: string;
  synopsis: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8 editorial-card"
    >
      <header className="flex items-center gap-2.5 mb-5">
        <span className="flex size-9 items-center justify-center rounded-full bg-mauve/10 text-mauve">
          <BookOpen className="size-4" />
        </span>
        <h2 className="font-display text-lg font-medium text-foreground">Your Book</h2>
      </header>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-3">
          <span className="eyebrow text-muted-foreground">Working Title</span>
          <p className="mt-1 font-display text-2xl font-medium text-foreground">
            {title}
          </p>
        </div>
        <div>
          <span className="eyebrow text-muted-foreground">Genre</span>
          <p className="mt-1 text-sm font-medium text-foreground">{genre}</p>
        </div>
        <div>
          <span className="eyebrow text-muted-foreground">Word Count</span>
          <p className="mt-1 text-sm font-medium text-foreground tabular-nums">{wordCount}</p>
        </div>
        <div>
          <span className="eyebrow text-muted-foreground">Imprint</span>
          <p className="mt-1 text-sm font-medium text-foreground">Claude Publishing</p>
        </div>
        {synopsis && (
          <div className="sm:col-span-3 mt-1 border-t border-border pt-4">
            <span className="eyebrow text-muted-foreground">Synopsis</span>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
              {synopsis}
            </p>
          </div>
        )}
      </div>
    </motion.article>
  );
}

/* ─── Royalty projection (decorative) ────────────────── */

function RoyaltyProjection() {
  const peak = ROYALTY_PROJECTION[ROYALTY_PROJECTION.length - 1];
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div
        className="absolute -top-16 -right-16 size-40 rounded-full bg-gold/10 blur-3xl pointer-events-none"
        aria-hidden
      />
      <header className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-sage/10 text-sage">
            <TrendingUp className="size-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-medium text-foreground">
              Royalty Projection
            </h2>
            <p className="text-xs text-muted-foreground">
              Projected · 6-month forward estimate
            </p>
          </div>
        </div>
        <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-display font-medium text-gold">
          {peak.est}
          <span className="ml-1 text-[0.6rem] text-muted-foreground font-body">/mo</span>
        </span>
      </header>

      {/* Bar chart (decorative — built with divs) */}
      <div
        className="flex items-end justify-between gap-2 sm:gap-3 h-40 mt-6"
        role="img"
        aria-label="Six-month projected royalty chart, climbing from $1,420 to $3,790 per month"
      >
        {ROYALTY_PROJECTION.map((bar, i) => (
          <div key={bar.month} className="flex-1 flex flex-col items-center gap-2">
            <div className="relative w-full h-full flex items-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${bar.value}%` }}
                transition={{
                  duration: 0.8,
                  delay: 0.2 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "w-full rounded-t-md",
                  i === ROYALTY_PROJECTION.length - 1
                    ? "bg-gradient-to-t from-gold to-gold/60"
                    : "bg-gradient-to-t from-mauve/50 to-mauve/30"
                )}
              />
            </div>
            <div className="text-center">
              <div className="text-[0.65rem] eyebrow text-muted-foreground">{bar.month}</div>
              <div className="text-[0.6rem] text-foreground/60 tabular-nums">{bar.est}</div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[0.7rem] text-muted-foreground/80">
        Projection is illustrative only, derived from comparable titles in the
        {` ${ROYALTY_PROJECTION.length}-month `} post-launch window. Actual
        royalties depend on KDP category placement and editorial velocity.
      </p>
    </motion.article>
  );
}

/* ─── Recommended next steps (decorative checklist) ──── */

function NextSteps() {
  const [steps, setSteps] = useState(
    NEXT_STEPS.map((s) => ({ ...s, done: false }))
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <header className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-gold/10 text-gold">
            <CheckCircle className="size-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-medium text-foreground">
              Recommended Next Steps
            </h2>
            <p className="text-xs text-muted-foreground">
              {steps.filter((s) => s.done).length} of {steps.length} complete
            </p>
          </div>
        </div>
      </header>

      <ul className="space-y-3">
        {steps.map((step, i) => (
          <li key={step.id}>
            <label
              className={cn(
                "group flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-all",
                step.done
                  ? "border-sage/30 bg-sage/5"
                  : "border-border bg-background/40 hover:border-gold/30"
              )}
            >
              <Checkbox
                checked={step.done}
                onCheckedChange={(checked) =>
                  setSteps((prev) =>
                    prev.map((s, idx) =>
                      idx === i ? { ...s, done: checked === true } : s
                    )
                  )
                }
                className="mt-0.5 data-[state=checked]:bg-sage data-[state=checked]:border-sage"
                aria-label={`Mark "${step.title}" as complete`}
              />
              <div className="flex-1 min-w-0">
                <div
                  className={cn(
                    "text-sm font-medium",
                    step.done ? "text-muted-foreground line-through" : "text-foreground"
                  )}
                >
                  {step.title}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{step.detail}</div>
              </div>
            </label>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

/* ─── Sidebar: quick links ────────────────────────────── */

function SidebarQuickLinks() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-border bg-card p-6"
    >
      <h2 className="font-display text-base font-medium text-foreground mb-4">
        Quick Links
      </h2>
      <nav aria-label="Dashboard quick links">
        <ul className="space-y-1.5">
          {SIDEBAR_LINKS.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              <a
                href={href}
                className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
              >
                <Icon className="size-4 text-gold/80 group-hover:text-gold transition-colors" />
                <span className="flex-1">{label}</span>
                <ArrowUpRight className="size-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.aside>
  );
}

/* ─── Sidebar: editorial contact card ────────────────── */

function EditorialContactCard() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="relative overflow-hidden rounded-2xl border border-gold/25 bg-ink p-6 text-parchment"
    >
      <div
        className="absolute -top-12 -right-12 size-32 rounded-full bg-gold/15 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <span className="size-1.5 rounded-full bg-gold animate-pulse-glow" />
          <span className="eyebrow text-gold text-[0.6rem]">Your Editor</span>
        </div>
        <p className="font-display text-lg font-medium">
          Tucker Peterson
        </p>
        <p className="text-xs text-parchment/60 mt-0.5">Lead Writer · Editorial Voice of the House</p>

        <p className="mt-4 text-xs leading-relaxed text-parchment/70 text-pretty">
          Your manuscript has been assigned to our editorial desk. Tucker
          will personally oversee the voice consistency pass.
        </p>

        <Button
          asChild
          className="mt-5 w-full rounded-full bg-gold text-ink hover:bg-gold/90 font-medium h-10"
        >
          <a href="mailto:editorial@claudepublishing.com">
            <LifeBuoy className="size-4" />
            Contact Editorial
          </a>
        </Button>
      </div>
    </motion.aside>
  );
}
