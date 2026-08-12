"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Clock,
  DollarSign,
  CalendarCheck,
  ListChecks,
  ArrowRight,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * ManuscriptEstimator — an honest pricing and timeline calculator.
 *
 * Reconciled with the Process section: 6–10 weeks for a typical
 * 60k–100k word manuscript. Timeline = 4 weeks + (wordCount / 20,000)
 * weeks, capped at 12 weeks. So an 80k-word manuscript = 4 + 4 = 8
 * weeks, which sits in the 6–10 week range we state elsewhere.
 *
 * Pricing uses honest per-word rates by tier:
 *  - Editorial Review: $0.02/word
 *  - Full Edit:        $0.035/word
 *  - Comprehensive:    $0.05/word
 * For an 80k-word Comprehensive edit that's $4,000. No "+2 week buffer"
 * is added to the timeline — the figures shown match what we promise.
 */
type Tier = "editorial-review" | "full-edit" | "comprehensive";

interface TierInfo {
  id: Tier;
  label: string;
  description: string;
  rate: number;
  badge?: string;
}

const TIERS: TierInfo[] = [
  {
    id: "editorial-review",
    label: "Editorial review",
    description: "Structural assessment and market positioning. No line edits.",
    rate: 0.02,
  },
  {
    id: "full-edit",
    label: "Full edit",
    description: "Structural, line, and voice passes. The standard package.",
    rate: 0.035,
    badge: "Most requested",
  },
  {
    id: "comprehensive",
    label: "Comprehensive",
    description: "Full edit plus developmental work and post-launch review.",
    rate: 0.05,
  },
];

const DELIVERABLES: Record<Tier, string[]> = {
  "editorial-review": [
    "Structural assessment",
    "Comp-title research (AI-assisted, editor-reviewed)",
    "Market positioning note",
    "KDP category recommendation",
  ],
  "full-edit": [
    "Structural edit",
    "Line edit (tracked)",
    "Voice pass",
    "Comp-title research (AI-assisted, editor-reviewed)",
    "Metadata and KDP categories",
    "Formatting for KDP upload",
  ],
  comprehensive: [
    "Developmental edit",
    "Structural edit",
    "Line edit (tracked)",
    "Voice pass",
    "Comp-title research (AI-assisted, editor-reviewed)",
    "Metadata and KDP categories",
    "Formatting for KDP upload",
    "Post-launch placement review (30 days)",
  ],
};

const MIN_WORDS = 10_000;
const MAX_WORDS = 200_000;
const STEP_WORDS = 5_000;
const BASE_WEEKS = 4;
const WORDS_PER_WEEK = 20_000;
const WEEK_CAP = 12;

const sliderMarks = [20_000, 50_000, 80_000, 120_000, 160_000, 200_000];

/* ── Helpers ────────────────────────────────────────────────────── */
function calculateTimeline(wordCount: number): number {
  const weeks = BASE_WEEKS + wordCount / WORDS_PER_WEEK;
  return Math.min(weeks, WEEK_CAP);
}

function calculateCost(wordCount: number, rate: number): number {
  return wordCount * rate;
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

function formatRate(rate: number): string {
  return `${rate.toFixed(3).replace(/0$/, "")}/word`;
}

function formatWeeks(w: number): string {
  // Round to one decimal, drop the .0 for whole numbers.
  const rounded = Math.round(w * 10) / 10;
  return rounded % 1 === 0 ? `${rounded}` : `${rounded.toFixed(1)}`;
}

function getLaunchDate(weeks: number): string {
  const totalDays = Math.ceil(weeks * 7);
  const date = new Date();
  date.setDate(date.getDate() + totalDays);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatWordCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
  return n.toString();
}

/* ── Animated number ────────────────────────────────────────────── */
function AnimatedNumber({
  value,
  formatter,
  className,
  reduceMotion,
}: {
  value: number;
  formatter: (v: number) => string;
  className?: string;
  reduceMotion: boolean;
}) {
  if (reduceMotion) {
    return <span className={className}>{formatter(value)}</span>;
  }
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={value}
        initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {formatter(value)}
      </motion.span>
    </AnimatePresence>
  );
}

