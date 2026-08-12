"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Quote, Briefcase, GraduationCap, BookOpen } from "lucide-react";
import { LEADERS } from "@/lib/books";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Accent map — static Tailwind classes for safe purge                */
/* ------------------------------------------------------------------ */
const accentMap = {
  gold: {
    text: "text-gold",
    ring: "ring-gold/30",
    soft: "bg-gold/10",
  },
  mauve: {
    text: "text-mauve",
    ring: "ring-mauve/30",
    soft: "bg-mauve/10",
  },
  sage: {
    text: "text-sage",
    ring: "ring-sage/30",
    soft: "bg-sage/10",
  },
} as const;

/**
 * The three editorial passes every manuscript receives.
 *
 * Replaces the previous "Editorial Rigour / Voice Integrity /
 * Institutional Trust" triad — those were buzzword pillars that
 * described nothing. These are the actual passes the editors run,
 * named honestly, in the order they happen.
 */
const EDITORIAL_PASSES = [
  {
    title: "Structural edit",
    body: "The first pass. We read the whole manuscript for shape: where the argument sags, where the chapter order fights the reader, where the second act should have been the first. Tucker signs this off.",
  },
  {
    title: "Line edit",
    body: "The second pass. Sentence by sentence, paragraph by paragraph — clarity, rhythm, redundancy, the cadence of a chapter ending. This is the pass that takes the longest, and the one we will not shortcut.",
  },
  {
    title: "Voice edit",
    body: "The third pass. We check that the editor's work has not flattened the author's own voice. AI-assisted analysis runs first to flag drift; a human editor reviews every flag.",
  },
] as const;

/* Map credential text to an appropriate icon */
function credentialIcon(text: string) {
  const lower = text.toLowerCase();
  if (
    lower.includes("mfa") ||
    lower.includes("iowa") ||
    lower.includes("workshop") ||
    lower.includes("degree")
  ) {
    return GraduationCap;
  }
  if (
    lower.includes("shipped") ||
    lower.includes("titles") ||
    lower.includes("editorial") ||
    lower.includes("imprint")
  ) {
    return BookOpen;
  }
  return Briefcase;
}

