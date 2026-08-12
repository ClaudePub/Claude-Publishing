"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types & data                                                       */
/* ------------------------------------------------------------------ */

interface Article {
  id: number;
  category: "Process" | "Technology" | "Craft";
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  accent: "gold" | "mauve" | "sage";
  featured?: boolean;
}

/**
 * Four short editorial pieces from the house. These are honest
 * editorial notes on craft, process, and the tools we use — not
 * fabricated journal citations with invented volume/issue numbers.
 * Dates are real 2025 dates. Authors are canonical Claude Publishing
 * staff
 * (Tucker Peterson = Lead Editor; Andrew Marsh = Operations
 * Director; Priya Sharma = Metadata & SEO Specialist per the
 * team roster).
 *
 * Cards are non-clickable: we do not have individual article pages
 * yet, so we don't pretend there's a full essay behind the excerpt.
 * Each card carries an `id="article-{n}"` anchor so a future deep
 * link can target it without touching the markup.
 */
const ARTICLES: Article[] = [
  {
    id: 1,
    category: "Process",
    title: "How we structure a three-pass edit",
    excerpt:
      "Every manuscript that comes into the house goes through three passes — structural, line, and voice. Here is what each pass actually does, and where AI-assisted analysis fits in.",
    author: "Tucker Peterson",
    date: "May 14, 2025",
    readTime: "9 min",
    accent: "gold",
    featured: true,
  },
  {
    id: 2,
    category: "Technology",
    title: "What AI-assisted analysis actually does",
    excerpt:
      "Comp-title research, readability scoring, metadata generation. We use AI for the parts that used to eat an editor's evening — a human editor reviews every output before it touches the manuscript.",
    author: "Andrew Marsh",
    date: "April 8, 2025",
    readTime: "7 min",
    accent: "mauve",
  },
  {
    id: 3,
    category: "Craft",
    title: "Comp titles: why they matter for KDP",
    excerpt:
      "Amazon categories are crowded. The right comp titles tell the algorithm where your book belongs — and tell the reader what to expect when they open it.",
    author: "Priya Sharma",
    date: "March 12, 2025",
    readTime: "6 min",
    accent: "sage",
  },
  {
    id: 4,
    category: "Craft",
    title: "On voice: what editors listen for",
    excerpt:
      "Voice is the part of a manuscript that resists a checklist. Here is what our editors actually listen for on the third pass — and what they leave alone.",
    author: "Tucker Peterson",
    date: "February 19, 2025",
    readTime: "8 min",
    accent: "mauve",
  },
];

