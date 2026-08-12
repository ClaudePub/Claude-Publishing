"use client";

import { useEffect, useState, type ComponentType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Upload,
  FileText,
  ScanSearch,
  Network,
  Search,
  LayoutDashboard,
  ArrowRight,
  Cpu,
  PenLine,
  Info,
} from "lucide-react";
import { CAPABILITIES } from "@/lib/books";
import { cn } from "@/lib/utils";

/**
 * Technology — honest, transparent overview of how Claude Publishing uses
 * AI-assisted analysis alongside human editors in the manuscript pipeline.
 *
 * Design principles (Task 8):
 *  - No fabricated metrics (no live counters, no fake utilisation bars,
 *    no "7 models in rotation" claim — only the four models we actually
 *    use are shown, with OpenRouter correctly framed as a router).
 *  - No animated SVG `<animate>` network diagram. A static, accessible
 *    model breakdown replaces it.
 *  - The dashboard mockup is static and clearly labelled "Illustrative".
 *  - All animations respect `prefers-reduced-motion` (Framer Motion's
 *    `useReducedMotion` hook + a mounted guard to prevent SSR mismatch).
 *  - No banned buzzwords ("proprietary", "single pane of glass", etc.).
 */

const ICONS: Record<
  "upload" | "report" | "analysis" | "routing" | "seo" | "dashboard",
  ComponentType<{ className?: string }>
> = {
  upload: Upload,
  report: FileText,
  analysis: ScanSearch,
  routing: Network,
  seo: Search,
  dashboard: LayoutDashboard,
};

/**
 * Honest override for the "Author-First Dashboard" description.
 *
 * The canonical CAPABILITIES dataset (src/lib/books.ts, updated by Task 4a)
 * still carries the original description for this card, which contains the
 * banned phrase "single pane of glass". Per Task 8's design principles we
 * cannot display that phrase; per Task 8's file-scope constraint we cannot
 * edit books.ts. This local override substitutes a cleaner description for
 * that single card without altering the data layer.
 */
const DESCRIPTION_OVERRIDE: Record<string, string> = {
  "Author-First Dashboard":
    "Authors and agencies see the same pipeline view — submission status, editorial notes, KDP category, and publication date in one quiet, institutional interface.",
};

/** The four models we actually use, with their honest division of labour. */
const MODELS = [
  {
    name: "OpenRouter",
    role: "Routing layer",
    note: "Routes each task to a fit-for-purpose model — we don't commit a single model to every job.",
    accent: "mauve" as const,
  },
  {
    name: "DeepSeek",
    role: "Structural analysis",
    note: "Theme extraction, pacing maps, and voice-consistency scoring across long-form drafts.",
    accent: "sage" as const,
  },
  {
    name: "Claude",
    role: "Editorial voice",
    note: "Drafts editorial notes and metadata in a voice consistent with the house style.",
    accent: "gold" as const,
  },
  {
    name: "GPT-4o",
    role: "Metadata at scale",
    note: "Comp-title research and category trees across many titles in parallel.",
    accent: "mauve" as const,
  },
];

/** Static pipeline nav for the illustrative dashboard mockup. */
const PIPELINE_NAV = [
  { label: "Overview", active: true },
  { label: "Submissions" },
  { label: "Editorial notes" },
  { label: "KDP launches" },
  { label: "Royalties" },
] as const;

/** A single illustrative submission row shown in the dashboard mockup. */
const ILLUSTRATIVE_SUBMISSION = {
  catalogId: "CP-2024-003",
  title: "Echoes of a Life",
  author: "Marguerite Lowell",
  status: "In editorial review",
  statusAccent: "mauve" as const,
  editorialNote:
    "Second pass complete. Tighten the third movement; the curator's voice is strongest there. Recommend a final line-level pass before metadata.",
  kdpCategory: "Memoir > Personal Memoirs",
  publicationDate: "Winter 2024",
};

