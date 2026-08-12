"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  X,
  Loader2,
  ArrowRight,
  ArrowUpRight,
  Inbox,
  Clock,
  Feather,
  LifeBuoy,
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
import { ClaudeLogo } from "@/components/site/claude-logo";
import { useToast } from "@/hooks/use-toast";
import { GENRES, type Genre } from "@/lib/books";
import { cn } from "@/lib/utils";

/**
 * Dashboard — the manuscript workspace for Claude Publishing.
 *
 * Gated by a one-time editorial intake form: if the user hasn't
 * completed intake (signalled by `localStorage["cp-intake-completed"]`),
 * a simple intake form (name + email + book name) is shown first.
 * On submit it POSTs to `/api/submit` with `type: "popup"`, persists
 * the completion flag, then reveals the workspace.
 *
 * The workspace itself is an honest submission workspace — no
 * fabricated royalty projections, fake pipeline data, or invented
 * metrics. It contains:
 *  - A manuscript submission form (title, author, genre, word count,
 *    synopsis, upload area — visual only).
 *  - A "Your submissions" list, persisted in localStorage. Each entry
 *    shows the title, genre, word count, and a "Submitted" timestamp.
 *  - An honest, copy-driven explanation of what happens next.
 *
 * Submissions POST to `/api/submit` with `type: "manuscript"`.
 */

const INTAKE_COMPLETED_KEY = "cp-intake-completed";
const INTAKE_CACHE_KEY = "cp-intake-cache";
const SUBMISSIONS_KEY = "cp-manuscripts";

/* ─── Types ──────────────────────────────────────────── */

interface IntakeRecord {
  name: string;
  email: string;
  bookTitle: string;
}

interface ManuscriptSubmission {
  id: string;
  title: string;
  author: string;
  genre: string;
  wordCount: string;
  synopsis: string;
  fileName?: string;
  trackingId?: string;
  submittedAt: string; // ISO timestamp
}

/* ─── Pipeline stages (visual reference, not a live status) ─── */

const PIPELINE_STAGES = [
  { key: "draft", label: "Draft" },
  { key: "submitted", label: "Submitted" },
  { key: "review", label: "In Review" },
  { key: "editorial", label: "Editorial" },
  { key: "published", label: "Published" },
] as const;

const SUBMITTED_INDEX = 1; // After a manuscript is submitted it sits at "Submitted" — no further state is fabricated.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
          <span className="eyebrow text-[0.6rem]">Preparing your workspace</span>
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
   Intake Gate — simple 3-field intake form (name + email + book name)
   ═══════════════════════════════════════════════════════ */

type IntakeForm = {
  name: string;
  email: string;
  bookTitle: string;
};

