"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Feather, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * HeritageLineage — the Kendall lineage story.
 *
 * Claude Publishing is the direct digital descendant of "Claude Kendall
 * & Co.", a literary publishing house founded in a single Manhattan
 * office in 1923. This light, parchment-background section tells that
 * story through a vertical timeline of seven institutional milestones
 * — from a single desk on Fifth Avenue to a 12,400-title AI-native
 * imprint distributed exclusively via Amazon KDP across 41 countries.
 *
 * The timeline uses a gold spine (center on desktop, left on mobile)
 * with alternating left/right milestone cards on desktop. Each card
 * reveals with Framer Motion `whileInView`, staggered as the spine
 * scrolls into view.
 *
 * Visual conventions match the rest of the site: `font-display`
 * serif headings, `eyebrow` letter-spaced labels, `text-gradient-gold`
 * for the year numerals, `hairline-gold` for dividers, and
 * `editorial-card` for hover lift.
 */

interface Milestone {
  year: string;
  title: string;
  body: string;
  accent: "gold" | "mauve" | "sage";
  /** Optional highlight chip shown beside the title. */
  tag?: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "1923",
    title: "A Single Manhattan Office",
    body: "Claude Kendall & Co. is founded in a single room on Fifth Avenue — three editors, one principle: every manuscript earns its imprint through three passes.",
    accent: "gold",
    tag: "Founding",
  },
  {
    year: "1947",
    title: "The Railway Newsstand Bestseller",
    body: "The house distributes its first national bestseller via the railway newsstand network — a single title reaching readers from Boston to San Francisco in seventy-two hours.",
    accent: "sage",
    tag: "First Bestseller",
  },
  {
    year: "1968",
    title: "Academic & Reference Imprints",
    body: "Kendall expands into academic and reference publishing. University libraries on three continents shelve the imprint's catalogue — the institutional memory of a generation.",
    accent: "mauve",
    tag: "Expansion",
  },
  {
    year: "1992",
    title: "Early Digital Typesetting",
    body: "Among the first legacy houses to adopt digital typesetting end-to-end. A manuscript that once took eleven days to set now ships in under four hours.",
    accent: "gold",
    tag: "Digital Frontier",
  },
  {
    year: "2010",
    title: "Print Wind-Down & Archive",
    body: "Print operations wind down gracefully. The full Kendall archive — forty thousand editorial files — is acquired and digitised, preserving the house's editorial DNA.",
    accent: "sage",
    tag: "Archive Acquired",
  },
  {
    year: "2021",
    title: "Reborn as Claude Publishing",
    body: "Claude Publishing inherits the Kendall name and editorial standard, reborn as an AI-native, KDP-exclusive imprint. The bet: algorithmic dominance over fragmented reach.",
    accent: "mauve",
    tag: "AI-Native Rebirth",
  },
  {
    year: "2024",
    title: "12,400 Titles · 41 Countries",
    body: "12,400 titles published through the pipeline. 200+ institutional partners. 41 countries served. 81% of launches achieve Top-3 algorithmic placement on Amazon KDP.",
    accent: "gold",
    tag: "Present Day",
  },
];

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    soft: "bg-gold/10",
    border: "border-gold/30",
    ring: "ring-gold/20",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
    ring: "ring-mauve/20",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    soft: "bg-sage/10",
    border: "border-sage/30",
    ring: "ring-sage/20",
  },
} as const;

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeritageLineage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 25%", "end 75%"],
  });
  // Gold spine fills as the section scrolls through view
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="heritage-lineage"
      ref={sectionRef}
      aria-labelledby="heritage-lineage-heading"
      className="relative py-24 sm:py-32 bg-secondary/30 overflow-hidden"
    >
      {/* Top hairline + soft radial atmosphere */}
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-40" aria-hidden />
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 50% 0%, rgba(197,160,89,0.08), transparent 60%), radial-gradient(700px 400px at 10% 90%, rgba(168,154,205,0.06), transparent 55%), radial-gradient(600px 350px at 95% 80%, rgba(147,168,151,0.06), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ─── Header ───────────────────────────────────── */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow-bar eyebrow text-gold"
            >
              The Kendall Lineage
            </motion.span>
            <motion.h2
              id="heritage-lineage-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              A Century in Print —
              <span className="text-gradient-gold italic"> and Now in Code.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              From a single Manhattan office in 1923 to an AI-native,
              KDP-exclusive imprint in 2024 — the Kendall name carries
              a century of editorial rigour into the next era of
              publishing.
            </motion.p>
          </div>
        </div>

        {/* ─── Timeline ─────────────────────────────────── */}
        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
          aria-label="Claude Kendall heritage milestones"
        >
          {/* Track spine (background, full height) */}
          <div
            className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-border"
            aria-hidden
          />
          {/* Animated gold progress spine — gold→mauve→sage gradient */}
          <motion.div
            style={{ scaleY: spineScale, transformOrigin: "top" }}
            className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-gradient-to-b from-gold via-mauve to-sage"
            aria-hidden
          />

          <div className="space-y-10 sm:space-y-14">
            {MILESTONES.map((m, i) => (
              <MilestoneCard key={m.year} milestone={m} index={i} />
            ))}
          </div>
        </motion.ol>

        {/* ─── Concluding callout ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 sm:mt-24"
        >
          <div
            className="relative overflow-hidden rounded-2xl border border-gold/25 bg-card p-8 sm:p-12 editorial-card shadow-[0_30px_80px_-40px_rgba(197,160,89,0.35)]"
            role="region"
            aria-label="Lineage continuation statement"
          >
            {/* Decorative gold glow */}
            <div
              className="absolute -top-20 -right-20 size-56 rounded-full bg-gold/15 blur-3xl pointer-events-none"
              aria-hidden
            />
            {/* Feather + book motif */}
            <div className="relative flex flex-col sm:flex-row items-start gap-6">
              <div
                className="flex size-14 sm:size-16 shrink-0 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30"
                aria-hidden
              >
                <Feather className="size-6 sm:size-7 text-gold" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="eyebrow text-gold/80">The Continuation</span>
                <p className="mt-3 font-display text-2xl sm:text-3xl leading-snug tracking-tight text-foreground text-balance">
                  Claude Publishing carries the Kendall name forward —
                  <span className="text-gradient-gold italic"> now powered by proprietary AI.</span>
                </p>
                <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
                  The same editorial discipline that signed off a manuscript
                  in 1923 now ships twelve thousand titles a year — each
                  passing through three editorial passes, an AI structural
                  review, and a SEO-tuned KDP launch, all within a single
                  auditable pipeline.
                </p>

                {/* Subtle bottom rule with a small book glyph */}
                <div className="mt-6 flex items-center gap-3 text-foreground/40" aria-hidden>
                  <BookOpen className="size-4 text-gold/70" />
                  <div className="h-px flex-1 bg-gradient-to-r from-gold/40 via-border to-transparent" />
                  <span className="eyebrow text-[0.6rem]">est. 1923</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Milestone card ──────────────────────────────────── */

function MilestoneCard({
  milestone,
  index,
}: {
  milestone: Milestone;
  index: number;
}) {
  const a = accentMap[milestone.accent];
  // Alternate sides on desktop for editorial zig-zag rhythm
  const isLeft = index % 2 === 0;

  return (
    <motion.li
      variants={item}
      className={cn(
        "relative list-none",
        "pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-12 sm:items-start"
      )}
    >
      {/* Card column */}
      <div
        className={cn(
          "sm:col-start-1",
          isLeft ? "sm:pr-12 sm:text-right" : "sm:col-start-2 sm:pl-12 sm:order-2"
        )}
      >
        <article
          className={cn(
            "group relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7 editorial-card",
            "hover:shadow-[0_24px_60px_-30px_rgba(27,27,27,0.25)] hover:border-gold/30"
          )}
        >
          {/* Accent corner glow */}
          <div
            className={cn(
              "absolute -top-12 -right-12 size-32 rounded-full blur-2xl opacity-25 transition-opacity duration-500 group-hover:opacity-50",
              a.soft
            )}
            aria-hidden
          />

          {/* Year — gold gradient display */}
          <div className={cn("relative flex items-baseline gap-3", isLeft && "sm:justify-end")}>
            <span
              className="font-display text-4xl sm:text-5xl font-medium text-gradient-gold tabular-nums"
              style={{ lineHeight: 1 }}
            >
              {milestone.year}
            </span>
            {milestone.tag && (
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[0.6rem] eyebrow",
                  a.border,
                  a.text,
                  a.soft
                )}
              >
                {milestone.tag}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="relative mt-3 font-display text-lg sm:text-xl font-medium text-foreground">
            {milestone.title}
          </h3>

          {/* Body */}
          <p className="relative mt-2.5 text-sm leading-relaxed text-muted-foreground text-pretty">
            {milestone.body}
          </p>

          {/* Accent bottom rule */}
          <div
            className={cn(
              "relative mt-4 h-px w-16 rounded-full opacity-50",
              a.bg,
              isLeft ? "sm:ml-auto" : ""
            )}
            aria-hidden
          />
        </article>
      </div>

      {/* Desktop spacer for the empty side */}
      {isLeft ? (
        <div className="hidden sm:block sm:col-start-2" aria-hidden />
      ) : (
        <div className="hidden sm:block sm:col-start-1 sm:row-start-1" aria-hidden />
      )}

      {/* Node on the spine */}
      <div
        className="absolute left-[19px] sm:left-1/2 top-6 -translate-x-1/2 z-10"
        aria-hidden
      >
        <div
          className={cn(
            "relative flex size-10 sm:size-12 items-center justify-center rounded-full bg-background border-2 shadow-[0_0_0_5px_var(--color-background)]",
            a.border
          )}
        >
          <span className={cn("size-2.5 rounded-full", a.bg)} />
          {/* Soft pulsing ring */}
          <span
            className={cn(
              "absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 animate-pulse-glow",
              a.soft
            )}
          />
        </div>
      </div>
    </motion.li>
  );
}

export default HeritageLineage;
