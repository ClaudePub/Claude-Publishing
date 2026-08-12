"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  PenLine,
  BookOpen,
  GraduationCap,
  Clock,
  DollarSign,
  CalendarCheck,
  ListChecks,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/* ── Types ──────────────────────────────────────────────────────── */
type Genre = "fiction" | "nonfiction" | "poetry" | "academic";
type Tier = "editorial-review" | "full-edit" | "comprehensive";

/* ── Data ───────────────────────────────────────────────────────── */
const GENRES: { id: Genre; label: string; icon: typeof FileText }[] = [
  { id: "fiction", label: "Fiction", icon: BookOpen },
  { id: "nonfiction", label: "Non-Fiction", icon: FileText },
  { id: "poetry", label: "Poetry", icon: PenLine },
  { id: "academic", label: "Academic", icon: GraduationCap },
];

const TIERS: {
  id: Tier;
  label: string;
  description: string;
  badge?: string;
}[] = [
  {
    id: "editorial-review",
    label: "Editorial Review",
    description: "Structural assessment & market positioning",
  },
  {
    id: "full-edit",
    label: "Full Edit",
    description: "Line-by-line editing with voice preservation",
    badge: "Most Popular",
  },
  {
    id: "comprehensive",
    label: "Comprehensive",
    description: "Developmental editing with post-launch monitoring",
  },
];

/* Per-word rates: [Fiction, Non-Fiction, Poetry, Academic] */
const RATES: Record<Tier, Record<Genre, number>> = {
  "editorial-review": {
    fiction: 0.008,
    nonfiction: 0.01,
    poetry: 0.012,
    academic: 0.009,
  },
  "full-edit": {
    fiction: 0.015,
    nonfiction: 0.018,
    poetry: 0.02,
    academic: 0.016,
  },
  comprehensive: {
    fiction: 0.025,
    nonfiction: 0.03,
    poetry: 0.035,
    academic: 0.028,
  },
};

/* Timeline base + per-word divisor */
const TIMELINE: Record<Tier, { base: number; divisor: number }> = {
  "editorial-review": { base: 2, divisor: 40000 },
  "full-edit": { base: 4, divisor: 25000 },
  comprehensive: { base: 6, divisor: 15000 },
};

/* Deliverables per tier */
const DELIVERABLES: Record<Tier, string[]> = {
  "editorial-review": [
    "Structural assessment",
    "Market positioning brief",
    "Comparative title analysis",
    "KDP category recommendation",
  ],
  "full-edit": [
    "Structural assessment",
    "Market positioning brief",
    "Comparative title analysis",
    "KDP category recommendation",
    "Line-by-line edit",
    "Voice preservation pass",
    "SEO description engine",
    "KDP metadata optimization",
  ],
  comprehensive: [
    "Structural assessment",
    "Market positioning brief",
    "Comparative title analysis",
    "KDP category recommendation",
    "Line-by-line edit",
    "Voice preservation pass",
    "SEO description engine",
    "KDP metadata optimization",
    "Developmental edit",
    "Three editorial passes",
    "Post-launch velocity monitoring (90 days)",
    "Quarterly performance audit",
  ],
};

/* ── Helpers ────────────────────────────────────────────────────── */
function calculateTimeline(wordCount: number, tier: Tier): number {
  const { base, divisor } = TIMELINE[tier];
  return base + wordCount / divisor;
}

