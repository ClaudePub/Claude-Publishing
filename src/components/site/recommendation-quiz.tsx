"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Sparkles, ArrowRight, ArrowLeft, RotateCcw, BookMarked, Lightbulb } from "lucide-react";
import { SHOWCASE_BOOKS, type ShowcaseBook, type Genre } from "@/lib/books";
import { cn } from "@/lib/utils";

interface QuizOption {
  label: string;
  description: string;
  /** Genres this option boosts (weighted match score). */
  boosts: Genre[];
  /** Visual accent token. */
  accent: "gold" | "mauve" | "sage";
}

interface QuizQuestion {
  id: string;
  prompt: string;
  eyebrow: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: "mood",
    eyebrow: "Question One — Mood",
    prompt: "What emotional register are you seeking?",
    options: [
      {
        label: "Quiet & contemplative",
        description: "Slow prose, interior weather, a sense of restraint.",
        boosts: ["Literary Fiction", "Memoir", "Historical Fiction"],
        accent: "sage",
      },
      {
        label: "Bright & instructive",
        description: "Clear theses, usable frameworks, momentum.",
        boosts: ["Business", "Self-Help", "Health & Wellness"],
        accent: "gold",
      },
      {
        label: "Restless & transportive",
        description: "Other worlds, sustained tension, page-turning pace.",
        boosts: ["Sci-Fi & Fantasy", "Mystery & Thriller", "Romance", "Young Adult"],
        accent: "mauve",
      },
    ],
  },
  {
    id: "length",
    eyebrow: "Question Two — Duration",
    prompt: "How long an evening are you prepared to give it?",
    options: [
      {
        label: "A single sitting",
        description: "Under 300 pages. Tight, compressed, finished before the tea cools.",
        boosts: ["Self-Help", "Mystery & Thriller", "Young Adult", "Health & Wellness"],
        accent: "gold",
      },
      {
        label: "A long weekend",
        description: "300–450 pages. Room to breathe, but disciplined.",
        boosts: ["Business", "Romance", "Memoir", "Sci-Fi & Fantasy"],
        accent: "mauve",
      },
      {
        label: "A committed season",
        description: "450+ pages. Architectural, immersive, unhurried.",
        boosts: ["Literary Fiction", "Historical Fiction", "Sci-Fi & Fantasy"],
        accent: "sage",
      },
    ],
  },
  {
    id: "affinity",
    eyebrow: "Question Three — Affinity",
    prompt: "Which sentence sounds most like a book you'd finish?",
    options: [
      {
        label: "\"The market is a patient teacher.\"",
        description: "You favour argument, evidence, and the long view.",
        boosts: ["Business", "Self-Help", "Health & Wellness"],
        accent: "gold",
      },
      {
        label: "\"She returned to the house where nothing had been moved.\"",
        description: "You favour memory, place, and the weight of small details.",
        boosts: ["Literary Fiction", "Memoir", "Historical Fiction"],
        accent: "sage",
      },
      {
        label: "\"The door, which had been locked for seventy years, opened.\"",
        description: "You favour mystery, momentum, and the unexplained.",
        boosts: ["Mystery & Thriller", "Sci-Fi & Fantasy", "Romance", "Young Adult"],
        accent: "mauve",
      },
    ],
  },
];

const accentClasses: Record<QuizOption["accent"], { ring: string; bg: string; text: string; dot: string }> = {
  gold: { ring: "border-gold/50", bg: "bg-gold/[0.06]", text: "text-gold", dot: "bg-gold" },
  mauve: { ring: "border-mauve/50", bg: "bg-mauve/[0.06]", text: "text-mauve", dot: "bg-mauve" },
  sage: { ring: "border-sage/50", bg: "bg-sage/[0.06]", text: "text-sage", dot: "bg-sage" },
};

interface Recommendation {
  book: ShowcaseBook;
  score: number;
  reasons: string[];
}

/**
 * Score every showcase book against the user's three answers, returning
 * the top 3 by weighted match. Each selected option contributes +1 to
 * every book whose genre appears in that option's `boosts` array.
 * Ties are broken by the book's existing accent alignment with the
 * user's dominant accent across selections. Each book's honest
 * `highlight` descriptor is appended as a third reason line.
 */
function recommend(answers: QuizOption[]): Recommendation[] {
  const genreScores = new Map<Genre, number>();
  const accentCounts = new Map<QuizOption["accent"], number>();

  for (const a of answers) {
    for (const g of a.boosts) {
      genreScores.set(g, (genreScores.get(g) ?? 0) + 1);
    }
    accentCounts.set(a.accent, (accentCounts.get(a.accent) ?? 0) + 1);
  }

  const dominantAccent = Array.from(accentCounts.entries()).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0] ?? "gold";

  const scored = SHOWCASE_BOOKS.map((book) => {
    const base = genreScores.get(book.genre) ?? 0;
    const accentBonus = book.accent === dominantAccent ? 0.5 : 0;
    const score = base + accentBonus;

    const reasons: string[] = [];
    if (base > 0) {
      reasons.push(`${book.genre} matches your selected mood`);
    }
    if (accentBonus > 0) {
      reasons.push(`Palette aligns with your dominant accent`);
    }
    if (book.highlight) {
      reasons.push(book.highlight);
    }
    if (reasons.length === 0) {
      reasons.push(`Editorial staff pick for your preferences`);
    }

    return { book, score, reasons };
  });

  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