type IntakeErrors = Partial<Record<keyof IntakeForm, string>>;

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
    if (!state.bookTitle.trim()) errs.bookTitle = "Please enter a book name.";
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
            type: "popup",
            name: form.name.trim(),
            email: form.email.trim(),
            bookTitle: form.bookTitle.trim(),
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
        };

        try {
          localStorage.setItem(INTAKE_COMPLETED_KEY, "1");
          localStorage.setItem(INTAKE_CACHE_KEY, JSON.stringify(record));
        } catch {
          /* ignore */
        }

        toast({
          title: "Intake received",
          description: "Your manuscript workspace is now open.",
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

  return (
    <section
      aria-labelledby="intake-gate-heading"
      className="relative py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-2xl">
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
          <span className="eyebrow text-gold">Manuscript Workspace</span>
          <h1
            id="intake-gate-heading"
            className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            Tell us about your <span className="text-gradient-gold italic">book.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty max-w-xl mx-auto">
            We read every submission. Share your name, email, and what
            you&apos;re working on — we&apos;ll get back to you within two
            business days.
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

          <div className="relative space-y-5">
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
    return n ? n.split(/\s+/)[0] : "there";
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
          <span className="eyebrow text-gold">Manuscript Workspace</span>
          <h1
            id="dashboard-welcome-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-medium leading-tight tracking-tight text-foreground text-balance"
          >
            Manuscript workspace,
            <span className="text-gradient-gold italic"> {firstName}.</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty max-w-2xl">
            Submit your manuscript for editorial review. We&apos;ll assess
            structure, voice, and market fit, then respond within two
            business days.
          </p>
        </motion.header>

        {/* ─── Layout: main + sidebar ────────────────── */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Main column */}
          <div className="lg:col-span-8 space-y-6">
            <ManuscriptForm intake={intake} />
            <SubmissionsList />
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

/* ─── Manuscript submission form ─────────────────────── */

type ManuscriptFormState = {
  title: string;
  author: string;
  genre: Genre | "";
  wordCount: string;
  synopsis: string;
};

type ManuscriptFormErrors = Partial<Record<keyof ManuscriptFormState, string>>;

function ManuscriptForm({ intake }: { intake: IntakeRecord | null }) {
  const { toast } = useToast();
  const [form, setForm] = useState<ManuscriptFormState>({
    title: "",
    author: intake?.name ?? "",
    genre: "",
    wordCount: "",
    synopsis: "",
  });
  const [errors, setErrors] = useState<ManuscriptFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync author from intake if it loads after first render
  useEffect(() => {
    if (intake?.name && !form.author) {
      setForm((s) => ({ ...s, author: intake.name }));
    }
  }, [intake, form.author]);

  const genreOptions = useMemo(
    () => GENRES.filter((g): g is Genre => g !== "All"),
    []
  );

  const validate = useCallback((state: ManuscriptFormState): ManuscriptFormErrors => {
    const errs: ManuscriptFormErrors = {};
    if (!state.title.trim()) errs.title = "Please enter a title.";
    if (!state.author.trim()) errs.author = "Please enter the author name.";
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
    (key: keyof ManuscriptFormState, value: string) => {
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
            type: "manuscript",
            name: form.author.trim(),
            email: intake?.email ?? "",
            bookTitle: form.title.trim(),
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

        const submission: ManuscriptSubmission = {
          id:
            (typeof crypto !== "undefined" && "randomUUID" in crypto
              ? crypto.randomUUID()
              : `sub-${Date.now()}-${Math.random().toString(36).slice(2)}`),
          title: form.title.trim(),
          author: form.author.trim(),
          genre: form.genre,
          wordCount: form.wordCount.trim(),
          synopsis: form.synopsis.trim(),
          fileName: fileName ?? undefined,
          trackingId: data.trackingId,
          submittedAt: new Date().toISOString(),
        };

        // Persist to localStorage so the user can see their submissions list
        try {
          const existing = localStorage.getItem(SUBMISSIONS_KEY);
          const list: ManuscriptSubmission[] = existing
            ? (JSON.parse(existing) as ManuscriptSubmission[])
            : [];
          list.unshift(submission);
          localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(list));
        } catch {
          /* ignore */
        }

        // Notify the submissions list to refresh (storage event doesn't
        // fire on the same tab, so we dispatch a custom event).
        window.dispatchEvent(new CustomEvent("cp-submissions-updated"));

        toast({
          title: "Manuscript submitted",
          description: "We'll respond within two business days.",
        });

        // Reset the form
        setForm({
          title: "",
          author: intake?.name ?? "",
          genre: "",
          wordCount: "",
          synopsis: "",
        });
        setFileName(null);
        setErrors({});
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
    [form, validate, intake, fileName, toast]
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 editorial-card"
    >
      <header className="flex items-center gap-2.5 mb-6">
        <span className="flex size-9 items-center justify-center rounded-full bg-gold/10 text-gold">
          <FileText className="size-4" />
        </span>
        <div>
          <h2 className="font-display text-lg font-medium text-foreground">
            Submit a manuscript
          </h2>
          <p className="text-xs text-muted-foreground">
            We&apos;ll assess structure, voice, and market fit, then respond
            within two business days.
          </p>
        </div>
      </header>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          {/* Title */}
          <Field
            id="ms-title"
            label="Title"
            required
            error={errors.title}
          >
            <Input
              id="ms-title"
              name="title"
              type="text"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. The Infinite Return"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "ms-title-error" : undefined}
              className="bg-background/60"
            />
          </Field>

          {/* Author */}
          <Field
            id="ms-author"
            label="Author Name"
            required
            error={errors.author}
          >
            <Input
              id="ms-author"
              name="author"
              type="text"
              autoComplete="name"
              value={form.author}
              onChange={(e) => update("author", e.target.value)}
              placeholder="Pen name or legal name"
              aria-invalid={!!errors.author}
              aria-describedby={errors.author ? "ms-author-error" : undefined}
              className="bg-background/60"
            />
          </Field>

          {/* Genre */}
          <Field
            id="ms-genre"
            label="Genre"
            required
            error={errors.genre}
          >
            <Select
              value={form.genre}
              onValueChange={(v) => update("genre", v)}
            >
              <SelectTrigger
                id="ms-genre"
                className="w-full bg-background/60"
                aria-label="Genre"
                aria-invalid={!!errors.genre}
                aria-describedby={errors.genre ? "ms-genre-error" : undefined}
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
            id="ms-words"
            label="Word Count"
            required
            error={errors.wordCount}
          >
            <Input
              id="ms-words"
              name="wordCount"
              type="text"
              inputMode="numeric"
              value={form.wordCount}
              onChange={(e) => update("wordCount", e.target.value)}
              placeholder="e.g. 82,400"
              aria-invalid={!!errors.wordCount}
              aria-describedby={errors.wordCount ? "ms-words-error" : undefined}
              className="bg-background/60"
            />
          </Field>
        </div>

        {/* Synopsis */}
        <Field
          id="ms-synopsis"
          label="Synopsis"
          required
          error={errors.synopsis}
        >
          <Textarea
            id="ms-synopsis"
            name="synopsis"
            rows={4}
            value={form.synopsis}
            onChange={(e) => update("synopsis", e.target.value)}
            placeholder="Two or three sentences on the heart of your book."
            aria-invalid={!!errors.synopsis}
            aria-describedby={errors.synopsis ? "ms-synopsis-error" : undefined}
            className="bg-background/60 resize-none"
          />
        </Field>

        {/* Upload area (visual only — no file is uploaded) */}
        <div className="space-y-1.5">
          <Label
            htmlFor="ms-file"
            className="text-xs uppercase tracking-wider text-muted-foreground"
          >
            Manuscript file{" "}
            <span className="ml-2 text-[0.6rem] normal-case tracking-normal text-muted-foreground/60">
              (optional · visual only)
            </span>
          </Label>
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
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Attach manuscript — drag and drop or click to browse (visual only)"
            className={cn(
              "group relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 sm:p-8 cursor-pointer transition-all min-h-[120px]",
              dragging
                ? "border-gold bg-gold/5"
                : "border-border hover:border-gold/40 hover:bg-secondary/40"
            )}
          >
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-full transition-colors",
                dragging
                  ? "bg-gold/15 text-gold"
                  : "bg-secondary text-muted-foreground group-hover:text-gold"
              )}
            >
              <UploadCloud className="size-5" />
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
                {fileName ? "Click to replace" : "PDF · DOC · DOCX · TXT · EPUB — visual only"}
              </p>
            </div>
            <input
              ref={fileInputRef}
              id="ms-file"
              type="file"
              accept=".pdf,.doc,.docx,.txt,.epub"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setFileName(f.name);
              }}
            />
            {fileName && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFileName(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                aria-label="Clear selected file"
              >
                <X className="size-3" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          <Button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto h-11 px-7 rounded-full bg-gold text-ink hover:bg-gold/90 font-medium tracking-wide disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                Submit manuscript
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </motion.article>
  );
}

/* ─── Submissions list (localStorage-backed) ──────────── */

function SubmissionsList() {
  const [submissions, setSubmissions] = useState<ManuscriptSubmission[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(() => {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_KEY);
      if (raw) {
        const list = JSON.parse(raw) as ManuscriptSubmission[];
        if (Array.isArray(list)) {
          setSubmissions(list);
          setHydrated(true);
          return;
        }
      }
    } catch {
      /* ignore */
    }
    setSubmissions([]);
    setHydrated(true);
  }, []);

  useEffect(() => {
    refresh();
    // Cross-component notification (same-tab updates don't fire the
    // native `storage` event).
    window.addEventListener("cp-submissions-updated", refresh as EventListener);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("cp-submissions-updated", refresh as EventListener);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <header className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-mauve/10 text-mauve">
            <Inbox className="size-4" />
          </span>
          <div>
            <h2 className="font-display text-lg font-medium text-foreground">
              Your submissions
            </h2>
            <p className="text-xs text-muted-foreground">
              Stored on this device only — no account required.
            </p>
          </div>
        </div>
        {submissions.length > 0 && (
          <span className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-[0.7rem] text-muted-foreground tabular-nums">
            {submissions.length}{" "}
            {submissions.length === 1 ? "entry" : "entries"}
          </span>
        )}
      </header>

      {!hydrated ? (
        <div className="flex items-center justify-center py-10">
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        </div>
      ) : submissions.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center gap-2 py-10">
          <span className="flex size-12 items-center justify-center rounded-full bg-secondary/60 text-muted-foreground">
            <Inbox className="size-5" />
          </span>
          <p className="text-sm font-medium text-foreground">
            You haven&apos;t submitted any manuscripts yet.
          </p>
          <p className="text-xs text-muted-foreground max-w-xs">
            Use the form above to submit your first manuscript. Your
            submissions will appear here.
          </p>
        </div>
      ) : (
        <ul className="space-y-3 max-h-[28rem] overflow-y-auto cp-scroll">
          {submissions.map((s) => (
            <SubmissionRow key={s.id} submission={s} />
          ))}
        </ul>
      )}
    </motion.article>
  );
}

function SubmissionRow({ submission }: { submission: ManuscriptSubmission }) {
  const submittedDate = useMemo(() => {
    try {
      const d = new Date(submission.submittedAt);
      return d.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return submission.submittedAt;
    }
  }, [submission.submittedAt]);

  return (
    <li className="rounded-xl border border-border bg-background/40 p-4 transition-colors hover:border-gold/30">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-medium text-foreground truncate">
            {submission.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            by {submission.author} · {submission.genre} ·{" "}
            <span className="tabular-nums">{submission.wordCount}</span> words
          </p>
          {submission.synopsis && (
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2 text-pretty">
              {submission.synopsis}
            </p>
          )}
          {submission.fileName && (
            <p className="mt-1.5 inline-flex items-center gap-1 text-[0.7rem] text-muted-foreground/80">
              <FileText className="size-3" />
              {submission.fileName}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/5 px-2.5 py-0.5 text-[0.65rem] eyebrow text-gold">
            <span className="size-1.5 rounded-full bg-gold" />
            Submitted
          </span>
          <span className="inline-flex items-center gap-1 text-[0.65rem] text-muted-foreground">
            <Clock className="size-3" />
            {submittedDate}
          </span>
          {submission.trackingId && (
            <code className="text-[0.6rem] font-mono text-muted-foreground/80">
              {submission.trackingId}
            </code>
          )}
        </div>
      </div>

      {/* Honest progress tracker — only "Submitted" is shown with real data.
          Future stages are listed but marked as pending (no fabricated dates). */}
      <ol
        className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1.5 border-t border-border pt-3"
        aria-label="Submission progress"
      >
        {PIPELINE_STAGES.map((stage, i) => {
          const isDone = i < SUBMITTED_INDEX;
          const isCurrent = i === SUBMITTED_INDEX;
          return (
            <li
              key={stage.key}
              className="flex items-center gap-1.5"
              aria-current={isCurrent ? "step" : undefined}
            >
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.6rem] eyebrow",
                  isDone && "bg-sage/10 text-sage",
                  isCurrent && "bg-gold/15 text-gold",
                  !isDone && !isCurrent && "bg-secondary/60 text-muted-foreground/60"
                )}
              >
                {isDone && <CheckCircle2 className="size-2.5" />}
                {stage.label}
              </span>
              {i < PIPELINE_STAGES.length - 1 && (
                <span
                  className="text-muted-foreground/40 text-[0.6rem]"
                  aria-hidden
                >
                  →
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-[0.65rem] text-muted-foreground/70">
        Progress is updated by our editorial team — you&apos;ll hear from us
        within two business days of submission.
      </p>
    </li>
  );
}

/* ─── Sidebar: quick links ────────────────────────────── */

const SIDEBAR_LINKS = [
  { label: "Submission Guidelines", icon: Feather, href: "#submit-manuscript" },
  { label: "FAQ", icon: ArrowUpRight, href: "/#faq" },
  { label: "Pricing", icon: ArrowUpRight, href: "/#pricing" },
  { label: "Support", icon: LifeBuoy, href: "mailto:editorial@claudepublishing.com" },
];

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
      <nav aria-label="Workspace quick links">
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
          <span className="size-1.5 rounded-full bg-gold" />
          <span className="eyebrow text-gold text-[0.6rem]">Editorial Desk</span>
        </div>
        <p className="font-display text-lg font-medium">
          Questions about your submission?
        </p>
        <p className="mt-3 text-xs leading-relaxed text-parchment/70 text-pretty">
          We read every submission. If you have a question about the
          editorial process, your manuscript&apos;s status, or our
          partnership tiers, write to us directly.
        </p>

        <Button
          asChild
          className="mt-5 w-full rounded-full bg-gold text-ink hover:bg-gold/90 font-medium h-10"
        >
          <a href="mailto:editorial@claudepublishing.com">
            <LifeBuoy className="size-4" />
            Email Editorial
          </a>
        </Button>
      </div>
    </motion.aside>
  );
}