function calculateCost(wordCount: number, tier: Tier, genre: Genre): number {
  return wordCount * RATES[tier][genre];
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

function formatWeeks(w: number): string {
  return w % 1 === 0 ? `${w}` : `${w.toFixed(1)}`;
}

function getLaunchDate(weeks: number): string {
  const totalDays = Math.ceil((weeks + 2) * 7); // +2 weeks buffer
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

/* ── Animated number component ──────────────────────────────────── */
function AnimatedNumber({
  value,
  formatter,
  className,
}: {
  value: number;
  formatter: (v: number) => string;
  className?: string;
}) {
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

/* ── Main Component ─────────────────────────────────────────────── */
export function ManuscriptEstimator() {
  const [wordCount, setWordCount] = useState(80000);
  const [genre, setGenre] = useState<Genre>("fiction");
  const [tier, setTier] = useState<Tier>("full-edit");

  /* Derived calculations */
  const timelineWeeks = useMemo(
    () => calculateTimeline(wordCount, tier),
    [wordCount, tier]
  );
  const cost = useMemo(
    () => calculateCost(wordCount, tier, genre),
    [wordCount, tier, genre]
  );
  const launchDate = useMemo(() => getLaunchDate(timelineWeeks), [timelineWeeks]);
  const deliverables = DELIVERABLES[tier];

  /* Slider step marks */
  const sliderMarks = [20000, 50000, 80000, 120000, 160000, 200000];

  return (
    <section
      id="estimator"
      aria-label="Manuscript estimator"
      className="relative py-24 sm:py-32 bg-ink text-parchment overflow-hidden section-reveal-top"
    >
      {/* Ink gradient overlay */}
      <div className="absolute inset-0 bg-ink-gradient pointer-events-none" aria-hidden />

      {/* Ambient glow */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-gold/8 blur-[120px] pointer-events-none"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Manuscript Estimator
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-balance max-w-3xl"
          >
            Your manuscript,{" "}
            <span className="text-gradient-gold italic">your investment.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl text-sm sm:text-base text-parchment/60 text-pretty"
          >
            Configure your manuscript parameters and see real-time editorial
            timelines, pricing, and launch readiness.
          </motion.p>
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* ── Left: Inputs ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-8"
          >
            {/* Word count slider */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <label className="text-sm font-medium text-parchment/80">
                  Word Count
                </label>
                <span className="font-display text-2xl font-semibold text-gold tabular-nums">
                  {wordCount.toLocaleString()}
                </span>
              </div>

              {/* Custom styled slider */}
              <div className="relative pt-2 pb-4">
                <input
                  type="range"
                  min={10000}
                  max={200000}
                  step={5000}
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  aria-label="Word count"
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
                    background: `linear-gradient(to right, #C5A059 0%, #C5A059 ${((wordCount - 10000) / 190000) * 100}%, rgba(252,247,241,0.1) ${((wordCount - 10000) / 190000) * 100}%, rgba(252,247,241,0.1) 100%)`,
                  }}
                />
                {/* Marks */}
                <div className="flex justify-between mt-2 px-0.5">
                  {sliderMarks.map((mark) => (
                    <button
                      key={mark}
                      onClick={() => setWordCount(mark)}
                      className={cn(
                        "text-[0.65rem] font-medium transition-colors",
                        wordCount === mark
                          ? "text-gold"
                          : "text-parchment/30 hover:text-parchment/60"
                      )}
                    >
                      {formatWordCount(mark)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Genre pills */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-parchment/80">
                Genre
              </label>
              <div className="flex flex-wrap gap-2">
                {GENRES.map((g) => {
                  const Icon = g.icon;
                  const isActive = genre === g.id;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setGenre(g.id)}
                      className={cn(
                        "relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                        isActive
                          ? "text-ink"
                          : "text-parchment/70 bg-parchment/5 hover:bg-parchment/10 border border-parchment/10 hover:border-parchment/20"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="genre-pill"
                          className="absolute inset-0 rounded-full bg-gold"
                          transition={{ type: "spring", damping: 28, stiffness: 320 }}
                        />
                      )}
                      <Icon className="size-4 relative z-10" />
                      <span className="relative z-10">{g.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Service tier cards */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-parchment/80">
                Service Tier
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                {TIERS.map((t) => {
                  const isSelected = tier === t.id;
                  return (
                    <motion.button
                      key={t.id}
                      onClick={() => setTier(t.id)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        "group relative flex flex-col items-start gap-2 rounded-xl p-4 text-left transition-all duration-300",
                        "border",
                        isSelected
                          ? "border-gold bg-gold/8 shadow-[0_0_24px_-8px_rgba(197,160,89,0.35)]"
                          : "border-parchment/8 bg-parchment/3 hover:border-parchment/15 hover:bg-parchment/5"
                      )}
                    >
                      {/* Most Popular badge */}
                      {t.badge && (
                        <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-gold/15 border border-gold/30 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-gold">
                          <Sparkles className="size-2.5" />
                          {t.badge}
                        </span>
                      )}

                      {/* Radio indicator */}
                      <div
                        className={cn(
                          "flex size-4 items-center justify-center rounded-full border-2 transition-colors",
                          isSelected
                            ? "border-gold bg-gold"
                            : "border-parchment/25"
                        )}
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="tier-dot"
                            className="size-1.5 rounded-full bg-ink"
                            transition={{ type: "spring", damping: 28, stiffness: 320 }}
                          />
                        )}
                      </div>

                      <span
                        className={cn(
                          "font-display text-sm font-medium",
                          isSelected ? "text-gold" : "text-parchment/80"
                        )}
                      >
                        {t.label}
                      </span>
                      <span className="text-xs text-parchment/45 leading-relaxed">
                        {t.description}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* ── Right: Results Dashboard ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <div className="glass-gold rounded-2xl p-6 sm:p-8 space-y-6">
              {/* Dashboard header */}
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-gold/15">
                  <DollarSign className="size-4 text-gold" />
                </div>
                <h3 className="font-display text-lg font-medium text-gold">
                  Your Estimate
                </h3>
              </div>

              {/* Key metrics grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Timeline */}
                <div className="rounded-xl bg-ink/40 border border-parchment/8 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                    <Clock className="size-3.5" />
                    Editorial Timeline
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedNumber
                      value={Math.round(timelineWeeks * 10) / 10}
                      formatter={(v) => formatWeeks(v)}
                      className="font-display text-3xl font-semibold text-parchment tabular-nums"
                    />
                    <span className="text-sm text-parchment/50">weeks</span>
                  </div>
                </div>

                {/* Cost */}
                <div className="rounded-xl bg-ink/40 border border-parchment/8 p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                    <DollarSign className="size-3.5" />
                    Estimated Cost
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedNumber
                      value={Math.round(cost)}
                      formatter={formatCurrency}
                      className="font-display text-3xl font-semibold text-gold tabular-nums"
                    />
                  </div>
                </div>

                {/* Launch readiness date */}
                <div className="rounded-xl bg-ink/40 border border-parchment/8 p-4 space-y-1.5 sm:col-span-2">
                  <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                    <CalendarCheck className="size-3.5" />
                    KDP Launch Readiness
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={launchDate}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-baseline gap-2"
                    >
                      <span className="font-display text-2xl font-semibold text-parchment">
                        {launchDate}
                      </span>
                      <span className="text-xs text-parchment/40">
                        (includes 2-week buffer)
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-parchment/8" />

              {/* Deliverables */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-parchment/50 text-xs font-medium uppercase tracking-wider">
                  <ListChecks className="size-3.5" />
                  Deliverables Included
                </div>
                <ul className="space-y-2">
                  <AnimatePresence mode="popLayout">
                    {deliverables.map((d, i) => (
                      <motion.li
                        key={d}
                        layout
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{ duration: 0.3, delay: i * 0.03 }}
                        className="flex items-center gap-2.5 text-sm text-parchment/75"
                      >
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-gold/12">
                          <Check className="size-3 text-gold" />
                        </span>
                        {d}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>

              {/* Divider */}
              <div className="h-px bg-parchment/8" />

              {/* CTA */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button
                  className="gap-2 rounded-full bg-gold text-ink hover:bg-gold/90 shadow-[0_10px_30px_-12px_rgba(197,160,89,0.6)] px-6 py-3 text-sm font-medium h-auto"
                  asChild
                >
                  <a href="#contact">
                    Request a formal quote
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                <span className="text-xs text-parchment/35">
                  Estimates are indicative — formal quotes include manuscript assessment.
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom trust strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-parchment/35"
        >
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-gold/50" />
            All estimates include editorial quality guarantee
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-sage/50" />
            Pricing reviewed quarterly
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-mauve/50" />
            No hidden fees or per-revision charges
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default ManuscriptEstimator;
