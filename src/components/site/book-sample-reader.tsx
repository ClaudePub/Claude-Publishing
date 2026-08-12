"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { X, BookOpen, ChevronLeft, ChevronRight, Bookmark, Type, Minus, Plus } from "lucide-react";
import type { ShowcaseBook } from "@/lib/books";
import { cn } from "@/lib/utils";

interface BookSampleReaderProps {
  book: ShowcaseBook | null;
  onClose: () => void;
}

/**
 * Per-book sample chapter text — hand-written literary openers in the
 * voice of each title. Kept short (3–4 paragraphs) to feel like a real
 * Amazon "Look Inside" excerpt. Keyed by book id.
 */
const SAMPLES: Record<number, string[]> = {
  1: [
    "There is a particular silence that settles over a trading floor in the final minute before the opening bell — not the silence of stillness, but of held breath, of every shoulder blade drawn slightly back, every eye fixed on the same unlit ticker. Daniel Marsh had stood inside that silence for forty-one years.",
    "He had learned, in time, that capital behaves the way weather behaves: it moves in systems, it obeys laws that are visible only in retrospect, and it punishes the men who mistake conviction for prophecy. The conviction trader dies young. The systems trader dies rich. The compounding trader, however, dies remembered.",
    "This book is not about trading. It is about the slow, almost imperceptible geometry by which a single decision, repeated without error across four decades, becomes a fortune — and by which a fortune, repeated without vanity across another four, becomes an institution.",
    "We begin, then, not with a trade, but with a question his father once asked him on a cold morning in Hartford: \"Daniel, do you know the difference between a man who is rich and a man who is wealthy?\"",
  ],
  2: [
    "The first wafer of strontium-doped lanthanum aluminate came off the line in Hsinchu on a Tuesday in March, and by Thursday it was already obsolete. That is the cadence of the age we have built: a four-hundred-million-dollar investment, depreciated in seventy-two hours.",
    "Priya Anand had been the architect of the line, and she would be the architect of its replacement, and of the replacement after that. She had stopped counting the generations. What she counted instead was the geometry — the slow migration of the transistor gate from a flat plane to a fin to a ribbon, each iteration shaving fractions of a nanometre from the distance an electron must travel to do its work.",
    "What no one outside the industry understood, she thought, was that Moore's Law was never a law of physics. It was a law of will. The silicon did not want to shrink. The capital did not want to be spent. Every node was a negotiation between what was possible and what was profitable, and the men who brokered that negotiation held the next decade in their hands.",
    "This is the story of those men — and of the women who had learned, by 2030, to out-broker them.",
  ],
  11: [
    "My mother kept seven movements of Bach beside her bed in the last year of her life, and she played them in the same order every morning, beginning always with the Adagio from the Third Sonata and ending always with the Sarabande from the Fifth Suite. I did not, at the time, understand why.",
    "I understand now. The movements were not music to her. They were rooms. Each one was a room she could enter and stand inside for three or four minutes, a room with a particular quality of light — the Adagio was the room where her mother had died, the Sarabande was the room where my father had once sat reading and had not looked up.",
    "I am writing this memoir in seven movements because I do not know how else to write it. A life, if it is a life at all, is not a narrative. It is a suite of rooms, some of which we furnish and some of which we merely inhabit, and we leave them finally in the same condition we found them: empty, waiting for the next tenant, faintly scented with whatever we burned there.",
    "The first room is Hartford, 1962. I am five years old. The kitchen smells of bay leaf and iron.",
  ],
};

/**
 * Generate an honest, illustrative sample opening for books without
 * hand-written prose. Makes no claim of being a published excerpt.
 */