/* Static accent class map — keeps Tailwind's purge happy. */
const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/30",
    dot: "bg-gold",
    rule: "from-gold/60",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve/10",
    border: "border-mauve/30",
    dot: "bg-mauve",
    rule: "from-mauve/60",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage/10",
    border: "border-sage/30",
    dot: "bg-sage",
    rule: "from-sage/60",
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function Journal() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (reduceMotion && mounted) {
    return <JournalStatic />;
  }

  const [featured, ...rest] = ARTICLES;

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      {/* Soft parchment glow — sage top-right, gold bottom-left */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 85% 15%, rgba(147,168,151,0.06), transparent 60%), radial-gradient(700px 500px at 10% 90%, rgba(197,160,89,0.06), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Editorial notes
          </motion.span>
          <motion.h2
            id="journal-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            From the journal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Short pieces on craft, process, and the tools we use. We
            publish roughly two a month.
          </motion.p>
        </div>

        {/* Featured + grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <motion.article
            id={`article-${featured.id}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="group relative lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:shadow-[0_30px_70px_-40px_rgba(27,27,27,0.4)] hover:border-gold/30 hover:-translate-y-1 focus-within:border-gold/30"
          >
            <FeaturedCover article={featured} />
            <FeaturedBody article={featured} />
          </motion.article>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {rest.map((a, i) => (
              <motion.article
                key={a.id}
                id={`article-${a.id}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group relative flex items-stretch gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-500 hover:shadow-[0_18px_40px_-30px_rgba(27,27,27,0.3)] hover:border-gold/30 hover:-translate-y-0.5"
              >
                <ArticleRowContent article={a} />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared presentational pieces                                       */
/* ------------------------------------------------------------------ */

/**
 * FeaturedCover — replaces the previous fake "CP" monogram gradient
 * cover. The cover is now honest typography: the article title set
 * in Playfair Display on a parchment card with a gold rule. No
 * fabricated magazine masthead, no fake volume/issue number.
 */
function FeaturedCover({ article }: { article: Article }) {
  const a = accentMap[article.accent];
  return (
    <div className="relative aspect-[16/10] sm:aspect-[16/8] overflow-hidden bg-background paper-grain">
      {/* Soft accent wash */}
      <div
        className={cn("absolute inset-0 opacity-60", a.bg)}
        aria-hidden
      />

      {/* Top: category + gold rule */}
      <div className="absolute inset-x-7 sm:inset-x-12 top-7 sm:top-10">
        <div className="flex items-center gap-2">
          <span className={cn("size-1.5 rounded-full", a.dot)} aria-hidden />
          <span className={cn("eyebrow", a.text)}>{article.category}</span>
        </div>
        <div
          className={cn(
            "mt-3 h-px w-16 bg-gradient-to-r to-transparent",
            a.rule,
          )}
          aria-hidden
        />
      </div>

      {/* Centre: the article title set in Playfair — the cover IS the title */}
      <div className="absolute inset-x-7 sm:inset-x-12 top-1/2 -translate-y-1/2">
        <h3 className="font-display text-3xl sm:text-5xl font-medium leading-[1.06] tracking-tight text-foreground text-balance">
          {article.title}
        </h3>
      </div>

      {/* Bottom: author + read time */}
      <div className="absolute inset-x-7 sm:inset-x-12 bottom-6 sm:bottom-8 flex items-center justify-between gap-4">
        <span className="text-[0.7rem] sm:text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {article.author}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[0.7rem] sm:text-xs text-muted-foreground">
          <Clock className="size-3.5" aria-hidden />
          {article.readTime} read
        </span>
      </div>
    </div>
  );
}

function FeaturedBody({ article }: { article: Article }) {
  const a = accentMap[article.accent];
  return (
    <div className="p-7 sm:p-9">
      <p className="text-base leading-relaxed text-muted-foreground text-pretty">
        {article.excerpt}
      </p>
      <div className="mt-5 flex items-center gap-2.5 border-t border-border pt-5">
        <div
          className={cn(
            "flex size-9 items-center justify-center rounded-full font-display text-sm font-semibold ring-2",
            a.bg,
            a.text,
            a.border,
          )}
          aria-hidden
        >
          {article.author
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </div>
        <div className="text-xs">
          <div className="font-medium text-foreground">{article.author}</div>
          <div className="text-muted-foreground">{article.date}</div>
        </div>
      </div>
    </div>
  );
}

function ArticleRowContent({ article }: { article: Article }) {
  const a = accentMap[article.accent];
  return (
    <>
      {/* Number rail */}
      <div className="flex flex-col items-center gap-2 pt-1">
        <div
          className={cn(
            "flex size-9 items-center justify-center rounded-full font-display text-sm font-semibold",
            a.bg,
            a.text,
          )}
          aria-hidden
        >
          {String(article.id).padStart(2, "0")}
        </div>
        <div
          className={cn("h-full w-px flex-1 min-h-[24px]", a.bg)}
          aria-hidden
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="mb-1.5 flex items-center gap-2">
          <span className={cn("eyebrow", a.text)}>{article.category}</span>
          <span className="size-1 rounded-full bg-border" aria-hidden />
          <span className="inline-flex items-center gap-1 text-[0.7rem] text-muted-foreground">
            <Clock className="size-3" aria-hidden />
            {article.readTime}
          </span>
        </div>
        <h4 className="font-display text-lg font-medium leading-snug text-foreground line-clamp-2">
          {article.title}
        </h4>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {article.excerpt}
        </p>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80">{article.author}</span>
          <span className="size-1 rounded-full bg-border" aria-hidden />
          <span>{article.date}</span>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Reduced-motion static fallback                                     */
/* ------------------------------------------------------------------ */

function JournalStatic() {
  const [featured, ...rest] = ARTICLES;
  return (
    <section
      id="journal"
      aria-labelledby="journal-heading-static"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <span className="eyebrow text-gold">Editorial notes</span>
          <h2
            id="journal-heading-static"
            className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            From the journal
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            Short pieces on craft, process, and the tools we use. We
            publish roughly two a month.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <article
            id={`article-${featured.id}`}
            className="group relative lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-card"
          >
            <FeaturedCover article={featured} />
            <FeaturedBody article={featured} />
          </article>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {rest.map((a) => (
              <article
                key={a.id}
                id={`article-${a.id}`}
                className="group relative flex items-stretch gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <ArticleRowContent article={a} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journal;
