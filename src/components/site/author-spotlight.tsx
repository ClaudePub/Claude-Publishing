"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Author data                                                        */
/* ------------------------------------------------------------------ */

interface Author {
  name: string;
  genre: string;
  titles: string[];
  quote: string;
  accent: "gold" | "mauve" | "sage";
  initials: string;
}

const AUTHORS: Author[] = [
  {
    name: "Daniel R. Marsh",
    genre: "Business",
    titles: ["The Infinite Return"],
    quote: "Capital is patient. So is great editorial.",
    accent: "gold",
    initials: "DM",
  },
  {
    name: "Marguerite Lowell",
    genre: "Memoir",
    titles: ["Echoes of a Life"],
    quote: "A memoir should leave fingerprints, not footprints.",
    accent: "sage",
    initials: "ML",
  },
  {
    name: "Soren Vale",
    genre: "Sci-Fi & Fantasy",
    titles: ["The Aether Protocol"],
    quote: "Hard SF demands hard editing. Claude delivers both.",
    accent: "mauve",
    initials: "SV",
  },
  {
    name: "Eleanor Voss",
    genre: "Mystery & Thriller",
    titles: ["The Midnight Verdict"],
    quote: "A verdict at midnight, forty years in the making.",
    accent: "mauve",
    initials: "EV",
  },
  {
    name: "Lucia Ferrari",
    genre: "Romance",
    titles: ["A Summer in Siena"],
    quote: "Sunlight and vineyards — and a publisher who understood both.",
    accent: "gold",
    initials: "LF",
  },
  {
    name: "Tucker Peterson",
    genre: "Literary Fiction",
    titles: ["3 NYT Notable Titles"],
    quote: "Voice is everything. The algorithm is secondary.",
    accent: "sage",
    initials: "TP",
  },
];

/* ------------------------------------------------------------------ */
/*  Accent map                                                         */
/* ------------------------------------------------------------------ */

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold/10",
    ring: "ring-gold/30",
    border: "border-gold/30",
    soft: "bg-gold/10",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve/10",
    ring: "ring-mauve/30",
    border: "border-mauve/30",
    soft: "bg-mauve/10",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage/10",
    ring: "ring-sage/30",
    border: "border-sage/30",
    soft: "bg-sage/10",
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Slide variants for AnimatePresence                                 */
/* ------------------------------------------------------------------ */

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.4 },
      scale: { duration: 0.4 },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.96,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
      scale: { duration: 0.3 },
    },
  }),
};

/* ------------------------------------------------------------------ */
/*  Author card                                                        */
/* ------------------------------------------------------------------ */