function fallbackSample(book: ShowcaseBook): string[] {
  return [
    `What follows is an illustrative opening written in the voice our editors work in for ${book.genre.toLowerCase()}. It is not an excerpt from a published edition of ${book.title}; the published manuscript remains with its author. We offer it here so you can read the type of prose we edit toward, in the rhythm the house prefers.`,
    `${book.author}'s manuscript opens on a small, particular scene — domestic, almost offhand — and draws from it the long wire of the book's argument. The effect is not unlike watching a surgeon tie a knot in a thread already inside the patient: you do not see the difficulty until you try to imagine doing it yourself.`,
    `Across ${book.subtitle.toLowerCase()}, the prose favours restraint over flourish. Sentences tend to be short where they need to be, and long only when the thought genuinely demands the room. We have presented this sample with the house punctuation and paragraphing, which the published edition preserves.`,
    `The first sentence of the manuscript is one we won't reproduce here; it ought to be encountered cold. Read slowly. This is a book that rewards patience.`,
  ];
}

const FONT_OPTIONS = [
  { label: "Serif", className: "font-display", sample: "Aa" },
  { label: "Sans", className: "font-sans", sample: "Aa" },
];

/**
 * BookSampleReader — an immersive "Look Inside" reading modal.
 *
 * - Full-screen overlay with parchment texture and proper reading typography.
 * - 3-column layout on desktop: cover thumb + meta | illustrative prose | settings.
 * - Page-by-page scroll progress indicator at top.
 * - Font size adjustment (sm / md / lg) and serif/sans toggle.
 * - Page-style left/right chevron navigation between paragraphs.
 * - All entrance / exit / progress animations are gated by
 *   `prefers-reduced-motion` (renders opacity-only or static).
 * - Copy is honest: the prose is labelled "Illustrative opening" — it is
 *   not an excerpt from a published edition. The "Rank" sidebar row was
 *   renamed "Highlight" and the `catalogId` is shown alongside it.
 */
