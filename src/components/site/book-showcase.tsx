"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ArrowUpRight, Loader2 } from "lucide-react";
import type { ShowcaseBook, Genre } from "@/lib/books";
import { GENRES } from "@/lib/books";
import { cn } from "@/lib/utils";

type Gen = Genre | "All";

interface ApiResponse {
  count: number;
  genres: Gen[];
  books: ShowcaseBook[];
}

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

export function BookShowcase() {
  const [active, setActive] = useState<Gen>("All");
  const [loaded, setLoaded] = useState<Gen>("All");
  const [books, setBooks] = useState<ShowcaseBook[]>([]);
  // Loading is derived from the difference between the requested genre
  // and the genre whose data has actually arrived. This avoids calling
  // setState synchronously inside the effect body.
  const loading = active !== loaded;

  useEffect(() => {
    let cancelled = false;
    const url =
      active === "All"
        ? "/api/books"
        : `/api/books?genre=${encodeURIComponent(active)}`;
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

  return (
    <section
      id="catalogue"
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
            A curated cross-section of our 12,400-volume catalogue — every
            cover commissioned, every description engineered for the
            algorithm.
          </motion.p>
        </div>

        {/* Genre filter */}
        <div className="relative mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {GENRES.map((g) => (
              <button
                key={g}
                onClick={() => setActive(g)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                  active === g
                    ? "text-ink"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active === g && (
                  <motion.span
                    layoutId="genre-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  />
                )}
                <span className="relative z-10">{g}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center py-24 text-muted-foreground"
              >
                <Loader2 className="size-5 animate-spin text-gold" />
                <span className="ml-3 text-sm">Loading the imprint…</span>
              </motion.div>
            ) : (
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7"
              >
                {visible.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))}
              </motion.div>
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
          <span className="eyebrow">
            12 of 12,400 volumes · Full catalogue in the author dashboard
          </span>
          <span className="h-px w-10 bg-border" />
        </div>
      </div>
    </section>
  );
}

function BookCard({ book, index }: { book: ShowcaseBook; index: number }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Cover */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary shadow-[0_18px_40px_-22px_rgba(27,27,27,0.45)]">
        {/* Spine sheen */}
        <div className="absolute left-0 top-0 bottom-0 w-[6px] bg-gradient-to-r from-black/30 via-black/5 to-transparent z-20 pointer-events-none" />
        {/* Gold edge */}
        <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-black/10 z-10 pointer-events-none" />

        {!errored ? (
          <img
            src={book.cover}
            alt={`Cover of ${book.title} by ${book.author}`}
            loading={index < 4 ? "eager" : "lazy"}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-all duration-700",
              loaded ? "opacity-100 blur-0" : "opacity-0 blur-md",
              "group-hover:scale-[1.04]"
            )}
          />
        ) : (
          <CoverFallback book={book} />
        )}

        {!loaded && !errored && (
          <div className="absolute inset-0 animate-pulse bg-secondary" />
        )}

        {/* Rank badge */}
        <div
          className={cn(
            "absolute top-2.5 left-2.5 z-30 flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6rem] font-medium backdrop-blur-md",
            accentBg[book.accent],
            accentBorder[book.accent],
            "text-foreground"
          )}
        >
          <Award className="size-2.5" />
          {book.rank}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-ink/95 via-ink/30 to-transparent p-3.5 opacity-0 translate-y-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
          <p className="text-[0.7rem] leading-relaxed text-parchment/90 line-clamp-3">
            “{book.pull}”
          </p>
          <div className="mt-2 flex items-center gap-1 text-[0.65rem] font-medium text-gold">
            Read dossier
            <ArrowUpRight className="size-3" />
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-3.5 px-0.5">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "size-1 rounded-full",
              accentBg[book.accent].replace("/12", "")
            )}
          />
          <span className="text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
            {book.genre}
          </span>
        </div>
        <h3 className="mt-1.5 font-display text-base font-medium leading-snug text-foreground line-clamp-2">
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
    </motion.article>
  );
}

function CoverFallback({ book }: { book: ShowcaseBook }) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col items-center justify-center p-4 text-center",
        accentBg[book.accent]
      )}
    >
      <div className="font-display text-lg font-semibold text-foreground leading-tight">
        {book.title}
      </div>
      <div className="mt-2 h-px w-10 bg-current opacity-30" />
      <div className="mt-2 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
        {book.genre}
      </div>
    </div>
  );
}

export default BookShowcase;
