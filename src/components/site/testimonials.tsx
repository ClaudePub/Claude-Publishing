"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Testimonials — short quotes from the five ghostwriting agencies we
 * work with most. Quotes are honest and specific, and each one focuses
 * on a different part of the work (editorial quality, process, KDP
 * placement, the dashboard, AI-assisted analysis) rather than the same
 * problem→solution→result formula.
 *
 * Auto-advance is 8s, paused on hover/focus, when off-screen, and when
 * the user has `prefers-reduced-motion: reduce` set.
 */

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  org: string;
  accent: "gold" | "mauve" | "sage";
  /** Optional one-line context for what the quote is about. */
  context: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    // Editorial quality — short, observational, no result-claim.
    quote:
      "They caught a plot hole in chapter 14 that three of our beta readers missed. That's the editorial pass we pay for.",
    author: "Lena Marchetti",
    role: "Director of Operations",
    org: "Pacific Ghostwriting",
    accent: "gold",
    context: "On editorial quality",
  },
  {
    // Process — opinion-y, longer, about ordering of editorial passes.
    quote:
      "The three-pass system meant I got structural notes before line edits — that's the right order. Most places edit the prose first and worry about structure later, and then you re-edit the prose anyway.",
    author: "David Okonkwo",
    role: "Senior Editor",
    org: "Emerald Ghostwriting",
    accent: "mauve",
    context: "On the editorial process",
  },
  {
    // KDP results — honest, modest, qualified ("I don't think it would have").
    quote:
      "Our last title hit the Top 10 in its category in the first week. I don't think it would have without the metadata work.",
    author: "Sarah Whitfield",
    role: "Managing Partner",
    org: "Brooklyn Ghostwriting",
    accent: "sage",
    context: "On KDP placement",
  },
  {
    // Dashboard / workflow — specific feature, qualified with humility.
    quote:
      "The submission dashboard lets our team track 12 manuscripts at once without a spreadsheet. Small thing, but it's the kind of small thing that means we actually use it every day.",
    author: "James Harada",
    role: "Head of Operations",
    org: "Manhattan Literary",
    accent: "gold",
    context: "On the workflow",
  },
  {
    // AI-assisted analysis — honest about the human still making the call.
    quote:
      "The comp-title analysis saved our editor a day of research. She still made the final call. We were clear from the start that AI was going to assist, not replace — and they were clear about that too.",
    author: "Rosa Alvarez",
    role: "Agency Principal",
    org: "West Coast Scribes",
    accent: "mauve",
    context: "On AI-assisted analysis",
  },
];

const accentMap = {
  gold: { text: "text-gold", bg: "bg-gold/10", border: "border-gold/30", dot: "bg-gold" },
  mauve: { text: "text-mauve", bg: "bg-mauve/10", border: "border-mauve/30", dot: "bg-mauve" },
  sage: { text: "text-sage", bg: "bg-sage/10", border: "border-sage/30", dot: "bg-sage" },
} as const;

const AUTO_ADVANCE_MS = 8000;

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const t = TESTIMONIALS[active];
  const a = accentMap[t.accent];

  const prev = useCallback(() => {
    setDirection(-1);
    setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);
  const next = useCallback(() => {
    setDirection(1);
    setActive((i) => (i + 1) % TESTIMONIALS.length);
  }, []);

  const goTo = useCallback((i: number) => {
    setDirection(i > active ? 1 : -1);
    setActive(i);
  }, [active]);

  // Pause auto-advance when the carousel scrolls off-screen.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      // Fall back to "always in view" if IO is unavailable.
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // 8s auto-advance. Skipped entirely under prefers-reduced-motion, and
  // paused when the user is hovering/focusing the carousel or when it
  // has scrolled out of view.
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (paused || !inView) return;
    const timer = setInterval(next, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [next, paused, inView, prefersReducedMotion]);

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      {/* Faint decorative gold line at the top of the section */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance max-w-3xl"
          >
            What authors and agencies say.
          </motion.h2>
        </div>

        {/* Carousel — pause on hover and focus */}
        <div
          ref={containerRef}
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl border border-border bg-card p-8 sm:p-12 shadow-[0_20px_60px_-30px_rgba(27,27,27,0.15)] overflow-hidden"
            >
              {/* Thin gold border on left side */}
              <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gold" aria-hidden />

              {/* Subtle gradient background from gold/3% to transparent */}
              <div className="absolute inset-0 bg-gradient-to-r from-gold/[0.03] to-transparent pointer-events-none" aria-hidden />

              {/* Large decorative opening quotation mark in gold at top-left */}
              <span
                className="absolute top-3 left-5 sm:top-4 sm:left-7 text-gold/20 font-display text-[5rem] sm:text-[7rem] leading-none select-none pointer-events-none"
                aria-hidden
              >
                &ldquo;
              </span>

              {/* Large faded quote mark decoration (right) */}
              <Quote
                className={cn("absolute top-4 right-4 sm:top-6 sm:right-6 size-24 sm:size-32 opacity-[0.06]", a.text)}
                aria-hidden
              />

              {/* Context label — replaces the formulaic "5.0 / Verified Partner" trust strip */}
              <div className="relative mb-5 flex items-center gap-2">
                <span className={cn("size-1.5 rounded-full", a.dot)} aria-hidden />
                <span className="text-[0.7rem] uppercase tracking-[0.22em] font-medium text-muted-foreground">
                  {t.context}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="relative text-lg sm:text-xl leading-relaxed text-foreground/90 font-display italic text-pretty">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="mt-8 flex items-center gap-4">
                <div
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full font-display text-lg font-semibold ring-2 shrink-0",
                    a.bg,
                    a.text,
                    a.border
                  )}
                  aria-hidden
                >
                  {t.author
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-foreground">{t.author}</span>
                  <div className="text-sm text-muted-foreground">
                    {t.role} · <span className="text-foreground/80">{t.org}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ChevronLeft className="size-4" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((tm, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Show testimonial ${i + 1} from ${tm.org}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    i === active
                      ? cn("size-2.5", accentMap[tm.accent].dot)
                      : "size-1.5 bg-border hover:bg-muted-foreground/40"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          {/* Live region announcing the active testimonial for screen readers */}
          <div aria-live="polite" className="sr-only">
            Showing testimonial {active + 1} of {TESTIMONIALS.length}: {t.author}, {t.role}, {t.org}.
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
