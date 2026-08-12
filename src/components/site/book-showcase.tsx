"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  BookOpen,
  Building2,
  Calendar,
  Quote,
  GitCompare,
  LayoutGrid,
  List,
  Check,
  RotateCw,
  Sparkles,
} from "lucide-react";
import type { ShowcaseBook, Genre } from "@/lib/books";
import { GENRES } from "@/lib/books";
import { cn } from "@/lib/utils";
import { BookmarkButton } from "@/components/site/reading-list";
import { BookSampleReader } from "@/components/site/book-sample-reader";

/* ─── Field-name compatibility ──────────────────────────────────────────── */
/* Task 4a is migrating books.ts to `catalogId` / `highlight`. Until that
   lands we fall back to the legacy `isbn` / `rank` fields. */
type ShowcaseBookV2 = ShowcaseBook & {
  catalogId?: string;
  highlight?: string;
};

function getCatalogId(book: ShowcaseBook): string {
  return (book as ShowcaseBookV2).catalogId ?? book.isbn ?? "";
}
function getHighlight(book: ShowcaseBook): string {
  return (book as ShowcaseBookV2).highlight ?? book.rank ?? "";
}

type Gen = Genre | "All";

interface ApiResponse {
  count: number;
  genres: Gen[];
  books: ShowcaseBook[];
}

/* ─── Accent color tokens ───────────────────────────────────────────────── */
const accentText: Record<ShowcaseBook["accent"], string> = {
  gold: "text-gold",
  mauve: "text-mauve",
  sage: "text-sage",
};
const accentBg: Record<ShowcaseBook["accent"], string> = {
  gold: "bg-gold/12",
  mauve: "bg-mauve/12",
  sage: "bg-sage/12",
};
const accentBorder: Record<ShowcaseBook["accent"], string> = {
  gold: "border-gold/30",
  mauve: "border-mauve/30",
  sage: "border-sage/30",
};
const accentDot: Record<ShowcaseBook["accent"], string> = {
  gold: "bg-gold",
  mauve: "bg-mauve",
  sage: "bg-sage",
};

/* ─── Shared image sizes string for next/image ──────────────────────────── */
const COVER_SIZES =
  "(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw";

