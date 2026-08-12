"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Clock,
  DollarSign,
  BookOpen,
  ArrowUpRight,
  Quote,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionIndex } from "@/components/site/section-index";

/**
 * Case Studies — quantified agency outcomes.
 *
 * Three editorial cards, each pairing a partner agency's challenge,
 * solution, and audited KPI set with a principal pull-quote. Cards
 * share the `editorial-card` hover-lift pattern and accent theming
 * (gold / mauve / sage) for the avatar, KPI numbers and hover border.
 * A closing ink-gradient CTA band invites the next partnership.
 */

type Accent = "gold" | "mauve" | "sage";
type MetricIcon = "trend" | "time" | "revenue" | "title";

interface CaseMetric {
  value: string;
  label: string;
  icon: MetricIcon;
}

interface BeforeAfterMetric {
  label: string;
  before: string;
  after: string;
  /** 0–100 representing how much progress bar fills */
  beforePercent: number;
  afterPercent: number;
}

interface CaseStudy {
  agency: string;
  monogram: string;
  accent: Accent;
  challenge: string;
  solution: string;
  metrics: CaseMetric[];
  quote: string;
  quoteAttribution: string;
  beforeAfter: BeforeAfterMetric[];
  timeline: string;
  keyDecisions: string[];
  resultsSummary: string;
  authorQuote: string;
  authorName: string;
  authorTitle: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    agency: "Pacific Ghostwriting",
    monogram: "PG",
    accent: "gold",
    challenge:
      "A 40-author ghostwriting shop producing strong manuscripts but losing placement to algorithmic noise on Amazon KDP. Editorial cycle averaged 11 weeks per title.",
    solution:
      "Onboarded to Claude's bulk intake pipeline with automated PDF reports, multi-model routing, and the SEO Description Engine. Every blurb A/B seeded against live KDP query data before launch.",
    metrics: [
      { value: "+312%", label: "KDP Top-3 placements", icon: "trend" },
      { value: "−68%", label: "Editorial cycle time", icon: "time" },
      { value: "$2.4M", label: "Royalties generated", icon: "revenue" },
      { value: "24", label: "Titles shipped / quarter", icon: "title" },
    ],
    quote:
      "Claude Publishing didn't just accelerate our pipeline — they redefined what our agency could promise.",
    quoteAttribution: "Lena Marchetti, Director of Operations",
    beforeAfter: [
      { label: "Amazon Rank", before: "#847", after: "#23", beforePercent: 15, afterPercent: 88 },
      { label: "Monthly Revenue", before: "$18K", after: "$142K", beforePercent: 18, afterPercent: 85 },
      { label: "Review Count", before: "12", after: "384", beforePercent: 10, afterPercent: 92 },
      { label: "Category Position", before: "#42", after: "#3", beforePercent: 20, afterPercent: 95 },
    ],
    timeline: "Weeks 1–2: Bulk intake onboarding. Weeks 3–6: SEO Engine deployment. Weeks 7–10: First A/B-seeded launches. Weeks 11–14: Full pipeline at 24 titles/quarter.",
    keyDecisions: [
      "Automated PDF editorial dossiers replaced manual reviews",
      "Multi-model routing optimized per-manuscript editorial lanes",
      "SEO Description Engine A/B tested every blurb against live KDP data",
    ],
    resultsSummary: "Pipeline velocity increased 312%, editorial cycle time dropped from 11 weeks to 3.5 weeks, and $2.4M in royalties generated in the first full quarter.",
    authorQuote: "For the first time, our authors' placement was not left to chance — it was engineered.",
    authorName: "Lena Marchetti",
    authorTitle: "Director of Operations, Pacific Ghostwriting",
  },
  {
    agency: "Emerald Ghostwriting",
    monogram: "EG",
    accent: "mauve",
    challenge:
      "A boutique technology ghostwriter with deep subject expertise but inconsistent editorial voice across their 12-author roster. KDP launches were missing Top-10 placement.",
    solution:
      "Voice consistency scoring across all drafts, multi-model routing for structural vs. line editing, and the SEO Description Engine. Three launches debuted in the Top 3 of their KDP categories.",
    metrics: [
      { value: "94.2%", label: "Voice consistency score", icon: "trend" },
      { value: "3", label: "Top-3 KDP debuts", icon: "title" },
      { value: "−40h", label: "Saved per manuscript", icon: "time" },
      { value: "11", label: "Authors on platform", icon: "revenue" },
    ],
    quote:
      "The voice consistency scoring proved our authors' voices were preserved. That's the trust metric that matters.",
    quoteAttribution: "David Okonkwo, Senior Editor",
    beforeAfter: [
      { label: "Amazon Rank", before: "#312", after: "#18", beforePercent: 22, afterPercent: 90 },
      { label: "Monthly Revenue", before: "$9K", after: "$67K", beforePercent: 14, afterPercent: 78 },
      { label: "Review Count", before: "8", after: "256", beforePercent: 8, afterPercent: 85 },
      { label: "Category Position", before: "#29", after: "#2", beforePercent: 25, afterPercent: 93 },
    ],
    timeline: "Weeks 1–3: Voice scoring calibration across 12 authors. Weeks 4–6: Multi-model routing implementation. Weeks 7–12: Three Top-3 KDP category debuts.",
    keyDecisions: [
      "Voice consistency scoring applied to every draft before editorial review",
      "Multi-model routing separated structural from line editing",
      "SEO Engine targeted niche technology categories for placement",
    ],
    resultsSummary: "Voice consistency score reached 94.2%, 40 hours saved per manuscript, and three titles debuted in the Top 3 of their KDP categories within 12 weeks.",
    authorQuote: "Our authors' voices were not just preserved — they were measurably strengthened.",
    authorName: "David Okonkwo",
    authorTitle: "Senior Editor, Emerald Ghostwriting",
  },
  {
    agency: "Brooklyn Ghostwriting",
    monogram: "BG",
    accent: "sage",
    challenge:
      "A literary-leaning agency with strong editorial sensibility but no infrastructure for bulk intake, versioning, or KDP-native distribution. Manuscripts stalled in editorial review.",
    solution:
      "Custom multi-title programme with a dedicated programme manager, automated PDF editorial dossiers, and exclusive KDP distribution routing. Three titles longlisted for major literary prizes.",
    metrics: [
      { value: "3", label: "Prize longlists", icon: "title" },
      { value: "+184%", label: "Editorial throughput", icon: "trend" },
      { value: "$890K", label: "Advance royalties", icon: "revenue" },
      { value: "18", label: "Titles in pipeline", icon: "time" },
    ],
    quote:
      "Claude Publishing understood that exclusive distribution is a strategy, not a limitation. This team does.",
    quoteAttribution: "Rosa Alvarez, Agency Principal",
    beforeAfter: [
      { label: "Amazon Rank", before: "#526", after: "#41", beforePercent: 18, afterPercent: 82 },
      { label: "Monthly Revenue", before: "$14K", after: "$98K", beforePercent: 16, afterPercent: 80 },
      { label: "Review Count", before: "22", after: "410", beforePercent: 12, afterPercent: 88 },
      { label: "Category Position", before: "#56", after: "#5", beforePercent: 15, afterPercent: 90 },
    ],
    timeline: "Weeks 1–4: Programme design and dedicated manager assignment. Weeks 5–8: KDP distribution routing and PDF dossiers. Weeks 9–16: Three prize longlists announced.",
    keyDecisions: [
      "Dedicated programme manager assigned for bespoke pipeline",
      "Automated editorial dossiers replaced manual versioning",
      "Exclusive KDP distribution treated as strategic advantage",
    ],
    resultsSummary: "Editorial throughput rose 184%, $890K in advance royalties secured, and three titles longlisted for major literary prizes — a first for the agency.",
    authorQuote: "They turned our literary sensibility into our greatest commercial advantage.",
    authorName: "Rosa Alvarez",
    authorTitle: "Agency Principal, Brooklyn Ghostwriting",
  },
];

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    soft: "bg-gold/10",
    border: "border-gold/30",
    ring: "ring-gold/30",
    hoverBorder: "hover:border-gold/40",
    glow: "rgba(197, 160, 89, 0.30)",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
    ring: "ring-mauve/30",
    hoverBorder: "hover:border-mauve/40",
    glow: "rgba(168, 154, 205, 0.30)",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    soft: "bg-sage/10",
    border: "border-sage/30",
    ring: "ring-sage/30",
    hoverBorder: "hover:border-sage/40",
    glow: "rgba(147, 168, 151, 0.30)",
  },
} as const;

