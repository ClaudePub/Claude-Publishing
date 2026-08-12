"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, BookMarked } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionIndex } from "@/components/site/section-index";

interface Article {
  id: number;
  category: "Craft" | "Industry" | "AI & Editorial" | "KDP Strategy";
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  accent: "gold" | "mauve" | "sage";
  featured?: boolean;
}

const ARTICLES: Article[] = [
  {
    id: 1,
    category: "Craft",
    title: "On Voice: Why the Algorithm Cannot Replace the Editor's Ear",
    excerpt:
      "A century of editorial instinct compressed into a single principle: voice is not a metric, it's a posture. Our lead writer on what machines still can't hear — and why that's the imprint's moat.",
    author: "Tucker Peterson",
    date: "March 14, 2025",
    readTime: "8 min",
    accent: "mauve",
    featured: true,
  },
  {
    id: 2,
    category: "KDP Strategy",
    title: "The Description Engine: Engineering Blurbs for the Algorithm",
    excerpt:
      "How we A/B seed every book description against live Amazon query data — and why depth beats breadth on a single dominant channel.",
    author: "Andrew",
    date: "March 2, 2025",
    readTime: "6 min",
    accent: "gold",
  },
  {
    id: 3,
    category: "AI & Editorial",
    title: "Multi-Model Routing: DeepSeek, Claude, and the Division of Labour",
    excerpt:
      "Why structural reasoning, editorial voice, and metadata belong to different models — and how our router assigns the right tool to each task.",
    author: "Editorial Desk",
    date: "February 21, 2025",
    readTime: "10 min",
    accent: "sage",
  },
  {
    id: 4,
    category: "Industry",
    title: "Exclusive Distribution Is a Strategy, Not a Limitation",
    excerpt:
      "A short manifesto on why we publish through Amazon KDP alone — and what 80%+ market share actually buys you when you stop chasing breadth.",
    author: "Andrew",
    date: "February 9, 2025",
    readTime: "5 min",
    accent: "gold",
  },
];

const accentMap = {
  gold: { text: "text-gold", bg: "bg-gold/10", border: "border-gold/30", dot: "bg-gold" },
  mauve: { text: "text-mauve", bg: "bg-mauve/10", border: "border-mauve/30", dot: "bg-mauve" },
  sage: { text: "text-sage", bg: "bg-sage/10", border: "border-sage/30", dot: "bg-sage" },
} as const;

export function Journal() {
  const [featured, ...rest] = ARTICLES;

  return (
    <section
      id="journal"
      aria-label="Editorial insights"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Soft parchment glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 85% 15%, rgba(147,168,151,0.07), transparent 60%), radial-gradient(700px 500px at 10% 90%, rgba(197,160,89,0.06), transparent 60%)",
        }}
      />

      {/* Editorial section index */}
      <div className="absolute top-28 right-5 sm:right-8 hidden sm:flex">
        <SectionIndex index={15} label="Journal" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-gold"
            >
              Editorial Insights
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              The House Journal —
              <span className="text-gradient-mauve italic"> thinking out loud.</span>
            </motion.h2>
          </div>
          <motion.a
            href="#journal"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-gold transition-colors group whitespace-nowrap"
          >
            <BookMarked className="size-4 text-gold" />
            Read the full journal
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* Featured + grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Featured article */}
          <FeaturedCard article={featured} />

          {/* Side list */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {rest.map((a, i) => (
              <ArticleRow key={a.id} article={a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ article }: { article: Article }) {
  const a = accentMap[article.accent];
  return (
    <motion.a
      href="#journal"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="group relative lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:shadow-[0_30px_70px_-40px_rgba(27,27,27,0.4)] hover:-translate-y-1 hover:border-gold/30"
    >
      {/* Cover art zone — generated gradient + monogram */}
      <div className="relative aspect-[16/10] sm:aspect-[16/8] overflow-hidden bg-ink">
        {/* Layered gradients */}
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(900px 500px at 20% 10%, rgba(197,160,89,0.28), transparent 60%), radial-gradient(700px 500px at 85% 90%, rgba(168,154,205,0.24), transparent 60%), radial-gradient(500px 400px at 60% 50%, rgba(147,168,151,0.16), transparent 60%)",
          }}
        />
        {/* Subtle grain overlay */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          aria-hidden
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.7  0 0 0 0 0.6  0 0 0 0 0.4  0 0 0 0.3 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />

        {/* Floating monogram */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="font-display text-[7rem] sm:text-[9rem] font-medium text-parchment/15 leading-none select-none">
            CP
          </div>
        </div>

        {/* Category badge */}
        <div className="absolute top-5 left-5 flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.65rem] uppercase tracking-wider font-medium text-parchment backdrop-blur-md",
              a.border,
              "bg-parchment/5"
            )}
          >
            <span className={cn("size-1.5 rounded-full", a.dot)} />
            {article.category}
          </span>
          <span className="rounded-full bg-parchment/10 px-2.5 py-1 text-[0.65rem] uppercase tracking-wider font-medium text-gold backdrop-blur-md">
            Featured
          </span>
        </div>

        {/* Read time */}
        <div className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 text-[0.7rem] text-parchment/70 backdrop-blur-md bg-ink/40 px-2.5 py-1 rounded-full">
          <Clock className="size-3" />
          {article.readTime} read
        </div>
      </div>

      {/* Body */}
      <div className="p-7 sm:p-9">
        <h3 className="font-display text-2xl sm:text-3xl font-medium leading-tight text-foreground text-balance group-hover:text-gold transition-colors duration-300">
          {article.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty line-clamp-3">
          {article.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                "flex size-9 items-center justify-center rounded-full font-display text-sm font-semibold ring-2",
                a.bg,
                a.text,
                a.border
              )}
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
          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-gold transition-colors">
            Read essay
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

function ArticleRow({ article, index }: { article: Article; index: number }) {
  const a = accentMap[article.accent];
  return (
    <motion.a
      href="#journal"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group flex items-stretch gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-500 hover:shadow-[0_18px_40px_-30px_rgba(27,27,27,0.3)] hover:border-gold/30 hover:-translate-y-0.5"
    >
      {/* Number rail */}
      <div className="flex flex-col items-center gap-2 pt-1">
        <div
          className={cn(
            "flex size-9 items-center justify-center rounded-full font-display text-sm font-semibold",
            a.bg,
            a.text
          )}
        >
          {String(article.id).padStart(2, "0")}
        </div>
        <div className={cn("h-full w-px flex-1 min-h-[24px]", a.bg)} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span className={cn("eyebrow", a.text)}>{article.category}</span>
          <span className="size-1 rounded-full bg-border" />
          <span className="text-[0.7rem] text-muted-foreground inline-flex items-center gap-1">
            <Clock className="size-3" />
            {article.readTime}
          </span>
        </div>
        <h4 className="font-display text-lg font-medium leading-snug text-foreground group-hover:text-gold transition-colors duration-300 line-clamp-2">
          {article.title}
        </h4>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {article.excerpt}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {article.author} · {article.date}
          </span>
          <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-gold transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.a>
  );
}

export default Journal;