export function Leadership() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  // Parallax: avatars move slightly slower (translateY offsets).
  // Disabled (held at 0) when the user has requested reduced motion.
  const avatarY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [24, -24],
  );

  // Static fallback for reduced-motion users — no Framer Motion wrappers.
  if (reduceMotion && mounted) {
    return <LeadershipStatic />;
  }

  return (
    <section
      id="leadership"
      ref={sectionRef}
      aria-labelledby="leadership-heading"
      className="relative py-24 sm:py-32 parchment-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-gold"
            >
              The editors
            </motion.span>
            <motion.h2
              id="leadership-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              Who edits your book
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
              Two editors run the house. Tucker Peterson leads the
              editorial pass on every title; Andrew Marsh runs the
              operations behind it. Both names are on the editorial
              decision your manuscript comes back with.
            </motion.p>
          </div>
        </div>

        {/* The three editorial passes — honest, specific, in order */}
        <div
          className="mt-14 sm:mt-16 grid sm:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border"
          aria-label="The three editorial passes every manuscript receives"
        >
          {EDITORIAL_PASSES.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-background p-7 sm:p-8 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                <span className="eyebrow text-muted-foreground">
                  Pass {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-medium text-foreground">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Leadership cards */}
        <div className="mt-16 sm:mt-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="eyebrow text-muted-foreground">The House</span>
            <span className="h-px flex-1 bg-border" aria-hidden />
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {LEADERS.map((leader, i) => {
              const a = accentMap[leader.accent];
              return (
                <motion.article
                  key={leader.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-9 transition-all duration-500 hover:shadow-[0_30px_60px_-30px_rgba(27,27,27,0.25)] hover:-translate-y-1"
                >
                  {/* Accent corner glow */}
                  <div
                    className={cn(
                      "absolute -top-16 -right-16 size-40 rounded-full blur-2xl opacity-40 transition-opacity duration-500 group-hover:opacity-70",
                      a.soft,
                    )}
                    aria-hidden
                  />

                  <div className="relative flex items-start gap-5">
                    {/* Monogram avatar with parallax */}
                    <motion.div
                      style={{ y: avatarY }}
                      className={cn(
                        "flex size-16 sm:size-20 shrink-0 items-center justify-center rounded-full font-display text-2xl sm:text-3xl font-semibold ring-2",
                        a.soft,
                        a.text,
                        a.ring,
                      )}
                    >
                      {leader.initials}
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground">
                          {leader.name}
                        </h3>
                        <span className={cn("eyebrow", a.text)}>
                          {leader.role}
                        </span>
                      </div>
                      <p className="mt-1 text-xs italic text-muted-foreground">
                        {leader.tenure}
                      </p>
                    </div>

                    <Quote
                      className={cn("size-6 shrink-0 opacity-30", a.text)}
                      aria-hidden
                    />
                  </div>

                  <p className="relative mt-6 text-[15px] leading-relaxed text-foreground/80 text-pretty">
                    {leader.bio}
                  </p>

                  <ul className="relative mt-6 space-y-2.5 border-t border-border pt-5">
                    {leader.credentials.map((c) => {
                      const CIcon = credentialIcon(c);
                      return (
                        <li
                          key={c}
                          className="flex items-center gap-2.5 text-sm text-muted-foreground"
                        >
                          <span
                            className={cn(
                              "flex size-5 shrink-0 items-center justify-center rounded-md",
                              a.soft,
                            )}
                          >
                            <CIcon className={cn("size-3", a.text)} />
                          </span>
                          {c}
                        </li>
                      );
                    })}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Static fallback — for prefers-reduced-motion                       */
/* ------------------------------------------------------------------ */
function LeadershipStatic() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading-static"
      className="relative py-24 sm:py-32 parchment-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow text-gold">The editors</span>
            <h2
              id="leadership-heading-static"
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              Who edits your book
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              Two editors run the house. Tucker Peterson leads the
              editorial pass on every title; Andrew Marsh runs the
              operations behind it. Both names are on the editorial
              decision your manuscript comes back with.
            </p>
          </div>
        </div>

        <div
          className="mt-14 sm:mt-16 grid sm:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border"
          aria-label="The three editorial passes every manuscript receives"
        >
          {EDITORIAL_PASSES.map((p, i) => (
            <div
              key={p.title}
              className="bg-background p-7 sm:p-8 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                <span className="eyebrow text-muted-foreground">
                  Pass {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-medium text-foreground">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="eyebrow text-muted-foreground">The House</span>
            <span className="h-px flex-1 bg-border" aria-hidden />
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {LEADERS.map((leader) => {
              const a = accentMap[leader.accent];
              return (
                <article
                  key={leader.name}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-9"
                >
                  <div
                    className={cn(
                      "absolute -top-16 -right-16 size-40 rounded-full blur-2xl opacity-40",
                      a.soft,
                    )}
                    aria-hidden
                  />

                  <div className="relative flex items-start gap-5">
                    <div
                      className={cn(
                        "flex size-16 sm:size-20 shrink-0 items-center justify-center rounded-full font-display text-2xl sm:text-3xl font-semibold ring-2",
                        a.soft,
                        a.text,
                        a.ring,
                      )}
                    >
                      {leader.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground">
                          {leader.name}
                        </h3>
                        <span className={cn("eyebrow", a.text)}>
                          {leader.role}
                        </span>
                      </div>
                      <p className="mt-1 text-xs italic text-muted-foreground">
                        {leader.tenure}
                      </p>
                    </div>

                    <Quote
                      className={cn("size-6 shrink-0 opacity-30", a.text)}
                      aria-hidden
                    />
                  </div>

                  <p className="relative mt-6 text-[15px] leading-relaxed text-foreground/80 text-pretty">
                    {leader.bio}
                  </p>

                  <ul className="relative mt-6 space-y-2.5 border-t border-border pt-5">
                    {leader.credentials.map((c) => {
                      const CIcon = credentialIcon(c);
                      return (
                        <li
                          key={c}
                          className="flex items-center gap-2.5 text-sm text-muted-foreground"
                        >
                          <span
                            className={cn(
                              "flex size-5 shrink-0 items-center justify-center rounded-md",
                              a.soft,
                            )}
                          >
                            <CIcon className={cn("size-3", a.text)} />
                          </span>
                          {c}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Leadership;