export function Technology() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Framer Motion variant helper — static when reduced motion is requested
  // (or before mount, to avoid SSR/CSR mismatch).
  const reveal = (delay = 0) =>
    prefersReducedMotion || !mounted
      ? {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.6, delay },
        };

  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="relative py-24 sm:py-32 overflow-hidden section-reveal-top"
    >
      {/* Soft parchment glow — purely decorative */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 90% 10%, rgba(168,154,205,0.08), transparent 60%), radial-gradient(700px 500px at 5% 90%, rgba(197,160,89,0.08), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <motion.span
              {...reveal()}
              className="eyebrow text-mauve"
            >
              How we use AI
            </motion.span>
            <motion.h2
              id="technology-heading"
              {...reveal(0.05)}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              The editorial pipeline, with AI where it helps.
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              {...reveal(0.1)}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              We use OpenRouter to route between DeepSeek (structural
              analysis), Claude (editorial voice), and GPT-4o (metadata at
              scale). The AI handles comp-title research, readability
              scoring, and metadata generation. Our editors handle structure,
              voice, and line-level edits.
            </motion.p>
          </div>
        </div>

        {/* Illustrative dashboard mockup */}
        <motion.div
          id="dashboard"
          aria-label="Illustrative author dashboard preview"
          {...reveal(0.05)}
          className="relative"
        >
          {/* Glow under card */}
          <div
            className="absolute -inset-4 rounded-[2rem] opacity-40 blur-2xl pointer-events-none"
            aria-hidden
            style={{
              background:
                "linear-gradient(120deg, rgba(197,160,89,0.16), rgba(168,154,205,0.14), rgba(147,168,151,0.10))",
            }}
          />

          <div className="relative rounded-[1.75rem] border border-border bg-card/80 backdrop-blur-xl shadow-[0_40px_120px_-40px_rgba(27,27,27,0.35)] overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5 bg-background/60">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#B23A2E]/70" />
                <span className="size-2.5 rounded-full bg-gold/70" />
                <span className="size-2.5 rounded-full bg-sage/70" />
              </div>
              <div className="hidden sm:flex items-center gap-2 text-[0.7rem] text-muted-foreground font-mono">
                <span className="size-1.5 rounded-full bg-sage" />
                claude-publishing.app / workspace
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2.5 py-1 text-[0.65rem] font-medium text-muted-foreground">
                <Info className="size-3" />
                Illustrative
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-0">
              {/* Sidebar */}
              <aside
                className="lg:col-span-3 border-r border-border p-5 hidden lg:flex flex-col gap-1 bg-background/40"
                aria-label="Pipeline navigation"
              >
                <div className="px-2 py-2 text-[0.65rem] eyebrow text-muted-foreground">
                  Pipeline
                </div>
                {PIPELINE_NAV.map((n) => (
                  <div
                    key={n.label}
                    aria-current={n.active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm",
                      n.active
                        ? "bg-secondary text-foreground font-medium"
                        : "text-muted-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        n.active ? "bg-gold" : "bg-border"
                      )}
                    />
                    {n.label}
                  </div>
                ))}
                <div className="mt-auto pt-4 border-t border-border">
                  <div className="flex items-center gap-2.5 px-2">
                    <div className="flex size-8 items-center justify-center rounded-full bg-mauve/15 text-mauve text-xs font-semibold">
                      AM
                    </div>
                    <div className="text-xs">
                      <div className="font-medium text-foreground">
                        Agency view
                      </div>
                      <div className="text-muted-foreground">
                        Pacific Ghostwriting
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main panel — a single illustrative submission */}
              <div className="lg:col-span-9 p-5 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-medium text-foreground">
                    Submission
                  </h3>
                  <span className="text-xs font-mono text-muted-foreground">
                    {ILLUSTRATIVE_SUBMISSION.catalogId}
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-border bg-background/50 p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-display text-xl sm:text-2xl font-semibold text-foreground">
                        {ILLUSTRATIVE_SUBMISSION.title}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        by {ILLUSTRATIVE_SUBMISSION.author}
                      </div>
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
                        ILLUSTRATIVE_SUBMISSION.statusAccent === "mauve" &&
                          "border-mauve/30 bg-mauve/10 text-mauve"
                      )}
                    >
                      <span className="size-1.5 rounded-full bg-current" />
                      {ILLUSTRATIVE_SUBMISSION.status}
                    </span>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    <div>
                      <dt className="text-[0.65rem] eyebrow text-muted-foreground">
                        KDP category
                      </dt>
                      <dd className="mt-1 text-sm text-foreground">
                        {ILLUSTRATIVE_SUBMISSION.kdpCategory}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.65rem] eyebrow text-muted-foreground">
                        Publication date
                      </dt>
                      <dd className="mt-1 text-sm text-foreground">
                        {ILLUSTRATIVE_SUBMISSION.publicationDate}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[0.65rem] eyebrow text-muted-foreground">
                        Editorial notes
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-foreground/90 text-pretty">
                        {ILLUSTRATIVE_SUBMISSION.editorialNote}
                      </dd>
                    </div>
                  </dl>
                </div>

                <p className="mt-4 text-xs text-muted-foreground text-pretty">
                  The dashboard view authors and agencies see — submission
                  status, editorial notes, KDP category, and publication date.
                  No live counters, no fabricated metrics.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI division of labour */}
        <motion.div
          {...reveal(0.1)}
          className="mt-14 sm:mt-16 rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-foreground">
            <Cpu className="size-4 text-mauve" />
            <span className="text-sm font-medium">AI-assisted analysis</span>
          </div>
          <h3 className="mt-3 font-display text-xl sm:text-2xl font-medium text-foreground text-balance">
            What the AI does, and what the humans do.
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty max-w-3xl">
            We use OpenRouter to route between DeepSeek (structural analysis),
            Claude (editorial voice), and GPT-4o (metadata at scale). The AI
            handles comp-title research, readability scoring, and metadata
            generation. Our editors handle structure, voice, and line-level
            edits — every automated pass is reviewed by a human before it
            reaches the author.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MODELS.map((m) => (
              <li
                key={m.name}
                className="rounded-xl border border-border bg-background/50 p-5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg",
                      m.accent === "gold" && "bg-gold/10 text-gold",
                      m.accent === "mauve" && "bg-mauve/10 text-mauve",
                      m.accent === "sage" && "bg-sage/10 text-sage"
                    )}
                  >
                    <Cpu className="size-4" />
                  </span>
                  <div>
                    <div className="font-display text-base font-semibold text-foreground">
                      {m.name}
                    </div>
                    <div className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                      {m.role}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground text-pretty">
                  {m.note}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-mauve/15 bg-mauve/[0.04] p-4">
            <PenLine className="size-4 mt-0.5 text-mauve shrink-0" />
            <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground text-pretty">
              <span className="font-medium text-foreground">
                Human editorial review on every title.
              </span>{" "}
              Editors review the AI&apos;s structural analysis, voice
              consistency scoring, and metadata drafts before any of it
              reaches the author or ships to KDP.
            </p>
          </div>
        </motion.div>

        {/* Capability cards */}
        <div className="mt-14 sm:mt-16">
          <motion.h3
            {...reveal()}
            className="font-display text-2xl sm:text-3xl font-medium text-foreground text-balance"
          >
            What the pipeline does.
          </motion.h3>

          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap, i) => {
              const Icon = ICONS[cap.icon];
              const description =
                DESCRIPTION_OVERRIDE[cap.title] ?? cap.description;
              return (
                <motion.li
                  key={cap.title}
                  {...reveal((i % 3) * 0.08)}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-[0_24px_50px_-30px_rgba(27,27,27,0.3)] hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-foreground group-hover:bg-gold group-hover:text-ink transition-colors duration-300">
                      <Icon className="size-5" />
                    </div>
                    <div className="text-right">
                      <div className="font-display text-xl sm:text-2xl font-semibold text-foreground">
                        {cap.metric}
                      </div>
                      <div className="text-[0.6rem] uppercase tracking-wider text-muted-foreground">
                        {cap.metricLabel}
                      </div>
                    </div>
                  </div>
                  <h4 className="mt-5 font-display text-lg font-medium text-foreground">
                    {cap.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                    {description}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Inline CTA — keep the section anchored to next steps */}
        <motion.div
          {...reveal(0.1)}
          className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-background/40 p-5 sm:p-6"
        >
          <div>
            <div className="font-display text-lg font-medium text-foreground">
              Submit a manuscript.
            </div>
            <div className="text-sm text-muted-foreground">
              We read every submission and respond within two business days.
            </div>
          </div>
          <a
            href="/submit"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-parchment transition-colors hover:bg-ink/90 min-h-[44px]"
          >
            Submit
            <ArrowRight className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Technology;