/* ════════════════════════════════════════════════════════════════════════ */
export function BookShowcase() {
  const [active, setActive] = useState<Gen>("All");
  const [loaded, setLoaded] = useState<Gen>("All");
  const [books, setBooks] = useState<ShowcaseBook[]>([]);
  const [selectedBook, setSelectedBook] = useState<ShowcaseBook | null>(null);
  const [sampleBook, setSampleBook] = useState<ShowcaseBook | null>(null);
  const loading = active !== loaded;

  /* ── Comparison mode ── */
  const [compareMode, setCompareMode] = useState(false);
  const [selectedBooks, setSelectedBooks] = useState<ShowcaseBook[]>([]);

  /* ── View mode (grid / list) ── */
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    let cancelled = false;
    const url =
      active === "All" ? "/api/books" : `/api/books?genre=${encodeURIComponent(active)}`;
    fetch(url)
      .then((r) => r.json())
      .then((data: ApiResponse) => {
        if (!cancelled) {
          setBooks(data.books ?? []);
          setLoaded(active);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(active);
      });
    return () => {
      cancelled = true;
    };
  }, [active]);

  const visible = useMemo(() => books.slice(0, 12), [books]);

  /* ── Genre counts ── */
  const genreCounts = useMemo(() => {
    const counts: Record<string, number> = { All: books.length };
    books.forEach((b) => {
      counts[b.genre] = (counts[b.genre] || 0) + 1;
    });
    return counts;
  }, [books]);

  const openModal = useCallback((book: ShowcaseBook) => {
    setSelectedBook(book);
  }, []);
  const closeModal = useCallback(() => setSelectedBook(null), []);

  /* ── Compare helpers ── */
  const toggleCompareBook = useCallback((book: ShowcaseBook) => {
    setSelectedBooks((prev) => {
      const idx = prev.findIndex((b) => b.id === book.id);
      if (idx >= 0) return prev.filter((_, i) => i !== idx);
      if (prev.length >= 2) return [prev[1], book];
      return [...prev, book];
    });
  }, []);
  const exitCompareMode = useCallback(() => {
    setCompareMode(false);
    setSelectedBooks([]);
  }, []);
  const isCompareSelected = useCallback(
    (id: number) => selectedBooks.some((b) => b.id === id),
    [selectedBooks],
  );

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-heading"
      className="relative py-24 sm:py-32 bg-secondary/30 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 50% 0%, rgba(197,160,89,0.08), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            The Catalogue
          </motion.span>
          <motion.h2
            id="catalogue-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance max-w-3xl"
          >
            Twelve titles from the current imprint.
            <span className="text-mauve italic"> All live on KDP.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl text-sm sm:text-base text-muted-foreground text-pretty"
          >
            A cross-section of recent titles from the Claude Publishing
            catalogue. Each cover is commissioned and each description is
            written in-house. Click any title for its editorial dossier.
          </motion.p>
        </div>

        {/* Genre filter — radio-group semantics */}
        <div
          role="radiogroup"
          aria-label="Filter by genre"
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          {GENRES.map((g) => {
            const selected = active === g;
            return (
              <button
                key={g}
                role="radio"
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(g)}
                onKeyDown={(e: ReactKeyboardEvent<HTMLButtonElement>) => {
                  // Arrow-key navigation for the radio group
                  const items = GENRES;
                  const idx = items.indexOf(g);
                  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    e.preventDefault();
                    const next = items[(idx + 1) % items.length];
                    setActive(next);
                    (
                      e.currentTarget.parentElement?.querySelector?.(
                        `[data-gen="${next}"]`,
                      ) as HTMLButtonElement | null
                    )?.focus();
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    e.preventDefault();
                    const prev = items[(idx - 1 + items.length) % items.length];
                    setActive(prev);
                    (
                      e.currentTarget.parentElement?.querySelector?.(
                        `[data-gen="${prev}"]`,
                      ) as HTMLButtonElement | null
                    )?.focus();
                  }
                }}
                data-gen={g}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 min-h-[44px] inline-flex items-center",
                  selected
                    ? "text-ink"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="genre-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", damping: 28, stiffness: 320, mass: 0.8 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {g}
                  <span
                    className={cn(
                      "text-[0.6rem] tabular-nums transition-opacity duration-300",
                      selected ? "opacity-70" : "opacity-40",
                    )}
                  >
                    ({genreCounts[g] ?? 0})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* View toggle + Compare */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-border bg-card p-0.5 shadow-sm"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={cn(
                "flex size-9 items-center justify-center rounded-full transition-all duration-300",
                viewMode === "grid"
                  ? "bg-gold text-ink shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <LayoutGrid className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={cn(
                "flex size-9 items-center justify-center rounded-full transition-all duration-300",
                viewMode === "list"
                  ? "bg-gold text-ink shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <List className="size-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => (compareMode ? exitCompareMode() : setCompareMode(true))}
            aria-pressed={compareMode}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 shadow-sm min-h-[36px]",
              compareMode
                ? "border-gold/60 bg-gold/15 text-gold"
                : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-gold/40",
            )}
          >
            <GitCompare className="size-3.5" />
            {compareMode ? "Exit Compare" : "Compare"}
          </button>
        </div>

        {/* Grid / List */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <div className="aspect-[3/4] rounded-lg bg-muted animate-pulse" />
                    <div className="h-4 w-3/4 rounded bg-muted animate-pulse" />
                    <div className="h-3 w-1/2 rounded bg-muted animate-pulse" />
                  </div>
                ))}
              </motion.div>
            ) : viewMode === "grid" ? (
              <motion.ul
                key={`grid-${active}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7 list-none p-0"
              >
                {visible.map((book, i) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    index={i}
                    compareMode={compareMode}
                    isSelected={isCompareSelected(book.id)}
                    onClick={
                      compareMode ? () => toggleCompareBook(book) : () => openModal(book)
                    }
                  />
                ))}
              </motion.ul>
            ) : (
              <motion.ul
                key={`list-${active}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-4 list-none p-0"
              >
                {visible.map((book, i) => (
                  <BookListCard
                    key={book.id}
                    book={book}
                    index={i}
                    compareMode={compareMode}
                    isSelected={isCompareSelected(book.id)}
                    onClick={
                      compareMode ? () => toggleCompareBook(book) : () => openModal(book)
                    }
                  />
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          {!loading && visible.length === 0 && (
            <div className="text-center py-24 text-muted-foreground text-sm">
              No titles in this genre currently showcased.
            </div>
          )}
        </div>

        {/* Footer note */}
        <div className="mt-12 flex items-center justify-center gap-3 text-xs text-muted-foreground">
          <span className="h-px w-10 bg-border" />
          <span className="eyebrow">12 of 340 volumes · Full catalogue on request</span>
          <span className="h-px w-10 bg-border" />
        </div>
      </div>

      {/* Book Detail Modal */}
      <AnimatePresence>
        {selectedBook && (
          <BookModal
            book={selectedBook}
            onClose={closeModal}
            onReadSample={(b) => {
              setSampleBook(b);
              closeModal();
            }}
          />
        )}
      </AnimatePresence>

      {/* Book Sample Reader (immersive) */}
      <BookSampleReader
        key={sampleBook?.id ?? "none"}
        book={sampleBook}
        onClose={() => setSampleBook(null)}
      />

      {/* Comparison Panel */}
      <AnimatePresence>
        {compareMode && selectedBooks.length === 2 && (
          <ComparisonPanel
            left={selectedBooks[0]}
            right={selectedBooks[1]}
            onClose={exitCompareMode}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ──────────────────────────────────────────
   Book Card (Grid View) — flip on hover AND focus
   ────────────────────────────────────────── */
function BookCard({
  book,
  index,
  compareMode,
  isSelected,
  onClick,
}: {
  book: ShowcaseBook;
  index: number;
  compareMode: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const highlight = getHighlight(book);
  const catalogId = getCatalogId(book);
  const priority = index < 3;

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group flip-card flex flex-col cursor-pointer list-none",
        compareMode && isSelected && "ring-2 ring-gold rounded-lg",
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${book.title}. Focus or hover to see the back cover.`}
      onFocus={() => setFlipped(true)}
      onBlur={() => setFlipped(false)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      {/* 3D Flip Cover */}
      <div
        className="relative aspect-[3/4] rounded-lg"
        style={{ perspective: "1400px" }}
      >
        {/* Shelf shadow */}
        <div className="absolute -bottom-2 left-[10%] right-[10%] h-4 bg-gradient-to-b from-ink/15 to-transparent blur-[2px] pointer-events-none z-10" />

        {/* Compare checkbox indicator */}
        {compareMode && (
          <div
            className={cn(
              "absolute top-2.5 left-2.5 z-40 flex size-6 items-center justify-center rounded-full border-2 transition-all duration-300",
              isSelected
                ? "border-gold bg-gold text-ink"
                : "border-parchment/50 bg-ink/40 text-transparent group-hover:border-gold/60",
            )}
            aria-hidden
          >
            <Check className="size-3.5" strokeWidth={3} />
          </div>
        )}

        {/* Highlight badge */}
        {!compareMode && highlight && (
          <div
            className={cn(
              "absolute top-2.5 left-2.5 z-40 flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6rem] font-medium backdrop-blur-md transition-opacity duration-300",
              accentBg[book.accent],
              accentBorder[book.accent],
              "text-foreground",
              flipped ? "opacity-0" : "opacity-100 group-hover:opacity-0",
            )}
          >
            <Sparkles className="size-2.5" />
            {highlight}
          </div>
        )}

        {/* Bookmark */}
        <div
          className={cn(
            "absolute top-2.5 right-2.5 z-40 transition-opacity duration-300",
            flipped ? "opacity-0" : "opacity-100 group-hover:opacity-0",
          )}
        >
          <BookmarkButton book={book} variant="overlay" />
        </div>

        {/* Flip hint */}
        <div
          className={cn(
            "absolute bottom-2.5 right-2.5 z-40 flex items-center gap-1 rounded-full border border-gold/30 bg-ink/70 px-2 py-0.5 text-[0.55rem] font-medium text-gold backdrop-blur-md transition-all duration-300",
            flipped ? "opacity-0 scale-90" : "opacity-100 group-hover:opacity-0 group-hover:scale-90",
          )}
        >
          <RotateCw className="size-2.5" />
          Flip
        </div>

        {/* The flippable card */}
        <div className="flip-card-inner relative w-full h-full">
          {/* FRONT */}
          <div className="flip-card-face flip-card-front absolute inset-0 overflow-hidden rounded-lg bg-secondary shadow-[0_18px_40px_-22px_rgba(27,27,27,0.45)] group-hover:shadow-[0_24px_50px_-20px_rgba(27,27,27,0.55)] group-hover:ring-2 group-hover:ring-gold/30 transition-shadow duration-500">
            {/* Spine sheen */}
            <div className="absolute left-0 top-0 bottom-0 w-[6px] bg-gradient-to-r from-black/30 via-black/5 to-transparent z-20 pointer-events-none group-hover:animate-[spine-shimmer_1.5s_ease-in-out_infinite]" />
            <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-black/10 z-10 pointer-events-none" />
            <div className="absolute right-0 top-2 bottom-2 w-[3px] bg-gradient-to-l from-parchment/20 via-parchment/10 to-transparent z-10 pointer-events-none" />

            <Image
              src={book.cover}
              alt={`Front cover of ${book.title} by ${book.author}`}
              fill
              sizes={COVER_SIZES}
              priority={priority}
              className={cn(
                "object-cover transition-all duration-700",
                "group-hover:scale-[1.03]",
              )}
            />

            {/* Hover overlay (front) */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/20 to-transparent p-3.5 opacity-0 translate-y-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none">
              <p className="text-[0.7rem] leading-relaxed text-parchment/90 line-clamp-3">
                &ldquo;{book.pull}&rdquo;
              </p>
              <div className="mt-2 flex items-center gap-1 text-[0.65rem] font-medium text-gold">
                Focus or hover to read the back
                <ArrowUpRight className="size-3" />
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="flip-card-face flip-card-back absolute inset-0 overflow-hidden rounded-lg bg-parchment shadow-[0_18px_40px_-22px_rgba(27,27,27,0.55)] ring-1 ring-gold/30">
            <div className="absolute right-0 top-0 bottom-0 w-[6px] bg-gradient-to-l from-black/20 via-black/5 to-transparent z-20 pointer-events-none" />
            <div className={cn("absolute top-0 inset-x-0 h-[3px] z-20", accentDot[book.accent])} />

            <Image
              src={book.backCover}
              alt={`Back cover of ${book.title} showing synopsis and catalogue reference ${catalogId}`}
              fill
              sizes={COVER_SIZES}
              loading="lazy"
              className="object-cover"
            />

            {/* "Back to front" hint */}
            <div className="absolute bottom-2.5 left-2.5 z-30 flex items-center gap-1 rounded-full border border-ink/15 bg-parchment/80 px-2 py-0.5 text-[0.55rem] font-medium text-ink backdrop-blur-md pointer-events-none">
              <RotateCw className="size-2.5" />
              Back
            </div>
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-3.5 px-0.5">
        <div className="flex items-center gap-1.5">
          <span className={cn("size-1 rounded-full", accentDot[book.accent])} />
          <span className="text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
            {book.genre}
          </span>
        </div>
        <h3 className="mt-1.5 font-display text-base font-medium leading-snug text-foreground line-clamp-2 group-hover:text-gold transition-colors duration-300">
          {book.title}
        </h3>
        <p className="mt-0.5 text-xs italic text-muted-foreground line-clamp-1">
          {book.subtitle}
        </p>
        <div className="mt-2 flex items-center justify-between text-[0.7rem] text-muted-foreground">
          <span>{book.author}</span>
          <span className={accentText[book.accent]}>{book.released}</span>
        </div>
      </div>
    </motion.li>
  );
}

/* ──────────────────────────────────────────
   Book List Card (List View)
   ────────────────────────────────────────── */
function BookListCard({
  book,
  index,
  compareMode,
  isSelected,
  onClick,
}: {
  book: ShowcaseBook;
  index: number;
  compareMode: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  const highlight = getHighlight(book);
  const catalogId = getCatalogId(book);
  const priority = index < 3;

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.04, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group flex gap-5 sm:gap-6 rounded-xl border border-border bg-card p-4 sm:p-5 cursor-pointer transition-all duration-300 hover:border-gold/30 hover:shadow-[0_8px_30px_-12px_rgba(27,27,27,0.3)] list-none",
        compareMode && isSelected && "ring-2 ring-gold border-gold/50",
      )}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${book.title}`}
    >
      {/* Compare checkbox */}
      {compareMode && (
        <div className="flex items-center pr-1">
          <div
            className={cn(
              "flex size-6 items-center justify-center rounded-full border-2 transition-all duration-300",
              isSelected
                ? "border-gold bg-gold text-ink"
                : "border-border bg-card text-transparent group-hover:border-gold/60",
            )}
            aria-hidden
          >
            <Check className="size-3.5" strokeWidth={3} />
          </div>
        </div>
      )}

      {/* Cover thumbnail — front, swaps to back on hover */}
      <div className="relative w-20 sm:w-24 flex-shrink-0 aspect-[3/4] overflow-hidden rounded-md bg-secondary shadow-md">
        <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-r from-black/30 via-black/5 to-transparent z-20 pointer-events-none" />
        <Image
          src={book.cover}
          alt={`Front cover of ${book.title} by ${book.author}`}
          fill
          sizes="96px"
          priority={priority}
          className={cn(
            "object-cover transition-opacity duration-300",
            "group-hover:opacity-0",
          )}
        />
        <Image
          src={book.backCover}
          alt={`Back cover of ${book.title} showing synopsis and catalogue reference ${catalogId}`}
          fill
          sizes="96px"
          loading="lazy"
          className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[0.6rem] uppercase tracking-wider font-medium",
              accentBg[book.accent],
              accentBorder[book.accent],
            )}
          >
            <span className={cn("size-1 rounded-full", accentDot[book.accent])} />
            {book.genre}
          </span>
          {highlight && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6rem] font-medium",
                accentBg[book.accent],
                accentBorder[book.accent],
              )}
            >
              <Sparkles className="size-2.5" />
              {highlight}
            </span>
          )}
        </div>
        <h3 className="font-display text-lg sm:text-xl font-medium leading-snug text-foreground line-clamp-1 group-hover:text-gold transition-colors duration-300">
          {book.title}
        </h3>
        <p className="text-sm italic text-muted-foreground line-clamp-1">
          {book.subtitle}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span>{book.author}</span>
          <span className={accentText[book.accent]}>{book.released}</span>
        </div>
        <p className="text-[0.7rem] leading-relaxed text-muted-foreground/80 line-clamp-2 mt-0.5">
          &ldquo;{book.pull}&rdquo;
        </p>
      </div>

      {/* Bookmark + arrow */}
      <div className="flex flex-col items-center gap-2 self-center flex-shrink-0">
        <BookmarkButton book={book} />
        <ArrowUpRight className="size-4 text-muted-foreground/40 group-hover:text-gold transition-colors duration-300" />
      </div>
    </motion.li>
  );
}