/**
 * RecommendationQuiz — a three-question interactive quiz that recommends
 * up to 3 books from the showcase catalogue based on mood, length, and
 * stylistic affinity.
 *
 * - Honest eyebrow ("Book recommendations"); honest heading
 *   "Find your next read in three questions." (single gold-italic phrase).
 * - Animated question transitions (slide + fade), all gated by
 *   `prefers-reduced-motion`.
 * - Progress dots; back/forward navigation.
 * - Result reveal with staggered cards, gold "match" badges, and reasons.
 * - "Retake" button resets the quiz.
 * - Option buttons are real `<button type="button">` with focus-visible
 *   outlines and min 44px touch targets.
 */
export function RecommendationQuiz() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [step, setStep] = useState(0); // 0..2 = questions, 3 = results
  const [answers, setAnswers] = useState<QuizOption[]>([]);

  const isResults = step >= QUESTIONS.length;

  const recommendations = useMemo(
    () => (isResults ? recommend(answers) : []),
    [answers, isResults]
  );

  const selectOption = useCallback((option: QuizOption) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = option;
      return next;
    });
    // Advance after a brief tick to let the selection visual settle.
    setTimeout(() => setStep((s) => s + 1), 220);
  }, [step]);

  const reset = useCallback(() => {
    setAnswers([]);
    setStep(0);
  }, []);

  const current = QUESTIONS[step];
  const progress = Math.min(step / QUESTIONS.length, 1);

  // When reduced motion is requested (or before mount), suppress all
  // transform/opacity entrance animations. Framer Motion still renders
  // the elements — just with `initial: false` so they appear instantly.
  const reduce = !mounted || prefersReducedMotion;

  const reveal = (delay = 0) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.6, delay },
        };

  return (
    <section
      id="recommendations"
      aria-labelledby="recommendations-heading"
      className="relative py-24 sm:py-32 bg-parchment dark:bg-ink overflow-hidden"
    >
      {/* Decorative background — large faint question mark */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 select-none font-display text-[28rem] leading-none text-gold/[0.04] dark:text-gold/[0.06]"
        aria-hidden
      >
        ?
      </div>
      {/* Gold hairline top */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.span
            {...reveal()}
            className="eyebrow text-gold"
          >
            <Sparkles className="inline-block size-3 mr-1.5 align-text-bottom" />
            Book recommendations
          </motion.span>
          <motion.h2
            id="recommendations-heading"
            {...reveal(0.05)}
            className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-balance text-foreground"
          >
            Find your next read in <span className="text-gradient-gold italic">three questions.</span>
          </motion.h2>
          <motion.p
            {...reveal(0.1)}
            className="mt-5 text-base sm:text-lg text-muted-foreground text-pretty"
          >
            Our editors have read everything below. Answer three short questions
            and we&apos;ll match you with up to three titles from the current
            catalogue — with a sentence on why each one fits.
          </motion.p>
        </div>

        {/* Quiz card */}
        <div className="relative mx-auto max-w-3xl">
          {/* Progress bar */}
          <div className="mb-8 flex items-center gap-3">
            <div className="flex-1 h-1 rounded-full bg-border overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-gold via-gold/80 to-mauve"
                animate={{ width: `${(isResults ? 1 : progress) * 100}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-xs tabular-nums text-muted-foreground font-medium">
              {isResults ? "3/3" : `${step + 1}/3`}
            </span>
          </div>

          {/* Question / Results body */}
          <AnimatePresence mode="wait">
            {!isResults ? (
              <motion.div
                key={`q-${step}`}
                initial={reduce ? false : { opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -30 }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Eyebrow + prompt */}
                <div className="mb-6">
                  <div className="text-[0.7rem] uppercase tracking-[0.18em] text-gold/80 font-medium">
                    {current.eyebrow}
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium leading-tight text-foreground text-balance">
                    {current.prompt}
                  </h3>
                </div>

                {/* Options */}
                <div className="grid gap-3">
                  {current.options.map((opt, i) => {
                    const isSelected = answers[step]?.label === opt.label;
                    const accent = accentClasses[opt.accent];
                    return (
                      <motion.button
                        key={opt.label}
                        type="button"
                        onClick={() => selectOption(opt)}
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.35, delay: 0.08 * i }}
                        whileHover={reduce ? undefined : { y: -2 }}
                        whileTap={reduce ? undefined : { scale: 0.99 }}
                        aria-pressed={isSelected}
                        className={cn(
                          "group relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all min-h-[44px]",
                          "bg-card hover:shadow-[0_12px_40px_-12px_rgba(27,27,27,0.15)]",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                          isSelected
                            ? cn(accent.ring, accent.bg, "shadow-[0_12px_40px_-12px_rgba(197,160,89,0.25)]")
                            : "border-border hover:border-gold/30"
                        )}
                      >
                        {/* Accent dot */}
                        <div
                          className={cn(
                            "mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                            isSelected
                              ? cn(accent.ring, accent.bg, accent.text)
                              : "border-border text-muted-foreground group-hover:border-gold/40"
                          )}
                        >
                          {isSelected ? (
                            <span className={cn("size-2 rounded-full", accent.dot)} />
                          ) : (
                            <span className="text-[0.7rem] font-medium tabular-nums">
                              {String.fromCharCode(65 + i)}
                            </span>
                          )}
                        </div>

                        {/* Text */}
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-lg font-medium text-foreground leading-tight">
                            {opt.label}
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground text-pretty">
                            {opt.description}
                          </div>
                        </div>

                        {/* Arrow on hover */}
                        <ArrowRight
                          className={cn(
                            "size-4 shrink-0 mt-1.5 transition-all",
                            isSelected
                              ? cn(accent.text, "translate-x-0 opacity-100")
                              : "text-muted-foreground/40 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          )}
                        />
                      </motion.button>
                    );
                  })}
                </div>

                {/* Back link (not on first question) */}
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-gold min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
                  >
                    <ArrowLeft className="size-3.5" />
                    Previous question
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20 }}
                transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Results header */}
                <div className="mb-6 flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Lightbulb className="size-5" />
                  </div>
                  <div>
                    <div className="text-[0.7rem] uppercase tracking-[0.18em] text-gold/80 font-medium">
                      Your matches
                    </div>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium leading-tight text-foreground">
                      {recommendations.length === 0
                        ? "A bespoke recommendation awaits"
                        : `${recommendations.length} title${recommendations.length > 1 ? "s" : ""} the editors think you'll finish`}
                    </h3>
                  </div>
                </div>

                {/* Recommendation cards */}
                {recommendations.length === 0 ? (
                  <div className="rounded-2xl border border-border bg-card p-8 text-center">
                    <p className="text-muted-foreground text-pretty">
                      Your answers fell outside our current showcase. The full
                      catalogue of 340 titles is available on request —
                      send us a manuscript or write to the editors and we&apos;ll
                      match you by hand.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:gap-5">
                    {recommendations.map((r, i) => {
                      const accent = accentClasses[r.book.accent];
                      return (
                        <motion.div
                          key={r.book.id}
                          initial={reduce ? false : { opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                          className={cn(
                            "group relative flex gap-4 sm:gap-5 rounded-2xl border bg-card p-4 sm:p-5",
                            "transition-all hover:shadow-[0_18px_50px_-15px_rgba(27,27,27,0.18)]",
                            i === 0
                              ? cn(accent.ring, "shadow-[0_12px_40px_-12px_rgba(197,160,89,0.25)]")
                              : "border-border hover:border-gold/30"
                          )}
                        >
                          {/* Cover */}
                          <div className="relative w-20 sm:w-24 shrink-0 aspect-[3/4] overflow-hidden rounded-md shadow-md ring-1 ring-gold/15">
                            <Image
                              src={r.book.cover}
                              alt={`Cover of ${r.book.title} by ${r.book.author}`}
                              fill
                              sizes="96px"
                              loading="lazy"
                              className="object-cover"
                            />
                            {i === 0 && (
                              <div className="absolute top-1 left-1 rounded-full bg-gold px-1.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-wider text-ink">
                                Top match
                              </div>
                            )}
                          </div>

                          {/* Meta */}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6rem] uppercase tracking-wider font-medium",
                                  accent.ring,
                                  accent.bg,
                                  accent.text
                                )}
                              >
                                <span className={cn("size-1 rounded-full", accent.dot)} />
                                {r.book.genre}
                              </span>
                              <span className="text-[0.6rem] text-muted-foreground">
                                {r.book.highlight}
                              </span>
                            </div>
                            <h4 className="mt-1.5 font-display text-lg sm:text-xl font-medium leading-tight text-foreground">
                              {r.book.title}
                            </h4>
                            <p className="mt-0.5 text-xs sm:text-sm italic text-muted-foreground line-clamp-1">
                              {r.book.subtitle}
                            </p>
                            <p className="mt-2 text-xs sm:text-sm text-muted-foreground/80 line-clamp-2">
                              {r.book.pull}
                            </p>

                            {/* Reasons */}
                            <ul className="mt-2.5 flex flex-wrap gap-1.5">
                              {r.reasons.map((reason) => (
                                <li
                                  key={reason}
                                  className="inline-flex items-center gap-1 rounded-full bg-gold/[0.06] px-2 py-0.5 text-[0.6rem] text-gold/80"
                                >
                                  <BookMarked className="size-2.5" />
                                  {reason}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-gold/40 hover:text-gold min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <RotateCcw className="size-3.5" />
                    Retake the quiz
                  </button>
                  <a
                    href="#catalogue"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-parchment transition-colors hover:bg-ink/85 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    See all twelve titles
                    <ArrowRight className="size-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default RecommendationQuiz;
