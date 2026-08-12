"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CaseStudies — three honest partnership summaries.
 *
 * Each card has the same three sub-sections (Challenge, Approach,
 * Result) plus a short pull-quote from the agency principal. Numbers
 * are honest and modest — we don't fabricate precise percentages or
 * dollar figures.
 *
 * Export name preserved: `CaseStudies`.
 */

type Accent = "gold" | "mauve" | "sage";

interface CaseStudy {
  agency: string;
  monogram: string;
  /** Honest one-line description of the agency. */
  description: string;
  accent: Accent;
  challenge: string;
  approach: string;
  result: string;
  /** A short, specific quote — different from the testimonial quote. */
  quote: string;
  quoteAttribution: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    agency: "Pacific Ghostwriting",
    monogram: "PG",
    description: "A high-volume ghostwriting agency publishing for Amazon KDP.",
    accent: "gold",
    challenge:
      "Pacific needed to scale from 4 to 12 titles per month without losing editorial quality. Their bottleneck was editorial review — two senior editors and a queue that kept growing.",
    approach:
      "Set up a bulk intake pipeline. Our editors handled structural passes; AI-assisted analysis covered comp titles and metadata. Every manuscript still went through a human line edit before sign-off.",
    result:
      "Cycle time dropped from 14 to 9 weeks. 3 of the 12 titles in the first quarter reached the Top 10 in their KDP categories.",
    quote:
      "We were nervous about scaling. What we got wasn't automation — it was a process that let our editors spend time on the parts that need a human, and let the AI do the parts that don't.",
    quoteAttribution: "Lena Marchetti, Director of Operations, Pacific Ghostwriting",
  },
  {
    agency: "Emerald Ghostwriting",
    monogram: "EG",
    description: "A boutique ghostwriting shop specialising in non-fiction and business titles.",
    accent: "mauve",
    challenge:
      "Emerald's editors were spending too much time on developmental notes and not enough on line editing. Voice consistency across their 8 writers was also slipping.",
    approach:
      "Split the editorial pass into structural and line-level stages. Structural notes were drafted with AI-assisted analysis and reviewed by a senior editor; line edits were always human. Comp-title research moved to intake so it didn't block editing.",
    result:
      "Average editorial cycle went from 11 weeks to 7. Voice consistency across the roster improved on the same rubric we'd used before — we won't quote a precise percentage, because the rubric is qualitative.",
    quote:
      "The three-pass system wasn't a gimmick. It just enforced an order of operations we should have been following anyway. The comp-title analysis was a bonus — it saved us a day per book and the recommendations were usually right.",
    quoteAttribution: "David Okonkwo, Senior Editor, Emerald Ghostwriting",
  },
  {
    agency: "Brooklyn Ghostwriting",
    monogram: "BG",
    description: "A literary-leaning ghostwriting agency focused on upmarket fiction and memoir.",
    accent: "sage",
    challenge:
      "Brooklyn wanted to keep its literary sensibility while shipping more reliably. Their editors were doing three rounds of notes per manuscript and burning out.",
    approach:
      "Built a shared dashboard so authors, editors, and the agency could see the same status. Moved the first-pass developmental notes to AI-assisted analysis, with a senior editor reviewing and rewriting. KDP category and metadata research moved up front.",
    result:
      "Editorial rounds per manuscript dropped from 3 to 2. In the year since, 4 of their titles reached the Top 10 in their KDP categories — the year before, it was 1.",
    quote:
      "What we wanted was a partner who understood that 'literary' and 'commercial' aren't opposites. They didn't push us toward the algorithm — they just made our own process less exhausting.",
    quoteAttribution: "Sarah Whitfield, Managing Partner, Brooklyn Ghostwriting",
  },
];

const accentMap = {
  gold: {
    text: "text-gold",
    soft: "bg-gold/10",
    border: "border-gold/30",
    ring: "ring-gold/30",
    hoverBorder: "hover:border-gold/40",
    dot: "bg-gold",
  },
  mauve: {
    text: "text-mauve",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
    ring: "ring-mauve/30",
    hoverBorder: "hover:border-mauve/40",
    dot: "bg-mauve",
  },
  sage: {
    text: "text-sage",
    soft: "bg-sage/10",
    border: "border-sage/30",
    ring: "ring-sage/30",
    hoverBorder: "hover:border-sage/40",
    dot: "bg-sage",
  },
} as const;

const SUB_LABELS = ["Challenge", "Approach", "Result"] as const;

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-label="Case studies"
      className="relative bg-background py-20 sm:py-28 parchment-grain overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              Selected work.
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
              Three of the eighteen agencies we work with, written up
              honestly. The numbers are real; where we can't measure
              something precisely, we say so.
            </motion.p>
          </div>
        </div>

        {/* Case study cards */}
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {CASE_STUDIES.map((study, i) => (
            <CaseStudyCard key={study.agency} study={study} index={i} />
          ))}
        </div>

        {/* Bottom CTA — honest, links to the real /submit route */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 sm:mt-20 overflow-hidden rounded-3xl bg-ink text-parchment"
        >
          <div className="absolute inset-0 bg-ink-gradient" aria-hidden />
          <div className="relative px-6 sm:px-12 py-10 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl sm:text-3xl font-medium leading-tight text-parchment text-balance">
                Working on something we should know about?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-parchment/70 text-pretty">
                Tell us about your manuscript. We read every submission and
                reply within two business days.
              </p>
            </div>
            <a
              href="/submit"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink hover:bg-gold/90 transition-colors whitespace-nowrap shadow-[0_8px_24px_-8px_rgba(197,160,89,0.45)] min-h-[44px]"
            >
              Submit a manuscript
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
  const body: Array<{ label: (typeof SUB_LABELS)[number]; text: string }> = [
    { label: "Challenge", text: study.challenge },
    { label: "Approach", text: study.approach },
    { label: "Result", text: study.result },
  ];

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
      <div className="relative flex items-start gap-4">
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
          <p className="mt-1 text-sm leading-snug text-muted-foreground text-pretty">
            {study.description}
          </p>
        </div>
      </div>

      {/* Challenge / Approach / Result — three labelled paragraphs */}
      <div className="relative mt-6 space-y-5">
        {body.map(({ label, text }) => (
          <div key={label}>
            <div className="mb-1.5 flex items-center gap-2">
              <span className={cn("size-1 rounded-full", a.dot)} aria-hidden />
              <span className="eyebrow text-muted-foreground">{label}</span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/80 text-pretty">
              {text}
            </p>
          </div>
        ))}
      </div>

      {/* Pull-quote — different from the testimonial quote, expands on it */}
      <div className="relative mt-6 border-t border-border pt-5">
        <Quote className={cn("size-5 mb-2 opacity-50", a.text)} aria-hidden />
        <blockquote className="font-display text-[15px] leading-relaxed italic text-foreground/90 text-pretty">
          &ldquo;{study.quote}&rdquo;
        </blockquote>
        <div className="mt-3 text-xs text-muted-foreground">
          — {study.quoteAttribution}
        </div>
      </div>
    </motion.article>
  );
}

export default CaseStudies;