/* ──────────────────────────────────────────
   Comparison Panel
   ────────────────────────────────────────── */
function ComparisonPanel({
  left,
  right,
  onClose,
}: {
  left: ShowcaseBook;
  right: ShowcaseBook;
  onClose: () => void;
}) {
  const fields: { label: string; l: string; r: string }[] = [
    { label: "Title", l: left.title, r: right.title },
    { label: "Author", l: left.author, r: right.author },
    { label: "Genre", l: left.genre, r: right.genre },
    { label: "Highlight", l: getHighlight(left), r: getHighlight(right) },
    { label: "Release", l: left.released, r: right.released },
    { label: "Agency", l: left.agency, r: right.agency },
  ];

  return (
    <motion.div
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "100%", opacity: 0 }}
      transition={{ type: "spring", damping: 28, stiffness: 300 }}
      className="fixed bottom-0 left-0 right-0 z-[55] max-h-[60vh] overflow-y-auto"
      role="dialog"
      aria-label="Book comparison"
    >
      <div className="mx-auto max-w-3xl p-4 sm:p-6">
        <div className="rounded-2xl border border-gold/20 bg-parchment/85 backdrop-blur-xl shadow-[0_-20px_60px_-15px_rgba(27,27,27,0.35)]">
          {/* Header */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-gold/15">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-full bg-gold/15 text-gold">
                <GitCompare className="size-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-medium text-foreground">
                  Book Comparison
                </h3>
                <p className="text-[0.7rem] text-muted-foreground">
                  Side-by-side editorial comparison
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison"
              className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Comparison table */}
          <div className="px-5 sm:px-6 py-4 space-y-0">
            {/* Cover row */}
            <div className="flex items-center gap-4 pb-4 border-b border-border/50">
              <div className="flex-1 flex justify-center">
                <div className="relative w-20 aspect-[3/4] overflow-hidden rounded-md bg-secondary shadow-md">
                  <Image
                    src={left.cover}
                    alt={`Front cover of ${left.title} by ${left.author}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex size-8 items-center justify-center rounded-full bg-gold/10 text-gold flex-shrink-0">
                <GitCompare className="size-3.5" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative w-20 aspect-[3/4] overflow-hidden rounded-md bg-secondary shadow-md">
                  <Image
                    src={right.cover}
                    alt={`Front cover of ${right.title} by ${right.author}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Data rows */}
            {fields.map((f) => (
              <div
                key={f.label}
                className="flex items-start gap-4 py-2.5 border-b border-border/30 last:border-b-0"
              >
                <div className="flex-1 text-right">
                  <span className="text-sm text-foreground font-medium leading-snug">
                    {f.l}
                  </span>
                </div>
                <div className="flex-shrink-0 w-16 text-center">
                  <span className="text-[0.6rem] uppercase tracking-wider text-muted-foreground font-medium">
                    {f.label}
                  </span>
                </div>
                <div className="flex-1 text-left">
                  <span className="text-sm text-foreground font-medium leading-snug">
                    {f.r}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────
   Book Detail Modal — focus trap, Escape, restore focus
   ────────────────────────────────────────── */
function BookModal({
  book,
  onClose,
  onReadSample,
}: {
  book: ShowcaseBook;
  onClose: () => void;
  onReadSample: (book: ShowcaseBook) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const highlight = getHighlight(book);
  const catalogId = getCatalogId(book);
  const a = accentText[book.accent];
  const abg = accentBg[book.accent];
  const abd = accentBorder[book.accent];
  const dot = accentDot[book.accent];

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement | null;

    // Focus the close button when modal opens
    const t = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        // Focus trap
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      // Restore focus to the trigger
      previouslyFocused.current?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" />

      {/* Panel */}
      <motion.div
        ref={panelRef}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-[0_40px_120px_-40px_rgba(27,27,27,0.6)]"
      >
        {/* Close */}
        <button
          ref={closeBtnRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 flex size-9 items-center justify-center rounded-full bg-secondary/80 text-foreground/70 hover:text-foreground transition-colors backdrop-blur-sm"
        >
          <X className="size-4" />
        </button>

        <div className="grid sm:grid-cols-5 gap-0">
          {/* Cover — front + back side by side */}
          <div className="sm:col-span-2 relative flex gap-2 p-3 bg-secondary/40 rounded-t-2xl sm:rounded-l-2xl sm:rounded-tr-none">
            <div className="relative flex-1 aspect-[3/4] overflow-hidden rounded-md shadow-md">
              <Image
                src={book.cover}
                alt={`Front cover of ${book.title} by ${book.author}`}
                fill
                sizes="(max-width: 640px) 45vw, 240px"
                className="object-cover"
              />
              <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-gradient-to-r from-black/30 via-black/5 to-transparent z-10" />
              <span className="absolute bottom-1.5 left-1.5 z-10 rounded bg-ink/70 px-1.5 py-0.5 text-[0.5rem] uppercase tracking-wider text-parchment/80">
                Front
              </span>
            </div>
            <div className="relative flex-1 aspect-[3/4] overflow-hidden rounded-md shadow-md bg-parchment">
              <Image
                src={book.backCover}
                alt={`Back cover of ${book.title} showing synopsis and catalogue reference ${catalogId}`}
                fill
                sizes="(max-width: 640px) 45vw, 240px"
                className="object-cover"
              />
              <span className="absolute bottom-1.5 left-1.5 z-10 rounded bg-parchment/80 px-1.5 py-0.5 text-[0.5rem] uppercase tracking-wider text-ink">
                Back
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="sm:col-span-3 p-6 sm:p-8 flex flex-col gap-5">
            {/* Genre + highlight */}
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] uppercase tracking-wider font-medium",
                  abg,
                  abd,
                )}
              >
                <span className={cn("size-1 rounded-full", dot)} />
                {book.genre}
              </span>
              {highlight && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.65rem] font-medium",
                    abg,
                    abd,
                  )}
                >
                  <Sparkles className="size-3" />
                  {highlight}
                </span>
              )}
            </div>

            {/* Title */}
            <div>
              <h3
                id="book-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium leading-tight text-foreground"
              >
                {book.title}
              </h3>
              <p className="mt-1 text-base italic text-muted-foreground">
                {book.subtitle}
              </p>
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <BookOpen className="size-3.5" />
                {book.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Building2 className="size-3.5" />
                {book.agency}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="size-3.5" />
                {book.released}
              </span>
            </div>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Editorial pull-quote */}
            <div className="relative pl-4 border-l-2 border-gold/40">
              <Quote
                className="absolute -left-1 -top-1 size-4 text-gold/40"
                aria-hidden
              />
              <p className="text-base leading-relaxed text-foreground/90 italic font-display text-pretty">
                {book.pull}
              </p>
            </div>

            {/* Synopsis */}
            <div className="rounded-xl border border-border bg-secondary/50 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Synopsis
                </span>
                {catalogId && (
                  <span className="text-[0.65rem] font-mono text-muted-foreground">
                    {catalogId}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
                {book.synopsis}
              </p>
            </div>

            {/* CTA */}
            <div className="mt-auto pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onReadSample(book)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all min-h-[44px]",
                  "bg-gold text-ink hover:bg-gold/85 hover:shadow-[0_8px_24px_-8px_rgba(197,160,89,0.5)]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                )}
              >
                <BookOpen className="size-3.5" />
                Read a sample chapter
              </button>
              <a
                href="/dashboard"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors min-h-[44px]",
                  "border border-border bg-secondary/40 text-foreground hover:bg-secondary hover:border-gold/30",
                )}
              >
                Request dossier
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default BookShowcase;