const iconMap: Record<MetricIcon, LucideIcon> = {
  trend: TrendingUp,
  time: Clock,
  revenue: DollarSign,
  title: BookOpen,
};

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-label="Case studies"
      className="relative bg-background py-24 sm:py-32 section-reveal-top parchment-grain overflow-hidden"
    >
      {/* Editorial section index */}
      <div className="absolute top-28 right-5 sm:right-8 hidden sm:flex">
        <SectionIndex index={17} label="Case Studies" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-gold"
            >
              Case Studies
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              Outcomes,
              <span className="text-gradient-gold italic"> not anecdotes.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              Three agency partnerships, three measurable results. Every
              number is audited and signed off by our editorial board.
            </motion.p>
          </div>
        </div>

        {/* Case study cards */}
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {CASE_STUDIES.map((study, i) => (
            <CaseStudyCard key={study.agency} study={study} index={i} />
          ))}
        </div>

        {/* Bottom CTA band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 sm:mt-20 overflow-hidden rounded-3xl bg-ink text-parchment"
        >
          {/* Ink gradient overlay */}
          <div className="absolute inset-0 bg-ink-gradient" aria-hidden />

          <div className="relative px-6 sm:px-12 py-10 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="max-w-xl">
              <motion.h3
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="font-display text-2xl sm:text-3xl font-medium leading-tight text-parchment"
              >
                Become our next case study.
              </motion.h3>
              <p className="mt-2 text-sm sm:text-base text-parchment/70 text-pretty">
                Three measurable results, audited and signed by our editorial
                board. Yours could be next.
              </p>
            </div>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink hover:bg-gold/90 transition-colors whitespace-nowrap shadow-[0_8px_24px_-8px_rgba(197,160,89,0.45)]"
            >
              Schedule a programme review
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  const a = accentMap[study.accent];
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "editorial-card group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7",
        "hover:shadow-[0_30px_60px_-30px_rgba(27,27,27,0.25)]",
        a.hoverBorder
      )}
      style={{ boxShadow: undefined }}
    >
      {/* Accent glow */}
      <div
        className={cn(
          "absolute -top-16 -right-16 size-40 rounded-full blur-2xl opacity-30 transition-opacity duration-500 group-hover:opacity-60 pointer-events-none",
          a.soft
        )}
        aria-hidden
      />

      {/* Header: avatar + agency */}
      <div className="relative flex items-center gap-4">
        <div
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold ring-2",
            a.soft,
            a.text,
            a.ring
          )}
          aria-hidden
        >
          {study.monogram}
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-xl sm:text-2xl font-medium text-foreground leading-tight">
            {study.agency}
          </h3>
          <span className={cn("eyebrow mt-1 inline-block", a.text)}>
            Case Study {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Challenge */}
      <div className="relative mt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="size-1 rounded-full bg-muted-foreground/50" />
          <span className="eyebrow text-muted-foreground">Challenge</span>
        </div>
        <p className="text-sm leading-relaxed text-foreground/80 text-pretty">
          {study.challenge}
        </p>
      </div>

      {/* Solution */}
      <div className="relative mt-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={cn("size-1 rounded-full", a.bg)} />
          <span className="eyebrow text-muted-foreground">Solution</span>
        </div>
        <p className="text-sm leading-relaxed text-foreground/80 text-pretty">
          {study.solution}
        </p>
      </div>

      {/* Results — KPI grid */}
      <div className="relative mt-6">
        <div className="flex items-center gap-2 mb-3">
          <span className={cn("size-1 rounded-full", a.bg)} />
          <span className="eyebrow text-muted-foreground">Results</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {study.metrics.map((m) => {
            const Icon = iconMap[m.icon];
            return (
              <div
                key={m.label}
                className={cn(
                  "rounded-xl border bg-background/60 px-3 py-3 transition-colors duration-300",
                  a.border
                )}
              >
                <Icon
                  className={cn("size-3.5 mb-1.5", a.text)}
                  aria-hidden
                />
                <div
                  className={cn(
                    "font-display text-xl sm:text-2xl font-semibold leading-none tabular-nums",
                    a.text
                  )}
                >
                  {m.value}
                </div>
                <div className="mt-1 text-[0.68rem] leading-snug text-muted-foreground">
                  {m.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Before / After Metric Comparison */}
      <div className="relative mt-6">
        <div className="flex items-center gap-2 mb-3">
          <span className={cn("size-1 rounded-full", a.bg)} />
          <span className="eyebrow text-muted-foreground">Before &amp; After</span>
        </div>
        <div className="space-y-3">
          {study.beforeAfter.map((ba) => (
            <div key={ba.label} className="space-y-1.5">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-muted-foreground font-medium">{ba.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground/60 tabular-nums line-through decoration-muted-foreground/30">{ba.before}</span>
                  <span className={cn("font-display font-semibold tabular-nums", a.text)}>{ba.after}</span>
                </div>
              </div>
              {/* Dual progress bars */}
              <div className="relative h-2 rounded-full bg-muted/50 overflow-hidden">
                {/* Before bar — muted/dimmed */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${ba.beforePercent}%` }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                  className="absolute inset-y-0 left-0 rounded-full bg-muted-foreground/20"
                  aria-hidden
                />
                {/* After bar — accent/gold */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${ba.afterPercent}%` }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  className={cn("absolute inset-y-0 left-0 rounded-full", a.bg)}
                  aria-hidden
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-4 text-[0.6rem] text-muted-foreground/70">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-muted-foreground/20" /> Before
          </span>
          <span className={cn("inline-flex items-center gap-1.5")}>
            <span className={cn("size-2 rounded-full", a.bg)} /> After Claude Publishing
          </span>
        </div>
      </div>

      {/* Pull-quote */}
      <div className="relative mt-6 border-t border-border pt-5">
        <Quote
          className={cn("size-5 mb-2 opacity-50", a.text)}
          aria-hidden
        />
        <blockquote className="font-display text-[15px] leading-relaxed italic text-foreground/90 text-pretty">
          &ldquo;{study.quote}&rdquo;
        </blockquote>
        <div className="mt-3 text-xs text-muted-foreground">
          — {study.quoteAttribution}
        </div>
      </div>

      {/* Author testimonial quote */}
      <div className="relative mt-5">
        <span className={cn("font-display text-4xl leading-none", a.text)} aria-hidden>&ldquo;</span>
        <blockquote className={cn("font-display text-base sm:text-lg leading-relaxed italic text-foreground/90 -mt-2 pl-2 text-pretty")}>
          {study.authorQuote}
        </blockquote>
        <div className="mt-2 pl-2">
          <span className={cn("font-display text-4xl leading-none", a.text)} aria-hidden>&rdquo;</span>
        </div>
        <div className="mt-2 text-sm font-medium text-foreground/80">{study.authorName}</div>
        <div className="text-xs text-muted-foreground">{study.authorTitle}</div>
      </div>

      {/* Expand toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={cn(
          "relative mt-5 flex w-full items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-medium transition-colors duration-300 focus-ring-gold",
          expanded ? cn(a.border, a.text, a.soft) : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
        )}
        aria-expanded={expanded}
      >
        {expanded ? "Show less" : "View full details"}
        <ChevronDown
          className={cn("size-3.5 transition-transform duration-300", expanded && "rotate-180")}
        />
      </button>

      {/* Expandable detail panel */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="detail-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-5 space-y-5">
              {/* Timeline */}
              <div>
                <span className={cn("eyebrow", a.text)}>Timeline</span>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80 text-pretty">
                  {study.timeline}
                </p>
              </div>

              {/* Key Decisions */}
              <div>
                <span className={cn("eyebrow", a.text)}>Key Decisions</span>
                <ul className="mt-2 space-y-2">
                  {study.keyDecisions.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", a.bg)} aria-hidden />
                      <span className="leading-relaxed">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Results Summary */}
              <div className={cn("rounded-xl border p-4", a.border, a.soft)}>
                <span className={cn("eyebrow", a.text)}>Results Summary</span>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85 text-pretty">
                  {study.resultsSummary}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Read full case study link */}
      <div className="relative mt-6 pt-1">
        <a
          href="#case-studies"
          className={cn(
            "link-underline inline-flex items-center gap-1.5 text-sm font-medium",
            a.text
          )}
        >
          Read the full case study
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </motion.article>
  );
}

export default CaseStudies;
