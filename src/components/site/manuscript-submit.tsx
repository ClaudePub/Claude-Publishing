"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Copy,
  FileText,
  RefreshCw,
  UploadCloud,
  User,
  X,
  Sparkles,
  BarChart3,
  BookOpen,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { GENRES, type Genre } from "@/lib/books";
import { useToast } from "@/hooks/use-toast";

/**
 * Manuscript Submission — multi-step editorial intake form.
 *
 * A three-step wizard: Upload → Details → AI Analysis + Review & Submit.
 * On submit the card collapses into a success state with a generated
 * tracking ID.
 *
 * All state lives in `useState` — no API calls, no external stores.
 * Built to feel like the start of a serious editorial intake
 * conversation rather than a marketing form.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Role = "author" | "agent" | "editor";
type Referral = "agency" | "author-referral" | "press" | "search" | "other";

interface FormState {
  name: string;
  email: string;
  role: Role | "";
  organization: string;
  workingTitle: string;
  genre: Genre | "";
  wordCount: string;
  pitch: string;
  file: File | null;
  synopsis: string;
  referral: Referral | "";
  confirmRights: boolean;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const TOTAL_STEPS = 3;
const STEP_LABELS = ["Upload", "Details", "Analysis"] as const;

const ROLES: {
  value: Role;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  { value: "author", label: "Author", description: "Submitting your own work", icon: User },
  { value: "agent", label: "Agent", description: "On behalf of a client", icon: Briefcase },
  { value: "editor", label: "Imprint editor", description: "Acquiring for a list", icon: Building2 },
];

const REFERRAL_OPTIONS: { value: Referral; label: string }[] = [
  { value: "agency", label: "Agency referral" },
  { value: "author-referral", label: "Author referral" },
  { value: "press", label: "Press mention" },
  { value: "search", label: "Search" },
  { value: "other", label: "Other" },
];

const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MB
const ACCEPTED_EXT = [".pdf", ".doc", ".docx", ".txt", ".epub"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WORDS_PER_PAGE = 250;

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  role: "",
  organization: "",
  workingTitle: "",
  genre: "",
  wordCount: "",
  pitch: "",
  file: null,
  synopsis: "",
  referral: "",
  confirmRights: false,
};

const EASE = [0.22, 1, 0.36, 1] as const;

const stepVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -28 : 28 }),
};

// ---------------------------------------------------------------------------
// AI Analysis — simulated data
// ---------------------------------------------------------------------------

const AI_ANALYSIS = {
  voiceScore: 94.2,
  structuralRating: "A+",
  estimatedWords: 82400,
  comparableTitles: [
    "The Midnight Library — Matt Haig",
    "Circe — Madeline Miller",
    "The Goldfinch — Donna Tartt",
  ],
} as const;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function generateTrackingId(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const suffix = String(1000 + Math.floor(Math.random() * 9000));
  return `CP-${yyyy}-${mm}-${dd}-${suffix}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function hasValidExtension(name: string): boolean {
  const lower = name.toLowerCase();
  return ACCEPTED_EXT.some((ext) => lower.endsWith(ext));
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy approach
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Shared input styling — overrides the shadcn defaults to match the
// editorial gold-on-parchment aesthetic.
// ---------------------------------------------------------------------------

const inputClass =
  "h-auto rounded-md border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-[color,box-shadow] focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/20 aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-destructive/20";

const textareaClass =
  "min-h-24 rounded-md border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-[color,box-shadow] focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/20";

const selectTriggerClass =
  "h-auto w-full rounded-md border-border bg-background px-3.5 py-2.5 text-sm text-foreground data-[placeholder]:text-muted-foreground/70 transition-[color,box-shadow] focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/20";

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------

export function ManuscriptSubmit() {
  const [activeStep, setActiveStep] = React.useState(1);
  const [direction, setDirection] = React.useState(1);
  const [form, setForm] = React.useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [fileError, setFileError] = React.useState<string>("");
  const [isDragActive, setIsDragActive] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [trackingId, setTrackingId] = React.useState("");
  const [aiPhase, setAiPhase] = React.useState<"idle" | "analysing" | "done">("idle");
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // -- state helpers -------------------------------------------------------

  const update = React.useCallback(
    <K extends keyof FormState>(field: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
      if (field === "file") setFileError("");
    },
    []
  );

  const validateStep = React.useCallback(
    (step: number): boolean => {
      const next: Record<string, string> = {};
      if (step === 1) {
        if (!form.file)
          next.file = fileError || "Please attach your manuscript file.";
      } else if (step === 2) {
        if (!form.name.trim()) next.name = "Please enter your name.";
        if (!form.email.trim()) next.email = "Please enter your email address.";
        else if (!EMAIL_RE.test(form.email.trim()))
          next.email = "Please enter a valid email address.";
        if (!form.role) next.role = "Please select one.";
        if (!form.workingTitle.trim())
          next.workingTitle = "Please enter a working title.";
        if (!form.genre) next.genre = "Please select a genre.";
        if (form.wordCount.trim()) {
          const n = Number(form.wordCount);
          if (!Number.isFinite(n) || n < 0)
            next.wordCount = "Please enter a valid word count.";
        }
        if (!form.pitch.trim()) next.pitch = "Please add a one-line pitch.";
        else if (form.pitch.length > 280)
          next.pitch = "Pitch must be 280 characters or fewer.";
        if (form.synopsis.length > 1000)
          next.synopsis = "Synopsis must be 1,000 characters or fewer.";
      } else if (step === 3) {
        if (!form.confirmRights)
          next.confirmRights =
            "Please confirm you hold the rights to this manuscript.";
      }
      setErrors(next);
      return Object.keys(next).length === 0;
    },
    [form, fileError]
  );

  const goNext = React.useCallback(() => {
    if (!validateStep(activeStep)) return;
    if (activeStep < TOTAL_STEPS) {
      setDirection(1);
      setActiveStep((s) => s + 1);
    }
  }, [activeStep, validateStep]);

  const goBack = React.useCallback(() => {
    if (activeStep > 1) {
      setDirection(-1);
      setActiveStep((s) => s - 1);
    }
  }, [activeStep]);

  const jumpTo = React.useCallback(
    (step: number) => {
      if (step === activeStep) return;
      setDirection(step > activeStep ? 1 : -1);
      setActiveStep(step);
    },
    [activeStep]
  );

  const handleSubmit = React.useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!validateStep(TOTAL_STEPS)) return;
      const trackingId = generateTrackingId();
      setTrackingId(trackingId);
      setSubmitted(true);
      // Persist to the unified submissions store (Supabase-synced via API)
      try {
        await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "manuscript",
            name: form.name,
            email: form.email,
            bookTitle: form.workingTitle,
            message: form.pitch,
            genre: form.genre,
            role: form.role,
            organization: form.organization,
            wordCount: form.wordCount,
            synopsis: form.synopsis,
            referral: form.referral,
            trackingId,
            meta: { hasFile: !!form.file, fileName: form.file?.name },
          }),
        });
      } catch {
        // Non-blocking — the UI already shows the success state
      }
    },
    [validateStep, form]
  );

  const handleReset = React.useCallback(() => {
    setForm(INITIAL_STATE);
    setErrors({});
    setFileError("");
    setDirection(-1);
    setActiveStep(1);
    setSubmitted(false);
    setTrackingId("");
    setAiPhase("idle");
  }, []);

  // -- file handling -------------------------------------------------------

  const handleFile = React.useCallback(
    (file: File | null) => {
      if (!file) {
        update("file", null);
        return;
      }
      if (!hasValidExtension(file.name)) {
        setFileError(
          "Unsupported file type. Please upload a PDF, DOC, DOCX, TXT, or EPUB."
        );
        update("file", null);
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setFileError(
          `File is too large (${formatFileSize(
            file.size
          )}). Maximum size is 25 MB.`
        );
        update("file", null);
        return;
      }
      setFileError("");
      update("file", file);
    },
    [update]
  );

  const handleDrop = React.useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragActive(false);
      const file = e.dataTransfer.files?.[0] ?? null;
      handleFile(file);
    },
    [handleFile]
  );

  const openFilePicker = React.useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleDropZoneKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFilePicker();
      }
    },
    [openFilePicker]
  );

  // -- AI analysis simulation -----------------------------------------------

  React.useEffect(() => {
    if (activeStep === 3 && aiPhase === "idle" && form.file) {
      setAiPhase("analysing");
      const timer = setTimeout(() => setAiPhase("done"), 2200);
      return () => clearTimeout(timer);
    }
    if (activeStep !== 3 && aiPhase !== "idle") {
      setAiPhase("idle");
    }
  }, [activeStep, aiPhase, form.file]);

  // -- enter-to-continue on last text input of each step ------------------

  const enterToContinue = React.useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key !== "Enter") return;
      if (e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      goNext();
    },
    [goNext]
  );

  const ctrlEnterToContinue = React.useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key !== "Enter") return;
      if (!(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      goNext();
    },
    [goNext]
  );

  // -- success actions -----------------------------------------------------

  const handleCopyTracking = React.useCallback(async () => {
    const ok = await copyToClipboard(trackingId);
    if (ok) {
      toast({
        title: "Tracking ID copied",
        description: `${trackingId} saved to your clipboard.`,
      });
    } else {
      toast({
        title: "Couldn't copy automatically",
        description: `Please copy ${trackingId} manually.`,
        variant: "destructive",
      });
    }
  }, [trackingId, toast]);

  // -- derived display values ---------------------------------------------

  const wordCountNum = parseInt(form.wordCount, 10);
  const approxPages =
    Number.isFinite(wordCountNum) && wordCountNum > 0
      ? Math.round(wordCountNum / WORDS_PER_PAGE)
      : null;
  const roleLabel = form.role
    ? ROLES.find((r) => r.value === form.role)?.label ?? ""
    : "";
  const referralLabel = form.referral
    ? REFERRAL_OPTIONS.find((r) => r.value === form.referral)?.label ?? ""
    : "";

  // -----------------------------------------------------------------------
  // Render
  // -----------------------------------------------------------------------

  return (
    <section
      id="submit-manuscript"
      aria-label="Manuscript submission"
      className="relative py-24 sm:py-32 overflow-hidden section-reveal-top parchment-grain"
    >
      {/* Soft parchment glow at the top */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 50% 0%, rgba(197,160,89,0.06), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Manuscript Submission
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            Begin your editorial{" "}
            <span className="text-gradient-gold italic">intake.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Two minutes, three steps. Every submission is read by a senior
            editor — never by a queue.
          </motion.p>
        </div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative max-w-3xl mx-auto rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-[0_30px_80px_-50px_rgba(27,27,27,0.25)]"
        >
          {/* Subtle inner gold accent at top */}
          <div
            aria-hidden
            className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-24 bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          />

          {submitted ? (
            <SuccessState
              trackingId={trackingId}
              onCopy={handleCopyTracking}
              onReset={handleReset}
            />
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <ProgressIndicator
                activeStep={activeStep}
                onJump={jumpTo}
              />

              <div className="mt-8 min-h-[360px]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeStep}
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {activeStep === 1 && (
                      <StepFileUpload
                        form={form}
                        errors={errors}
                        fileError={fileError}
                        update={update}
                        handleFile={handleFile}
                        handleDrop={handleDrop}
                        isDragActive={isDragActive}
                        setIsDragActive={setIsDragActive}
                        fileInputRef={fileInputRef}
                        openFilePicker={openFilePicker}
                        onKeyDown={handleDropZoneKeyDown}
                      />
                    )}
                    {activeStep === 2 && (
                      <StepAuthorDetails
                        form={form}
                        errors={errors}
                        update={update}
                        approxPages={approxPages}
                        onEnterNext={enterToContinue}
                        onCtrlEnterNext={ctrlEnterToContinue}
                      />
                    )}
                    {activeStep === 3 && (
                      <StepAnalysisReview
                        form={form}
                        errors={errors}
                        roleLabel={roleLabel}
                        referralLabel={referralLabel}
                        approxPages={approxPages}
                        update={update}
                        onEdit={jumpTo}
                        aiPhase={aiPhase}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <Navigation
                activeStep={activeStep}
                onNext={goNext}
                onBack={goBack}
              />
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Progress indicator
// ---------------------------------------------------------------------------

function ProgressIndicator({
  activeStep,
  onJump,
}: {
  activeStep: number;
  onJump: (step: number) => void;
}) {
  const pct = ((activeStep - 1) / (TOTAL_STEPS - 1)) * 100;

  return (
    <>
      {/* Desktop: 3-circle horizontal indicator */}
      <ol
        aria-label="Submission progress"
        className="hidden sm:grid max-w-2xl mx-auto items-start"
        style={{
          gridTemplateColumns: "auto 1fr auto 1fr auto",
        }}
      >
        {STEP_LABELS.flatMap((label, i) => {
          const step = i + 1;
          const isComplete = step < activeStep;
          const isActive = step === activeStep;
          const items: React.ReactElement[] = [
            <li
              key={`step-${step}`}
              aria-current={isActive ? "step" : undefined}
              className="flex flex-col items-center text-center"
            >
              <button
                type="button"
                onClick={() => onJump(step)}
                aria-label={`Step ${step}: ${label}${
                  isActive ? " (current)" : isComplete ? " (completed)" : ""
                }`}
                className={cn(
                  "flex size-10 items-center justify-center rounded-full border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isComplete && "bg-gold/15 border-gold/40 text-gold",
                  isActive && "bg-gold border-gold text-ink",
                  !isComplete &&
                    !isActive &&
                    "border-border bg-card text-muted-foreground hover:border-gold/40 hover:text-foreground"
                )}
              >
                {isComplete ? (
                  <Check className="size-4" strokeWidth={2.5} />
                ) : (
                  <span className="font-display text-xs tracking-tight">
                    {String(step).padStart(2, "0")}
                  </span>
                )}
              </button>
              <span
                className={cn(
                  "mt-2 text-[0.7rem] uppercase tracking-wider font-medium",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </li>,
          ];

          if (i < STEP_LABELS.length - 1) {
            const filled = step + 1 <= activeStep;
            items.push(
              <li
                key={`line-${step}`}
                aria-hidden
                className="relative h-px bg-border mt-5 mx-3"
              >
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 bg-gold transition-all duration-500",
                    filled ? "w-full" : "w-0"
                  )}
                />
              </li>
            );
          }
          return items;
        })}
      </ol>

      {/* Mobile: Step X of 3 + thin gold progress bar */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="eyebrow text-gold">
            Step {activeStep} of {TOTAL_STEPS}
          </span>
          <span className="text-xs text-muted-foreground font-medium">
            {STEP_LABELS[activeStep - 1]}
          </span>
        </div>
        <div className="h-1 w-full rounded-full bg-border overflow-hidden">
          <motion.div
            className="h-full bg-gold"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.4, ease: EASE }}
          />
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Field primitives — keep label + input + error grouped consistently.
// ---------------------------------------------------------------------------

function FieldShell({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: React.ReactNode;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-gold ml-0.5" aria-hidden>
            *
          </span>
        ) : null}
      </Label>
      {children}
      {hint && !error ? (
        <div className="text-xs text-muted-foreground">{hint}</div>
      ) : null}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-xs text-destructive font-medium"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 1 — File Upload (enhanced drag-and-drop with gold glow)
// ---------------------------------------------------------------------------

function StepFileUpload({
  form,
  errors,
  fileError,
  update,
  handleFile,
  handleDrop,
  isDragActive,
  setIsDragActive,
  fileInputRef,
  openFilePicker,
  onKeyDown,
}: {
  form: FormState;
  errors: Record<string, string>;
  fileError: string;
  update: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
  handleFile: (file: File | null) => void;
  handleDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  isDragActive: boolean;
  setIsDragActive: (v: boolean) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  openFilePicker: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}) {
  const showError = fileError || errors.file;

  return (
    <div className="space-y-5">
      <StepHeading
        eyebrow="Step 01"
        title="Upload Manuscript"
        sub="Drop your manuscript below. We accept PDF, DOCX, and EPUB formats up to 25 MB."
      />

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_EXT.join(",")}
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Enhanced drop zone with gold glow */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">
          Manuscript file
          <span className="text-gold ml-0.5">*</span>
        </Label>
        <motion.div
          role="button"
          tabIndex={0}
          onClick={openFilePicker}
          onKeyDown={onKeyDown}
          onDragEnter={(e) => {
            e.preventDefault();
            setIsDragActive(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!isDragActive) setIsDragActive(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setIsDragActive(false);
          }}
          onDrop={handleDrop}
          aria-label={
            form.file
              ? `Selected file: ${form.file.name}, ${formatFileSize(
                  form.file.size
                )}. Click to replace.`
              : "Drop your manuscript here or click to browse"
          }
          aria-describedby={showError ? "ms-file-error" : undefined}
          animate={
            isDragActive
              ? { scale: 1.01, borderColor: "rgba(197,160,89,0.7)" }
              : { scale: 1 }
          }
          transition={{ duration: 0.2 }}
          className={cn(
            "relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 sm:p-10 cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-[180px]",
            isDragActive
              ? "border-gold bg-gold/8 shadow-[0_0_40px_-8px_rgba(197,160,89,0.35)]"
              : form.file
              ? "border-gold/40 bg-gold/5"
              : "border-border bg-background hover:border-gold/40 hover:bg-gold/[0.03]"
          )}
        >
          {/* Gold glow ring on drag */}
          <AnimatePresence>
            {isDragActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 rounded-xl ring-2 ring-gold/30 pointer-events-none"
                aria-hidden
              />
            )}
          </AnimatePresence>

          {form.file ? (
            <>
              <div className="flex size-12 items-center justify-center rounded-lg bg-gold/15 text-gold ring-1 ring-gold/20">
                <FileText className="size-6" />
              </div>
              <div className="text-center">
                <div className="font-medium text-sm text-foreground">
                  {form.file.name}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {formatFileSize(form.file.size)} · Click or drop to replace
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-destructive hover:text-destructive/80 transition-colors rounded-full px-3 py-1.5 hover:bg-destructive/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/30"
                aria-label={`Remove ${form.file.name}`}
              >
                <X className="size-3.5" />
                Remove file
              </button>
            </>
          ) : (
            <>
              <motion.div
                animate={isDragActive ? { y: -4 } : { y: 0 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "flex size-14 items-center justify-center rounded-xl transition-colors",
                  isDragActive
                    ? "bg-gold/20 text-gold"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <UploadCloud className="size-6" />
              </motion.div>
              <div className="text-center">
                <div className="font-medium text-sm text-foreground">
                  {isDragActive
                    ? "Drop your manuscript to upload"
                    : "Drag & drop your manuscript here"}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  or <span className="text-gold font-medium">click to browse</span> your files
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                {[".pdf", ".docx", ".epub"].map((ext) => (
                  <span
                    key={ext}
                    className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1 text-[0.65rem] uppercase tracking-wider font-medium text-muted-foreground"
                  >
                    {ext}
                  </span>
                ))}
                <span className="text-[0.65rem] text-muted-foreground">
                  up to 25 MB
                </span>
              </div>
            </>
          )}
        </motion.div>
        {showError ? (
          <p
            id="ms-file-error"
            role="alert"
            className="text-xs text-destructive font-medium"
          >
            {showError}
          </p>
        ) : null}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 2 — Author & Manuscript Details (combined)
// ---------------------------------------------------------------------------

function StepAuthorDetails({
  form,
  errors,
  update,
  approxPages,
  onEnterNext,
  onCtrlEnterNext,
}: {
  form: FormState;
  errors: Record<string, string>;
  update: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
  approxPages: number | null;
  onEnterNext: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onCtrlEnterNext: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <div className="space-y-5">
      <StepHeading
        eyebrow="Step 02"
        title="Author & Details"
        sub="Tell us who you are and describe your manuscript."
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <FieldShell
          id="ms-name"
          label="Your name"
          required
          error={errors.name}
        >
          <Input
            id="ms-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Eleanor Voss"
            className={inputClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "ms-name-error" : undefined}
          />
        </FieldShell>

        <FieldShell
          id="ms-email"
          label="Email address"
          required
          error={errors.email}
        >
          <Input
            id="ms-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="eleanor@vossletters.com"
            className={inputClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "ms-email-error" : undefined}
          />
        </FieldShell>
      </div>

      {/* Role radio cards */}
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-foreground">
          I am a<span className="text-gold ml-0.5">*</span>
        </legend>
        <div
          className="grid sm:grid-cols-3 gap-3"
          role="radiogroup"
          aria-label="I am a"
        >
          {ROLES.map((r) => {
            const id = `ms-role-${r.value}`;
            const selected = form.role === r.value;
            return (
              <div key={r.value}>
                <input
                  type="radio"
                  id={id}
                  name="role"
                  value={r.value}
                  checked={selected}
                  onChange={() => update("role", r.value)}
                  className="sr-only"
                  aria-label={r.label}
                />
                <label
                  htmlFor={id}
                  className={cn(
                    "block cursor-pointer rounded-lg border p-4 transition-all h-full focus-within:ring-2 focus-within:ring-gold/40 focus-within:ring-offset-2 focus-within:ring-offset-background",
                    selected
                      ? "border-gold bg-gold/5"
                      : "border-border bg-card hover:border-gold/40"
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <r.icon
                      className={cn(
                        "size-4",
                        selected ? "text-gold" : "text-muted-foreground"
                      )}
                    />
                    {selected && (
                      <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                    )}
                  </div>
                  <div className="font-medium text-sm text-foreground">
                    {r.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {r.description}
                  </div>
                </label>
              </div>
            );
          })}
        </div>
        {errors.role ? (
          <p
            id="ms-role-error"
            role="alert"
            className="text-xs text-destructive font-medium"
          >
            {errors.role}
          </p>
        ) : null}
      </fieldset>

      <FieldShell
        id="ms-organization"
        label="Organization (optional)"
        error={errors.organization}
      >
        <Input
          id="ms-organization"
          type="text"
          autoComplete="organization"
          value={form.organization}
          onChange={(e) => update("organization", e.target.value)}
          placeholder="Voss Literary Agency"
          className={inputClass}
          onKeyDown={onEnterNext}
        />
      </FieldShell>

      <FieldShell
        id="ms-working-title"
        label="Working title"
        required
        error={errors.workingTitle}
      >
        <Input
          id="ms-working-title"
          type="text"
          value={form.workingTitle}
          onChange={(e) => update("workingTitle", e.target.value)}
          placeholder="The Midnight Verdict"
          className={inputClass}
          aria-invalid={!!errors.workingTitle}
          aria-describedby={
            errors.workingTitle ? "ms-working-title-error" : undefined
          }
        />
      </FieldShell>

      <div className="grid sm:grid-cols-2 gap-4">
        <FieldShell
          id="ms-genre"
          label="Genre"
          required
          error={errors.genre}
        >
          <Select
            value={form.genre}
            onValueChange={(v) => update("genre", v as Genre)}
          >
            <SelectTrigger
              id="ms-genre"
              aria-label="Genre"
              className={selectTriggerClass}
              aria-invalid={!!errors.genre}
            >
              <SelectValue placeholder="Select a genre" />
            </SelectTrigger>
            <SelectContent>
              {GENRES.filter((g) => g !== "All").map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FieldShell>

        <FieldShell
          id="ms-word-count"
          label="Word count"
          hint={
            approxPages ? (
              <span>
                ≈{" "}
                <span className="font-medium text-foreground tabular-nums">
                  {approxPages.toLocaleString()}
                </span>{" "}
                pages
              </span>
            ) : (
              <span>≈ pages calculated at 250 words per page</span>
            )
          }
          error={errors.wordCount}
        >
          <Input
            id="ms-word-count"
            type="number"
            min={0}
            step={1000}
            inputMode="numeric"
            value={form.wordCount}
            onChange={(e) => update("wordCount", e.target.value)}
            placeholder="85,000"
            className={inputClass}
            aria-invalid={!!errors.wordCount}
            aria-describedby={
              errors.wordCount ? "ms-word-count-error" : undefined
            }
            onKeyDown={onEnterNext}
          />
        </FieldShell>
      </div>

      <FieldShell
        id="ms-pitch"
        label="One-line pitch"
        required
        error={errors.pitch}
        hint={
          <span
            className={cn(
              "tabular-nums",
              form.pitch.length > 280 ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {form.pitch.length} / 280
          </span>
        }
      >
        <Textarea
          id="ms-pitch"
          value={form.pitch}
          onChange={(e) => update("pitch", e.target.value)}
          placeholder="A verdict reached at midnight — and the forty years of silence that followed."
          maxLength={280}
          className={textareaClass}
          aria-invalid={!!errors.pitch}
          aria-describedby={errors.pitch ? "ms-pitch-error" : undefined}
          onKeyDown={onCtrlEnterNext}
        />
      </FieldShell>

      <FieldShell
        id="ms-synopsis"
        label="Synopsis (optional)"
        hint={
          <span
            className={cn(
              "tabular-nums",
              form.synopsis.length > 1000
                ? "text-destructive"
                : "text-muted-foreground"
            )}
          >
            {form.synopsis.length} / 1,000
          </span>
        }
        error={errors.synopsis}
      >
        <Textarea
          id="ms-synopsis"
          value={form.synopsis}
          onChange={(e) => update("synopsis", e.target.value)}
          placeholder="A two-paragraph synopsis. Spoilers welcome — our editors read to the end."
          maxLength={1000}
          className={cn(textareaClass, "min-h-32")}
          aria-invalid={!!errors.synopsis}
          aria-describedby={
            errors.synopsis ? "ms-synopsis-error" : undefined
          }
          onKeyDown={onCtrlEnterNext}
        />
      </FieldShell>

      <div className="space-y-1.5">
        <Label
          htmlFor="ms-referral"
          className="text-sm font-medium text-foreground"
        >
          How did you hear about us? (optional)
        </Label>
        <Select
          value={form.referral}
          onValueChange={(v) => update("referral", v as Referral)}
        >
          <SelectTrigger
            id="ms-referral"
            aria-label="How did you hear about us?"
            className={selectTriggerClass}
          >
            <SelectValue placeholder="Select a source" />
          </SelectTrigger>
          <SelectContent>
            {REFERRAL_OPTIONS.map((r) => (
              <SelectItem key={r.value} value={r.value}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 3 — AI Analysis Preview + Review & Submit
// ---------------------------------------------------------------------------

function StepAnalysisReview({
  form,
  errors,
  roleLabel,
  referralLabel,
  approxPages,
  update,
  onEdit,
  aiPhase,
}: {
  form: FormState;
  errors: Record<string, string>;
  roleLabel: string;
  referralLabel: string;
  approxPages: number | null;
  update: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
  onEdit: (step: number) => void;
  aiPhase: "idle" | "analysing" | "done";
}) {
  return (
    <div className="space-y-5">
      <StepHeading
        eyebrow="Step 03"
        title="AI Analysis & Review"
        sub="Our editorial AI has analysed your manuscript. Review the results and confirm below."
      />

      {/* AI Analysis Preview Card */}
      <div className="rounded-xl border border-gold/25 bg-gold/[0.03] overflow-hidden">
        {aiPhase === "analysing" && (
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-9 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Sparkles className="size-4" />
              </div>
              <div>
                <div className="font-display text-sm font-medium text-foreground">
                  Analysing manuscript…
                </div>
                <div className="text-xs text-muted-foreground">
                  Voice · Structure · Market positioning
                </div>
              </div>
            </div>
            {/* Progress bar */}
            <div className="h-2 w-full rounded-full bg-border overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-gold via-gold to-mauve rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "92%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
          </div>
        )}

        {aiPhase === "done" && (
          <div className="p-6 space-y-5">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3"
            >
              <div className="flex size-9 items-center justify-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/20">
                <Sparkles className="size-4" />
              </div>
              <div>
                <div className="font-display text-sm font-medium text-foreground">
                  Editorial AI Analysis
                </div>
                <div className="text-xs text-muted-foreground">
                  Preliminary scan complete
                </div>
              </div>
            </motion.div>

            {/* Metrics grid */}
            <div className="grid sm:grid-cols-2 gap-3">
              {/* Voice Consistency Score */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="size-3.5 text-gold" />
                  <span className="text-[0.65rem] uppercase tracking-wider font-medium text-muted-foreground">
                    Voice Consistency
                  </span>
                </div>
                <div className="font-display text-2xl font-medium text-gold tabular-nums">
                  {AI_ANALYSIS.voiceScore}%
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-gold/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-gold rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${AI_ANALYSIS.voiceScore}%` }}
                    transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                  />
                </div>
              </motion.div>

              {/* Structural Rating */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Layers className="size-3.5 text-mauve" />
                  <span className="text-[0.65rem] uppercase tracking-wider font-medium text-muted-foreground">
                    Structural Rating
                  </span>
                </div>
                <div className="font-display text-2xl font-medium text-mauve tabular-nums">
                  {AI_ANALYSIS.structuralRating}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  Exceptional narrative architecture
                </div>
              </motion.div>

              {/* Estimated Word Count */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="size-3.5 text-sage" />
                  <span className="text-[0.65rem] uppercase tracking-wider font-medium text-muted-foreground">
                    Est. Word Count
                  </span>
                </div>
                <div className="font-display text-2xl font-medium text-sage tabular-nums">
                  {AI_ANALYSIS.estimatedWords.toLocaleString()}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  ≈ {Math.round(AI_ANALYSIS.estimatedWords / 250).toLocaleString()} pages
                </div>
              </motion.div>

              {/* Comparable Titles */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="size-3.5 text-gold" />
                  <span className="text-[0.65rem] uppercase tracking-wider font-medium text-muted-foreground">
                    Comparable Titles
                  </span>
                </div>
                <ul className="space-y-1">
                  {AI_ANALYSIS.comparableTitles.map((title, i) => (
                    <li
                      key={i}
                      className="text-xs text-foreground/80 truncate"
                    >
                      <span className="text-gold mr-1 font-medium">{i + 1}.</span>
                      {title}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.55 }}
            >
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold/10 border border-gold/30 px-5 py-2.5 text-sm font-medium text-gold hover:bg-gold/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto"
                onClick={() => {
                  /* placeholder — in production this would request a full dossier */
                }}
              >
                <Sparkles className="size-3.5" />
                Request Full Editorial Dossier
              </button>
            </motion.div>
          </div>
        )}

        {aiPhase === "idle" && (
          <div className="p-6 text-center">
            <div className="text-sm text-muted-foreground">
              Analysis will begin once you reach this step.
            </div>
          </div>
        )}
      </div>

      {/* Review summary */}
      <div className="space-y-3">
        <SummaryGroup
          title="Author & Agency"
          onEdit={() => onEdit(2)}
        >
          <SummaryRow label="Name" value={form.name} />
          <SummaryRow label="Email" value={form.email} />
          <SummaryRow label="I am a" value={roleLabel} />
          <SummaryRow label="Organization" value={form.organization} />
        </SummaryGroup>

        <SummaryGroup
          title="Manuscript Details"
          onEdit={() => onEdit(2)}
        >
          <SummaryRow label="Title" value={form.workingTitle} />
          <SummaryRow label="Genre" value={form.genre} />
          <SummaryRow
            label="Word count"
            value={
              form.wordCount
                ? `${Number(form.wordCount).toLocaleString()} words${
                    approxPages
                      ? ` · ≈ ${approxPages.toLocaleString()} pages`
                      : ""
                  }`
                : ""
            }
          />
          <SummaryRow label="Pitch" value={form.pitch} />
        </SummaryGroup>

        <SummaryGroup
          title="File & Notes"
          onEdit={() => onEdit(1)}
        >
          <SummaryRow
            label="Manuscript"
            value={
              form.file
                ? `${form.file.name} · ${formatFileSize(form.file.size)}`
                : ""
            }
          />
          <SummaryRow
            label="Synopsis"
            value={
              form.synopsis
                ? form.synopsis.length > 140
                  ? `${form.synopsis.slice(0, 140)}…`
                  : form.synopsis
                : ""
            }
          />
          <SummaryRow label="Referral" value={referralLabel} />
        </SummaryGroup>
      </div>

      {/* Rights confirmation */}
      <div className="space-y-2">
        <label
          htmlFor="ms-confirm-rights"
          className="flex items-start gap-3 cursor-pointer rounded-lg border border-border bg-background p-4 transition-colors hover:border-gold/30"
        >
          <Checkbox
            id="ms-confirm-rights"
            checked={form.confirmRights}
            onCheckedChange={(v) => update("confirmRights", v === true)}
            className="mt-0.5 data-[state=checked]:bg-gold data-[state=checked]:border-gold data-[state=checked]:text-ink"
            aria-describedby={
              errors.confirmRights ? "ms-confirm-rights-error" : undefined
            }
          />
          <span className="text-sm text-muted-foreground leading-relaxed">
            I confirm I hold the rights to this manuscript and agree to the{" "}
            <span className="text-foreground font-medium">
              editorial review terms
            </span>
            .
          </span>
        </label>
        {errors.confirmRights ? (
          <p
            id="ms-confirm-rights-error"
            role="alert"
            className="text-xs text-destructive font-medium"
          >
            {errors.confirmRights}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function SummaryGroup({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-background/50 p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-display text-xs uppercase tracking-wider text-muted-foreground font-medium">
          {title}
        </h4>
        <button
          type="button"
          onClick={onEdit}
          className="text-xs font-medium text-gold hover:text-gold/80 transition-colors link-underline"
        >
          Edit
        </button>
      </div>
      <dl className="space-y-2 text-sm">{children}</dl>
    </div>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value?: React.ReactNode;
}) {
  const empty = !value || (typeof value === "string" && value.trim() === "");
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground shrink-0">{label}</dt>
      <dd className="text-foreground text-right min-w-0 break-words">
        {empty ? (
          <span className="text-muted-foreground/60 italic font-body">
            Not provided
          </span>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

function Navigation({
  activeStep,
  onNext,
  onBack,
}: {
  activeStep: number;
  onNext: () => void;
  onBack: () => void;
}) {
  const isLast = activeStep === TOTAL_STEPS;
  return (
    <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
      {activeStep > 1 ? (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>
      ) : (
        <span className="hidden sm:block" aria-hidden />
      )}
      <button
        type={isLast ? "submit" : "button"}
        onClick={isLast ? undefined : onNext}
        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink hover:bg-gold/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto"
      >
        {isLast ? "Submit for editorial review" : "Continue"}
        <ArrowRight className="size-4" />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Success state
// ---------------------------------------------------------------------------

function SuccessState({
  trackingId,
  onCopy,
  onReset,
}: {
  trackingId: string;
  onCopy: () => void;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="text-center py-6 sm:py-10"
    >
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="mx-auto flex size-16 items-center justify-center rounded-full bg-gold/15 ring-4 ring-gold/20"
      >
        <Check className="size-7 text-gold" strokeWidth={2.5} />
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-6 font-display text-2xl sm:text-3xl font-medium text-foreground text-balance"
      >
        Your submission is in our inbox.
      </motion.h3>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28 }}
        className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty max-w-md mx-auto"
      >
        An editor will respond within two business days. Your tracking ID is
        below.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.36 }}
        className="mt-6 inline-flex items-center gap-3 rounded-full border border-border bg-background px-5 py-2.5"
      >
        <span className="text-[0.65rem] uppercase tracking-wider text-muted-foreground font-medium">
          Tracking ID
        </span>
        <code className="font-mono text-sm text-foreground tabular-nums">
          {trackingId}
        </code>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.44 }}
        className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
      >
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink hover:bg-gold/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto"
        >
          <Copy className="size-4" />
          Save tracking ID
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-gold transition-colors link-underline w-full sm:w-auto justify-center"
        >
          <RefreshCw className="size-4" />
          Submit another manuscript
        </button>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Step heading
// ---------------------------------------------------------------------------

function StepHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub: string;
}) {
  return (
    <div className="mb-2">
      <span className="eyebrow text-gold">{eyebrow}</span>
      <h3 className="mt-2 font-display text-xl sm:text-2xl font-medium text-foreground">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-muted-foreground text-pretty">{sub}</p>
    </div>
  );
}

export default ManuscriptSubmit;
