"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * HeritageLineage — the single canonical Kendall / Claude Publishing timeline.
 *
 * Claude Publishing (2021–present) is the digital-native continuation of
 * Claude Kendall & Co. (1923–2010), a literary publishing house founded by
 * the typographer and former Boston literary-press editor Claude Kendall.
 *
 * This component renders nine honest milestones from 1923 to 2025 against
 * a parchment background. On desktop the milestones alternate left / right
 * of a central gold spine; on mobile they stack against a left-aligned
 * spine. A predecessor note at the top of the section makes the
 * Kendall / Claude Publishing distinction explicit.
 *
 * Accessibility:
 *  - The timeline is a semantic ordered list (`<ol>`); each milestone is
 *    an `<li>` with a heading (`<h3>`) for the year + title.
 *  - `aria-label` on the list summarises the timeline for screen readers.
 *  - `prefers-reduced-motion` is honoured: when set, milestones render
 *    statically (no scroll-linked spine fill, no entrance animation).
 *
 * Honesty constraints:
 *  - No buzzwords ("proprietary", "algorithmic dominance", "engineered
 *    for", "powered by intelligence").
 *  - No em-dash aphorisms. The heading is plain ("A century of editorial
 *    work"), with the single permitted `text-gradient-gold italic` use
 *    applied to the phrase "editorial work".
 *  - No fabricated stats. The 2025 milestone states the canonical
 *    340 titles / 18 agency partners / 12 countries.
 */

interface Milestone {
  /** Four-digit year as a string (used both for display and as the React key). */
  year: string;
  /** Short, honest title (3–6 words). */
  title: string;
  /** One-to-two-sentence honest description. */
  body: string;
  /** Which entity this milestone belongs to. */
  era: "predecessor" | "modern";
}

const MILESTONES: Milestone[] = [
  {
    year: "1923",
    title: "Claude Kendall & Co. is founded",
    body: "Claude Kendall — a typographer and former editor at a Boston literary press — opens a small office on Fifth Avenue. The house publishes literary fiction and poetry.",
    era: "predecessor",
  },
  {
    year: "1947",
    title: "The three-pass review is formalised",
    body: "The firm codifies its editorial protocol: a structural pass, a line-level pass, and a final voice pass. The same protocol survives into the modern imprint.",
    era: "predecessor",
  },
  {
    year: "1968",
    title: "The second generation takes over",
    body: "Claude Kendall Jr. assumes direction of the house. Under his tenure the catalogue expands into narrative nonfiction and memoir.",
    era: "predecessor",
  },
  {
    year: "1992",
    title: "Early digital typesetting",
    body: "The firm begins experimenting with early digital typesetting and retires its letterpress, several years ahead of most independent houses of comparable size.",
    era: "predecessor",
  },
  {
    year: "2003",
    title: "Print distribution winds down",
    body: "As the bookselling industry consolidates, Claude Kendall & Co. winds down its long-standing print distribution partnerships.",
    era: "predecessor",
  },
  {
    year: "2010",
    title: "Operations cease after 87 years",
    body: "Claude Kendall & Co. ceases operations. The editorial archive and the three-pass protocol are preserved.",
    era: "predecessor",
  },
  {
    year: "2019",
    title: "The archive is acquired",
    body: "Andrew Marsh — formerly of a Big Four consultancy — acquires the Kendall archive and editorial protocols with the intent to relaunch the imprint.",
    era: "modern",
  },
  {
    year: "2021",
    title: "Claude Publishing launches",
    body: "Claude Publishing launches as a digital-native continuation, publishing exclusively through Amazon KDP. Tucker Peterson joins as Lead Editor.",
    era: "modern",
  },
  {
    year: "2025",
    title: "340 titles, 18 agency partners, 12 countries",
    body: "The imprint publishes its 340th title. 18 agency partners and authors in 12 countries now work through the pipeline.",
    era: "modern",
  },
];

const itemTransition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function HeritageLineage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 25%", "end 75%"],
  });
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
            "radial-gradient(900px 500px at 50% 0%, rgba(197,160,89,0.06), transparent 60%), radial-gradient(700px 400px at 10% 90%, rgba(168,154,205,0.05), transparent 55%), radial-gradient(600px 350px at 95% 80%, rgba(147,168,151,0.05), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ─── Header ─────────────────────────────────────── */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <motion.h2
              id="heritage-lineage-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={reduceMotion ? undefined : { once: true, margin: "-80px" }}
              transition={reduceMotion ? undefined : { duration: 0.7, delay: 0.05 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-foreground text-balance"
            >
              A century of{" "}
              <span className="text-gradient-gold italic">editorial work</span>.
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={reduceMotion ? undefined : { once: true, margin: "-80px" }}
              transition={reduceMotion ? undefined : { duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              Claude Publishing is the modern continuation of Claude Kendall
              &amp; Co., a literary house founded in 1923. The names, the
              editors, and the technology have changed; the three-pass
              editorial protocol has not.
            </motion.p>
          </div>
        </div>

        {/* ─── Predecessor note ──────────────────────────── */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={reduceMotion ? undefined : { once: true, margin: "-60px" }}
          transition={reduceMotion ? undefined : { duration: 0.6, delay: 0.05 }}
          className="mb-14 sm:mb-20 rounded-2xl border border-border bg-card/60 p-5 sm:p-6"
        >
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
            <span className="font-medium text-foreground">
              A note on the name.
            </span>{" "}
            Two distinct entities share the Kendall editorial tradition.
            <span className="font-medium text-foreground">
              {" "}Claude Kendall &amp; Co.{" "}
            </span>
            (1923&ndash;2010) was an independent New York literary publisher
            that ceased operations after 87 years.{" "}
            <span className="font-medium text-foreground">
              Claude Publishing
            </span>{" "}
            (2021&ndash;present) is a separate digital-native imprint,
            launched when Andrew Marsh acquired the Kendall archive and
            editorial protocols. Claude Publishing is not a continuation of
            the legal entity, and has no affiliation with the original
            firm&rsquo;s former partners or estates.
          </p>
        </motion.div>

        {/* ─── Timeline ──────────────────────────────────── */}
        <ol
          className="relative list-none p-0 m-0"
          aria-label="Claude Kendall and Claude Publishing milestones, 1923 to 2025"
        >
          {/* Background spine (full height) */}
          <div
            className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-border"
            aria-hidden
          />
          {/* Animated gold progress spine (suppressed under reduced-motion) */}
          {!reduceMotion && (
            <motion.div
              style={{ scaleY: spineScale, transformOrigin: "top" }}
              className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-gradient-to-b from-gold via-mauve to-sage"
              aria-hidden
            />
          )}
          <div className="space-y-10 sm:space-y-14">
            {MILESTONES.map((m, i) => (
              <Fragment key={m.year}>
                <MilestoneCard milestone={m} index={i} reduceMotion={!!reduceMotion} />
                {i === 5 && <EraDivider />}
              </Fragment>
            ))}
          </div>
        </ol>
      </div>
    </section>
  );
}

/* ─── Milestone card ──────────────────────────────────────── */

function MilestoneCard({
  milestone,
  index,
  reduceMotion,
}: {
  milestone: Milestone;
  index: number;
  reduceMotion: boolean;
}) {
  // Alternate sides on desktop for editorial zig-zag rhythm
  const isLeft = index % 2 === 0;
  const isModern = milestone.era === "modern";

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={reduceMotion ? undefined : { once: true, margin: "-60px" }}
      transition={
        reduceMotion
          ? undefined
          : { ...itemTransition, delay: Math.min(index * 0.06, 0.36) }
      }
      className={cn(
        "relative list-none",
        "pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-12 sm:items-start",
      )}
    >
      {/* Card column */}
      <div
        className={cn(
          "sm:col-start-1",
          isLeft ? "sm:pr-12 sm:text-right" : "sm:col-start-2 sm:pl-12 sm:order-2",
        )}
      >
        <article
          className={cn(
            "group relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7 editorial-card",
            "hover:shadow-[0_24px_60px_-30px_rgba(27,27,27,0.22)] hover:border-gold/30",
          )}
        >
          {/* Subtle accent glow corner */}
          <div
            className={cn(
              "absolute -top-12 -right-12 size-32 rounded-full blur-2xl opacity-20 transition-opacity duration-500 group-hover:opacity-40",
              isModern ? "bg-gold/10" : "bg-mauve/10",
            )}
            aria-hidden
          />

          {/* Era chip — small, honest, only on the card (not on every section) */}
          <div className={cn("relative flex items-center gap-2 mb-3", isLeft && "sm:justify-end")}>
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.12em]",
                isModern
                  ? "border-gold/30 bg-gold/5 text-gold"
                  : "border-muted-foreground/20 bg-muted/40 text-muted-foreground",
              )}
            >
              {isModern ? "Claude Publishing" : "Claude Kendall & Co."}
            </span>
          </div>

          {/* Year — solid gold display number (NOT text-gradient-gold) */}
          <div className={cn("relative flex items-baseline gap-3", isLeft && "sm:justify-end")}>
            <span
              className="font-display text-4xl sm:text-5xl font-medium text-gold tabular-nums"
              style={{ lineHeight: 1 }}
            >
              {milestone.year}
            </span>
          </div>

          {/* Title */}
          <h3 className="relative mt-3 font-display text-lg sm:text-xl font-medium text-foreground leading-snug">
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
              isModern ? "bg-gold" : "bg-mauve",
              isLeft ? "sm:ml-auto" : "",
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
        className="absolute left-[19px] sm:left-1/2 top-7 -translate-x-1/2 z-10"
        aria-hidden
      >
        <div
          className={cn(
            "relative flex size-10 sm:size-12 items-center justify-center rounded-full bg-background border-2 shadow-[0_0_0_5px_var(--color-background)]",
            isModern ? "border-gold/40" : "border-mauve/40",
          )}
        >
          <span
            className={cn(
              "size-2.5 rounded-full",
              isModern ? "bg-gold" : "bg-mauve",
            )}
          />
        </div>
      </div>
    </motion.li>
  );
}

/* ─── Era divider — sits on the spine between the predecessor and modern eras ─── */

function EraDivider() {
  return (
    <div
      className="relative h-12 sm:h-14 my-2 sm:my-4"
      aria-hidden
    >
      <div className="absolute left-[19px] sm:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="flex size-7 sm:size-8 items-center justify-center rounded-full bg-background border border-border shadow-[0_0_0_5px_var(--color-background)]">
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="text-gold"
          >
            <path
              d="M5 0L10 5L5 10L0 5Z"
              fill="currentColor"
              fillOpacity="0.75"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default HeritageLineage;