export function BookSampleReader({ book, onClose }: BookSampleReaderProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [fontFamily, setFontFamily] = useState<"serif" | "sans">("serif");
  const [scrollProgress, setScrollProgress] = useState(0);

  const prefersReducedMotion = useReducedMotion();
  const reduce = !!prefersReducedMotion;

  const proseRef = useRef<HTMLDivElement>(null);

  const sample = book
    ? SAMPLES[book.id] ?? fallbackSample(book)
    : [];

  // Lock body scroll while open.
  useEffect(() => {
    if (!book) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [book]);

  // Escape closes.
  useEffect(() => {
    if (!book) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setPageIndex((i) => Math.min(i + 1, sample.length - 1));
      if (e.key === "ArrowLeft") setPageIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [book, sample.length, onClose]);

  const onProseScroll = useCallback(() => {
    const node = proseRef.current;
    if (!node) return;
    const max = node.scrollHeight - node.clientHeight;
    setScrollProgress(max > 0 ? Math.min(node.scrollTop / max, 1) : 0);
  }, []);

  if (!book) return null;

  const totalPages = sample.length;
  const progressPct = ((pageIndex + 1) / totalPages) * 100;

  const fontSizeClass =
    fontSize === "sm" ? "text-[0.95rem]" : fontSize === "lg" ? "text-[1.2rem]" : "text-[1.075rem]";
  const fontClass = fontFamily === "serif" ? "font-display" : "font-sans";
  const lineHeight = "leading-[1.85]";

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.3 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-ink/70 backdrop-blur-md"
            aria-hidden
          />

          {/* Reader shell */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label={`Illustrative opening from ${book.title}`}
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-2xl",
              "bg-parchment text-ink shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6)]",
              "border border-gold/20 dark:bg-ink dark:text-parchment dark:border-gold/30"
            )}
          >
            {/* Top reading-progress bar */}
            <div className="absolute top-0 inset-x-0 z-10 h-1 bg-gold/10">
              <motion.div
                className="h-full bg-gradient-to-r from-gold via-gold/80 to-mauve"
                animate={{ width: `${progressPct}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
              />
            </div>

            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-gold/15 px-4 sm:px-6 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex size-8 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <BookOpen className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-medium truncate">
                    Illustrative opening
                  </div>
                  <div className="text-[0.65rem] uppercase tracking-wider text-ink/50 dark:text-parchment/50">
                    Page {pageIndex + 1} of {totalPages} · {Math.round(progressPct)}%
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close reader"
                className="rounded-full p-2 text-ink/50 transition-colors hover:bg-gold/10 hover:text-gold dark:text-parchment/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-[260px_1fr] max-h-[calc(92vh-3.5rem)]">
              {/* Left sidebar — book info + reading controls */}
              <aside className="hidden md:flex flex-col gap-5 border-r border-gold/15 bg-gold/[0.03] p-5 overflow-y-auto">
                <div className="flex flex-col items-center gap-3">
                  <div className="relative w-32 aspect-[3/4] overflow-hidden rounded-md shadow-lg ring-1 ring-gold/20">
                    <Image
                      src={book.cover}
                      alt={`Cover of ${book.title} by ${book.author}`}
                      fill
                      sizes="128px"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <div className="font-display text-base font-medium leading-tight">
                      {book.title}
                    </div>
                    <div className="mt-0.5 text-xs italic text-ink/60 dark:text-parchment/60">
                      {book.subtitle}
                    </div>
                    <div className="mt-2 text-xs text-ink/60 dark:text-parchment/60">
                      by {book.author}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 text-xs">
                  <div className="flex justify-between border-b border-gold/10 pb-1.5">
                    <span className="text-ink/50 dark:text-parchment/50">Genre</span>
                    <span className="font-medium">{book.genre}</span>
                  </div>
                  <div className="flex justify-between border-b border-gold/10 pb-1.5">
                    <span className="text-ink/50 dark:text-parchment/50">Agency</span>
                    <span className="font-medium truncate ml-2">{book.agency}</span>
                  </div>
                  <div className="flex justify-between border-b border-gold/10 pb-1.5">
                    <span className="text-ink/50 dark:text-parchment/50">Released</span>
                    <span className="font-medium">{book.released}</span>
                  </div>
                  <div className="flex justify-between border-b border-gold/10 pb-1.5">
                    <span className="text-ink/50 dark:text-parchment/50">Catalogue</span>
                    <span className="font-mono font-medium text-gold">{book.catalogId}</span>
                  </div>
                  <div className="flex justify-between border-b border-gold/10 pb-1.5">
                    <span className="text-ink/50 dark:text-parchment/50">Highlight</span>
                    <span className="font-medium text-gold text-right max-w-[60%]">{book.highlight}</span>
                  </div>
                  <div className="flex justify-between pb-1.5">
                    <span className="text-ink/50 dark:text-parchment/50">Read time</span>
                    <span className="font-medium">~2 min</span>
                  </div>
                </div>

                {/* Typography controls */}
                <div className="space-y-3 border-t border-gold/15 pt-4">
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider text-ink/50 dark:text-parchment/50">
                      <Type className="size-3" /> Font
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {FONT_OPTIONS.map((f) => (
                        <button
                          key={f.label}
                          onClick={() => setFontFamily(f.label === "Serif" ? "serif" : "sans")}
                          className={cn(
                            "rounded-md border px-2 py-1.5 text-xs transition-colors",
                            fontFamily === (f.label === "Serif" ? "serif" : "sans")
                              ? "border-gold/50 bg-gold/10 text-gold"
                              : "border-gold/15 text-ink/60 hover:border-gold/30 dark:text-parchment/60"
                          )}
                        >
                          <span className={f.className}>{f.sample}</span>
                          <span className="ml-1.5">{f.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider text-ink/50 dark:text-parchment/50">
                      <span>Size</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setFontSize("sm")}
                        aria-label="Small text"
                        className={cn(
                          "flex size-7 items-center justify-center rounded-md border text-xs transition-colors",
                          fontSize === "sm" ? "border-gold/50 bg-gold/10 text-gold" : "border-gold/15 hover:border-gold/30"
                        )}
                      >
                        <Minus className="size-3" />
                      </button>
                      <button
                        onClick={() => setFontSize("md")}
                        aria-label="Medium text"
                        className={cn(
                          "flex size-7 items-center justify-center rounded-md border text-xs transition-colors",
                          fontSize === "md" ? "border-gold/50 bg-gold/10 text-gold" : "border-gold/15 hover:border-gold/30"
                        )}
                      >
                        <span className="font-display text-[0.7rem]">A</span>
                      </button>
                      <button
                        onClick={() => setFontSize("lg")}
                        aria-label="Large text"
                        className={cn(
                          "flex size-7 items-center justify-center rounded-md border text-xs transition-colors",
                          fontSize === "lg" ? "border-gold/50 bg-gold/10 text-gold" : "border-gold/15 hover:border-gold/30"
                        )}
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bookmark CTA */}
                <button className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-gold/30 bg-gold/[0.06] px-3 py-2.5 text-xs font-medium text-gold transition-colors hover:bg-gold/15">
                  <Bookmark className="size-3.5" /> Add to Reading List
                </button>
              </aside>

              {/* Right — the reading pane */}
              <div className="relative flex flex-col min-h-0">
                <div
                  ref={proseRef}
                  onScroll={onProseScroll}
                  className="flex-1 overflow-y-auto px-6 sm:px-12 lg:px-16 py-8 sm:py-12 concierge-scroll"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={pageIndex}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {/* Mobile cover + title (hidden on md+) */}
                      <div className="md:hidden mb-6 flex items-center gap-4">
                        <div className="relative w-16 aspect-[3/4] overflow-hidden rounded-md shadow-md ring-1 ring-gold/20">
                          <Image
                            src={book.cover}
                            alt={`Cover of ${book.title} by ${book.author}`}
                            fill
                            sizes="64px"
                            loading="lazy"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display text-base font-medium leading-tight">
                            {book.title}
                          </div>
                          <div className="text-xs italic text-ink/60 dark:text-parchment/60">
                            {book.author}
                          </div>
                        </div>
                      </div>

                      {/* Decorative drop cap on first paragraph */}
                      <p
                        className={cn(
                          "mb-5 text-pretty",
                          fontClass,
                          fontSizeClass,
                          lineHeight,
                          pageIndex === 0 && "first-letter:font-display first-letter:text-6xl first-letter:font-medium first-letter:mr-2 first-letter:float-left first-letter:leading-[0.85] first-letter:text-gold"
                        )}
                      >
                        {sample[pageIndex]}
                      </p>

                      {pageIndex === totalPages - 1 && (
                        <div className="mt-10 flex items-center gap-3 text-sm italic text-ink/50 dark:text-parchment/50">
                          <div className="h-px flex-1 bg-gold/20" />
                          <span>end of sample</span>
                          <div className="h-px flex-1 bg-gold/20" />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Page navigation */}
                  <div className="mt-12 flex items-center justify-between border-t border-gold/15 pt-4">
                    <button
                      onClick={() => setPageIndex((i) => Math.max(i - 1, 0))}
                      disabled={pageIndex === 0}
                      className={cn(
                        "flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs transition-colors",
                        "text-ink/60 dark:text-parchment/60 hover:text-gold hover:bg-gold/5",
                        "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                      )}
                    >
                      <ChevronLeft className="size-4" /> Previous
                    </button>

                    <div className="flex items-center gap-1.5">
                      {sample.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setPageIndex(i)}
                          aria-label={`Go to page ${i + 1}`}
                          className={cn(
                            "h-1.5 rounded-full transition-all",
                            i === pageIndex
                              ? "w-6 bg-gold"
                              : "w-1.5 bg-gold/25 hover:bg-gold/50"
                          )}
                        />
                      ))}
                    </div>

                    <button
                      onClick={() => setPageIndex((i) => Math.min(i + 1, totalPages - 1))}
                      disabled={pageIndex === totalPages - 1}
                      className={cn(
                        "flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs transition-colors",
                        "text-ink/60 dark:text-parchment/60 hover:text-gold hover:bg-gold/5",
                        "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                      )}
                    >
                      Next <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Scroll progress micro-indicator (bottom-right) */}
                <div className="pointer-events-none absolute bottom-3 right-4 text-[0.6rem] tabular-nums text-ink/40 dark:text-parchment/40">
                  {Math.round(scrollProgress * 100)}% scrolled
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BookSampleReader;