/* ── Main component ─────────────────────────────────────────────── */
export function ManuscriptEstimator() {
  const [wordCount, setWordCount] = React.useState(80_000);
  const [tier, setTier] = React.useState<Tier>("full-edit");
  const [mounted, setMounted] = React.useState(false);
  const reduceMotion = useReducedMotion();
  React.useEffect(() => setMounted(true), []);

  const activeTier = TIERS.find((t) => t.id === tier) ?? TIERS[1];
  const timelineWeeks = React.useMemo(
    () => calculateTimeline(wordCount),
    [wordCount],
  );
  const cost = React.useMemo(
    () => calculateCost(wordCount, activeTier.rate),
    [wordCount, activeTier.rate],
  );
  const launchDate = React.useMemo(
    () => getLaunchDate(timelineWeeks),
    [timelineWeeks],
  );
  const deliverables = DELIVERABLES[tier];

  const tierGroupLabel = "Service tier";

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="relative py-24 sm:py-32 bg-ink text-parchment overflow-hidden section-reveal-top"
    >
      <div className="absolute inset-0 bg-ink-gradient pointer-events-none" aria-hidden />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-gold/8 blur-[120px] pointer-events-none"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <motion.h2
            id="estimator-heading"
            initial={mounted && !reduceMotion ? { opacity: 0, y: 16 } : false}
            whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-balance max-w-3xl"
          >
            Estimate your edit.
          </motion.h2>
          <motion.p
            initial={mounted && !reduceMotion ? { opacity: 0, y: 16 } : false}
            whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl text-sm sm:text-base text-parchment/60 text-pretty"
          >
            Drag the word count, pick a tier, and you'll see what a typical
            edit costs and how long it takes. These are honest ranges, not
            a quote — every manuscript is different, and we send a formal
            quote after the first read.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Inputs */}
          <motion.div
            initial={mounted && !reduceMotion ? { opacity: 0, y: 28 } : false}
            whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-8"
          >
            {/* Word count slider */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="estimator-word-count"
                  className="text-sm font-medium text-parchment/80"
                >
                  Word count
                </label>
                <span className="font-display text-2xl font-semibold text-gold tabular-nums">
                  {wordCount.toLocaleString()}
                </span>
              </div>

              <div className="relative pt-2 pb-4">
                <input
                  id="estimator-word-count"
                  type="range"
                  min={MIN_WORDS}
                  max={MAX_WORDS}
                  step={STEP_WORDS}
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  aria-label="Word count"
                  aria-valuetext={`${wordCount.toLocaleString()} words`}
                  className="manuscript-slider w-full h-2 rounded-full appearance-none cursor-pointer bg-parchment/10
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-5
                    [&::-webkit-slider-thumb]:h-5
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:bg-gold
                    [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(197,160,89,0.5)]
                    [&::-webkit-slider-thumb]:border-2
                    [&::-webkit-slider-thumb]:border-gold/30
                    [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:transition-shadow
                    [&::-webkit-slider-thumb]:hover:shadow-[0_0_20px_rgba(197,160,89,0.8)]
                    [&::-moz-range-thumb]:w-5
                    [&::-moz-range-thumb]:h-5
                    [&::-moz-range-thumb]:rounded-full
                    [&::-moz-range-thumb]:bg-gold
                    [&::-moz-range-thumb]:border-2
                    [&::-moz-range-thumb]:border-gold/30
                    [&::-moz-range-thumb]:cursor-pointer
                  "
                  style={{
                    background: `linear-gradient(to right, #C5A059 0%, #C5A059 ${((wordCount - MIN_WORDS) / (MAX_WORDS - MIN_WORDS)) * 100}%, rgba(252,247,241,0.1) ${((wordCount - MIN_WORDS) / (MAX_WORDS - MIN_WORDS)) * 100}%, rgba(252,247,241,0.1) 100%)`,
                  }}
                />
                <div className="flex justify-between mt-2 px-0.5">
                  {sliderMarks.map((mark) => (
                    <button
                      key={mark}
                      type="button"
                      onClick={() => setWordCount(mark)}
                      className={cn(
                        "text-[0.65rem] font-medium transition-colors min-h-[28px] px-1",
                        wordCount === mark
                          ? "text-gold"
                          : "text-parchment/30 hover:text-parchment/60",
                      )}
                      aria-pressed={wordCount === mark}
                    >
                      {formatWordCount(mark)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Service tier — proper radio group with roving tabindex + arrow keys */}
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium text-parchment/80">
                {tierGroupLabel}
              </legend>
              <div
                role="radiogroup"
                aria-label={tierGroupLabel}
                className="grid sm:grid-cols-3 gap-3"
                onKeyDown={(e) => {
                  const idx = TIERS.findIndex((t) => t.id === tier);
                  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    e.preventDefault();
                    setTier(TIERS[(idx + 1) % TIERS.length].id);
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    e.preventDefault();
                    setTier(TIERS[(idx - 1 + TIERS.length) % TIERS.length].id);
                  }
                }}
              >
                {TIERS.map((t) => {
                  const isSelected = tier === t.id;
                  return (
                    <label
                      key={t.id}
                      htmlFor={`tier-${t.id}`}
                      className={cn(
                        "group relative flex flex-col items-start gap-2 rounded-xl p-4 text-left transition-all duration-300 cursor-pointer",
                        "border min-h-[120px]",
                        isSelected
                          ? "border-gold bg-gold/8 shadow-[0_0_24px_-8px_rgba(197,160,89,0.35)]"
                          : "border-parchment/8 bg-parchment/3 hover:border-parchment/15 hover:bg-parchment/5",
                      )}
                    >
                      <input
                        id={`tier-${t.id}`}
                        type="radio"
                        name="tier"
                        value={t.id}
                        checked={isSelected}
                        onChange={() => setTier(t.id)}
                        className="sr-only"
                        tabIndex={isSelected ? 0 : -1}
                      />
                      {t.badge && (
                        <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-gold/15 border border-gold/30 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-gold">
                          {t.badge}
                        </span>
                      )}
                      <div
                        className={cn(
                          "flex size-4 items-center justify-center rounded-full border-2 transition-colors",
                          isSelected ? "border-gold bg-gold" : "border-parchment/25",
                        )}
                        aria-hidden
                      >
                        {isSelected && <span className="size-1.5 rounded-full bg-ink" />}
                      </div>
                      <span
                        className={cn(
                          "font-display text-sm font-medium",
                          isSelected ? "text-gold" : "text-parchment/80",
                        )}
                      >
                        {t.label}
                      </span>
                      <span className="text-xs text-parchment/45 leading-relaxed">
                        {t.description}
                      </span>
                      <span className="mt-auto text-[0.7rem] font-medium text-parchment/60 tabular-nums">
                        {formatRate(t.rate)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={mounted && !reduceMotion ? { opacity: 0, y: 28 } : false}
            whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <div className="glass-gold rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-gold/15">
                  <DollarSign className="size-4 text-gold" aria-hidden />
                </div>
                <h3 className="font-display text-lg font-medium text-gold">
                  Your estimate
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-ink/40 border border-parchment/8 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                    <Clock className="size-3.5" aria-hidden />
                    Editorial timeline
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedNumber
                      value={Math.round(timelineWeeks * 10) / 10}
                      formatter={(v) => formatWeeks(v)}
                      className="font-display text-3xl font-semibold text-parchment tabular-nums"
                      reduceMotion={!!reduceMotion}
                    />
                    <span className="text-sm text-parchment/50">weeks</span>
                  </div>
                </div>

                <div className="rounded-xl bg-ink/40 border border-parchment/8 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                    <DollarSign className="size-3.5" aria-hidden />
                    Estimated cost
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedNumber
                      value={Math.round(cost)}
                      formatter={formatCurrency}
                      className="font-display text-3xl font-semibold text-gold tabular-nums"
                      reduceMotion={!!reduceMotion}
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-ink/40 border border-parchment/8 p-4 space-y-1.5 sm:col-span-2">
                  <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                    <CalendarCheck className="size-3.5" aria-hidden />
                    Approximate KDP launch date
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={launchDate}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-baseline gap-2"
                    >
                      <span className="font-display text-2xl font-semibold text-parchment tabular-nums">
                        {launchDate}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="h-px bg-parchment/8" aria-hidden />

              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                  <ListChecks className="size-3.5" aria-hidden />
                  What&apos;s included
                </div>
                <ul className="space-y-2 list-none p-0">
                  <AnimatePresence mode="popLayout">
                    {deliverables.map((d, i) => (
                      <motion.li
                        key={d}
                        layout={!reduceMotion}
                        initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, x: 12 }}
                        transition={{ duration: 0.3, delay: i * 0.03 }}
                        className="flex items-center gap-2.5 text-sm text-parchment/75"
                      >
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-gold/12">
                          <Check className="size-3 text-gold" aria-hidden />
                        </span>
                        {d}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>

              <div className="h-px bg-parchment/8" aria-hidden />

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button
                  className="gap-2 rounded-full bg-gold text-ink hover:bg-gold/90 shadow-[0_10px_30px_-12px_rgba(197,160,89,0.6)] px-6 py-3 text-sm font-medium h-auto min-h-[44px]"
                  asChild
                >
                  <a href="/submit">
                    Request a formal quote
                    <ArrowRight className="size-4" aria-hidden />
                  </a>
                </Button>
                <span className="text-xs text-parchment/35">
                  Indicative figures. Formal quotes follow the first read.
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Honest note strip */}
        <motion.div
          initial={mounted && !reduceMotion ? { opacity: 0, y: 20 } : false}
          whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-parchment/35"
        >
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-gold/50" aria-hidden />
            Rates are honest per-word ranges
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-sage/50" aria-hidden />
            Timeline matches the 6–10 week editorial cycle
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-mauve/50" aria-hidden />
            No hidden fees or per-revision charges
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default ManuscriptEstimator;