function AuthorCard({
  author,
  isActive,
}: {
  author: Author;
  isActive: boolean;
}) {
  const a = accentMap[author.accent];

  return (
    <motion.article
      layout
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card p-7 sm:p-8 editorial-card focus-ring-gold",
        isActive
          ? "border-gold/40 shadow-[0_20px_60px_-20px_rgba(197,160,89,0.20)]"
          : "border-border"
      )}
    >
      {/* Accent corner glow */}
      <div
        className={cn(
          "absolute -top-16 -right-16 size-40 rounded-full blur-2xl opacity-40 transition-opacity duration-500 group-hover:opacity-70",
          a.soft
        )}
        aria-hidden
      />

      {/* Gold border glow for active center card */}
      {isActive && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            boxShadow:
              "inset 0 0 0 1px rgba(197, 160, 89, 0.15), 0 0 40px -8px rgba(197, 160, 89, 0.12)",
          }}
          aria-hidden
        />
      )}

      <div className="relative flex items-start gap-5">
        {/* Monogram avatar */}
        <div
          className={cn(
            "flex size-16 sm:size-20 shrink-0 items-center justify-center rounded-full font-display text-2xl sm:text-3xl font-semibold ring-2",
            a.soft,
            a.text,
            a.ring
          )}
        >
          {author.initials}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground leading-tight">
            {author.name}
          </h3>
          {/* Genre badge */}
          <span
            className={cn(
              "mt-2 inline-flex items-center rounded-full px-3 py-0.5 text-xs font-medium ring-1",
              a.bg,
              a.text,
              a.ring
            )}
          >
            {author.genre}
          </span>
        </div>
      </div>

      {/* Titles list */}
      <ul className="relative mt-5 space-y-1.5">
        {author.titles.map((title) => (
          <li
            key={title}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span className={cn("size-1.5 shrink-0 rounded-full", a.bg.replace("/10", ""))} />
            <span className="italic font-display">{title}</span>
          </li>
        ))}
      </ul>

      {/* Editorial quote */}
      <div className="relative mt-6 rounded-xl border border-border bg-muted/30 p-4">
        <span
          className={cn("font-display text-2xl leading-none", a.text, "opacity-30")}
          aria-hidden
        >
          &ldquo;
        </span>
        <p className="font-display italic text-sm sm:text-base leading-relaxed text-foreground/80 text-pretty -mt-1">
          {author.quote}
        </p>
        <span
          className={cn(
            "font-display text-2xl leading-none float-right -mt-1",
            a.text,
            "opacity-30"
          )}
          aria-hidden
        >
          &rdquo;
        </span>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function AuthorSpotlight() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = AUTHORS.length;

  /* Navigation helpers */
  const goTo = useCallback(
    (idx: number, dir?: number) => {
      setDirection(dir ?? (idx > active ? 1 : -1));
      setActive(idx);
    },
    [active]
  );

  const prev = useCallback(() => {
    const next = (active - 1 + total) % total;
    goTo(next, -1);
  }, [active, total, goTo]);

  const next = useCallback(() => {
    const n = (active + 1) % total;
    goTo(n, 1);
  }, [active, total, goTo]);

  /* Auto-rotate every 5s, pause on hover */
  useEffect(() => {
    if (paused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(next, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next, paused]);

  /* Compute visible indices for desktop (3 cards: prev, current, next) */
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  return (
    <section
      id="author-spotlight"
      aria-label="Author Spotlight"
      className="relative py-24 sm:py-32 parchment-grain section-reveal-top overflow-hidden"
    >
      {/* Warm ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(820px 520px at 85% 15%, rgba(197,160,89,0.07), transparent 60%), radial-gradient(720px 520px at 15% 85%, rgba(168,154,205,0.06), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Author Spotlight
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance max-w-3xl"
          >
            The voices behind the imprint
            <span className="text-mauve italic">.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Six authors who define what it means to publish with Claude — each
            a singular voice, each a testament to the editorial standard that
            has guided this house from its founding.
          </motion.p>
        </div>

        {/* Carousel container — hover pauses auto-rotation */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* ── Mobile: single card ── */}
          <div className="block lg:hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={active}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                <AuthorCard author={AUTHORS[active]} isActive />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Desktop: 3 cards (left / center / right) ── */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6 items-center">
            {/* Left (previous) card */}
            <motion.div
              key={`side-${prevIdx}`}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="origin-right"
              style={{ transform: "scale(0.95)", opacity: 0.6, filter: "blur(1px)" }}
            >
              <AuthorCard author={AUTHORS[prevIdx]} isActive={false} />
            </motion.div>

            {/* Center (active) card */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={`center-${active}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="origin-center"
                style={{ transform: "scale(1.05)", zIndex: 2 }}
              >
                <AuthorCard author={AUTHORS[active]} isActive />
              </motion.div>
            </AnimatePresence>

            {/* Right (next) card */}
            <motion.div
              key={`side-${nextIdx}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="origin-left"
              style={{ transform: "scale(0.95)", opacity: 0.6, filter: "blur(1px)" }}
            >
              <AuthorCard author={AUTHORS[nextIdx]} isActive={false} />
            </motion.div>
          </div>

          {/* ── Navigation arrows (desktop) ── */}
          <div className="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10">
            <button
              onClick={prev}
              aria-label="Previous author"
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-all duration-300 shadow-sm"
            >
              <ChevronLeft className="size-5" />
            </button>
          </div>
          <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10">
            <button
              onClick={next}
              aria-label="Next author"
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-all duration-300 shadow-sm"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* ── Navigation dots ── */}
        <div className="mt-10 flex items-center justify-center gap-4">
          {/* Mobile prev arrow */}
          <button
            onClick={prev}
            aria-label="Previous author"
            className="lg:hidden flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-2">
            {AUTHORS.map((author, i) => {
              const a = accentMap[author.accent];
              return (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to author ${i + 1}: ${author.name}`}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    i === active
                      ? cn("size-2.5", a.bg.replace("/10", ""))
                      : "size-1.5 bg-border hover:bg-foreground/30"
                  )}
                />
              );
            })}
          </div>

          {/* Mobile next arrow */}
          <button
            onClick={next}
            aria-label="Next author"
            className="lg:hidden flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        {/* Author name indicator line */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="mt-6 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-gold/30" aria-hidden />
            <span className="font-display text-sm text-muted-foreground italic">
              {AUTHORS[active].name}
            </span>
            <span className="h-px w-8 bg-gold/30" aria-hidden />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default AuthorSpotlight;
