"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Feather } from "lucide-react";
import { LEADERS } from "@/lib/books";
import { cn } from "@/lib/utils";

/** Inline pull-quote — sits inside the letter body so it never
 *  overlaps content on narrow desktop viewports. */
const PULL_QUOTE =
  "Our editors do the work an editor has always done. What changed is that they no longer spend their evenings on the parts a model can do.";

/**
 * Editor's Letter — a short, honest note from Tucker Peterson, Lead
 * Editor. Two or three paragraphs that explain what the house
 * actually does (edit books for KDP, use AI for the tedious parts,
 * keep the editorial judgement human), a pull-quote, and a
 * signature.
 *
 * Layout: portrait card on the left (sticky on desktop, stacks on
 * mobile), letter content on the right. The pull-quote is inline —
 * not an absolutely-positioned sidebar — so it never overlaps the
 * body text on any viewport.
 */
const LETTER_PARAGRAPHS: string[] = [
  "Claude Publishing is a small editorial imprint. We edit books — mostly for the Kindle era — and we publish them through Amazon KDP. We are not a legacy trade publisher, and we are not an AI content mill. We sit between the two: the editorial protocol is the one Claude Kendall & Co. designed in 1947, three passes with no shortcuts, and the tooling around it is modern.",
  "What that means in practice: your manuscript moves through a structural edit, a line edit, and a voice edit, each signed off by a human editor. AI-assisted analysis runs alongside — comp titles, metadata, formatting, the parts that used to eat an editor's evenings — and a human reviews every output before it touches your manuscript. The judgement is still human. The schedule is just faster.",
  "If that is the kind of house you have been looking for, we would be honoured to read your work.",
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
};

export function EditorsLetter() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Tucker Peterson — Lead Editor (LEADERS[1]).
  const tucker = LEADERS[1];

  // Static fallback for reduced-motion users.
  if (reduceMotion && mounted) {
    return <EditorsLetterStatic />;
  }

  return (
    <section
      id="editors-letter"
      aria-labelledby="editors-letter-heading"
      className="relative py-24 sm:py-32 parchment-grain section-reveal-top overflow-hidden"
    >
      {/* Warm ambient glow — mauve top-right, gold bottom-left */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(820px 520px at 88% 12%, rgba(168,154,205,0.08), transparent 60%), radial-gradient(720px 520px at 10% 88%, rgba(197,160,89,0.07), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14 sm:mb-16">
          <motion.span
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold inline-flex items-center gap-2.5"
          >
            <Feather className="size-3.5" aria-hidden />
            From the editor
          </motion.span>
          <motion.span
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="font-display italic text-sm sm:text-base text-muted-foreground tracking-wide"
          >
            From the editor&apos;s desk, 2025
          </motion.span>
        </div>

        {/* Two-column grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left — portrait card */}
          <motion.aside
            {...fadeUp}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="editorial-card relative overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-8 hover:border-mauve/40 hover:shadow-[0_30px_70px_-40px_rgba(27,27,27,0.35)]">
              {/* Mauve corner glow */}
              <div
                className="absolute -top-16 -right-16 size-40 rounded-full bg-mauve/15 blur-2xl pointer-events-none"
                aria-hidden
              />

              {/* Monogram avatar — matches LEADERS style */}
              <div className="relative flex flex-col items-center text-center pt-2">
                <div
                  className={cn(
                    "relative flex size-24 sm:size-28 items-center justify-center rounded-full font-display text-4xl sm:text-5xl font-semibold ring-2",
                    "bg-mauve/10 text-mauve ring-mauve/40",
                  )}
                >
                  {tucker.initials}
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium text-foreground">
                  {tucker.name}
                </h3>
                <p className="mt-1 text-sm text-mauve font-medium">
                  Lead Editor · Editorial Voice of the House
                </p>
              </div>

              {/* Hairline */}
              <div className="my-6 h-px hairline-gold opacity-30" />

              {/* Credentials */}
              <ul className="space-y-2.5">
                {tucker.credentials.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2.5 text-sm text-foreground/80"
                  >
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden
                    />
                    <span className="leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>

          {/* Right — the letter */}
          <div className="lg:col-span-8">
            <motion.h2
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.05 }}
              id="editors-letter-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-medium leading-[1.15] tracking-tight text-foreground text-balance"
            >
              From the editor
            </motion.h2>

            {/* Letter body — drop cap on the first paragraph, pull-quote
                inline between paragraphs (never absolutely positioned). */}
            <div className="mt-8 sm:mt-10 space-y-5 text-[15px] sm:text-base leading-[1.85] text-foreground/85 text-pretty">
              {LETTER_PARAGRAPHS.slice(0, 2).map((p, i) => (
                <motion.p
                  key={i}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                  className={i === 0 ? "drop-cap" : undefined}
                >
                  {p}
                </motion.p>
              ))}

              {/* Inline pull-quote — bordered card, never overlaps body */}
              <motion.blockquote
                {...fadeUp}
                transition={{ duration: 0.7, delay: 0.28 }}
                className="my-8 sm:my-10 relative rounded-xl border border-gold/30 bg-gold/[0.05] p-5 sm:p-6"
              >
                <span
                  aria-hidden
                  className="absolute -top-3 left-5 font-display text-3xl leading-none text-gold/80 bg-card px-2"
                >
                  &ldquo;
                </span>
                <p className="font-display italic text-lg sm:text-xl leading-snug text-foreground text-pretty">
                  {PULL_QUOTE}
                </p>
              </motion.blockquote>

              {/* Closing paragraph */}
              <motion.p
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.36 }}
              >
                {LETTER_PARAGRAPHS[2]}
              </motion.p>
            </div>

            {/* Signature block */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 sm:mt-12"
            >
              <div className="h-px hairline-gold mb-8" aria-hidden />
              <div>
                <p className="font-display italic text-3xl sm:text-4xl tracking-tight text-foreground">
                  Tucker Peterson
                </p>
                <p className="mt-1.5 text-sm text-foreground/70 font-medium">
                  Lead Editor · Claude Publishing
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Static fallback — for prefers-reduced-motion                       */
/* ------------------------------------------------------------------ */
function EditorsLetterStatic() {
  const tucker = LEADERS[1];

  return (
    <section
      id="editors-letter"
      aria-labelledby="editors-letter-heading-static"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center gap-3 mb-14 sm:mb-16">
          <span className="eyebrow text-gold inline-flex items-center gap-2.5">
            <Feather className="size-3.5" aria-hidden />
            From the editor
          </span>
          <span className="font-display italic text-sm sm:text-base text-muted-foreground tracking-wide">
            From the editor&apos;s desk, 2025
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="editorial-card relative overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-8">
              <div
                className="absolute -top-16 -right-16 size-40 rounded-full bg-mauve/15 blur-2xl pointer-events-none"
                aria-hidden
              />
              <div className="relative flex flex-col items-center text-center pt-2">
                <div
                  className={cn(
                    "relative flex size-24 sm:size-28 items-center justify-center rounded-full font-display text-4xl sm:text-5xl font-semibold ring-2",
                    "bg-mauve/10 text-mauve ring-mauve/40",
                  )}
                >
                  {tucker.initials}
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-foreground">
                  {tucker.name}
                </h3>
                <p className="mt-1 text-sm text-mauve font-medium">
                  Lead Editor · Editorial Voice of the House
                </p>
              </div>
              <div className="my-6 h-px hairline-gold opacity-30" />
              <ul className="space-y-2.5">
                {tucker.credentials.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2.5 text-sm text-foreground/80"
                  >
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden
                    />
                    <span className="leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <h2
              id="editors-letter-heading-static"
              className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-medium leading-[1.15] tracking-tight text-foreground text-balance"
            >
              From the editor
            </h2>

            <div className="mt-8 sm:mt-10 space-y-5 text-[15px] sm:text-base leading-[1.85] text-foreground/85 text-pretty">
              <p className="drop-cap">{LETTER_PARAGRAPHS[0]}</p>
              <p>{LETTER_PARAGRAPHS[1]}</p>

              <blockquote className="my-8 sm:my-10 relative rounded-xl border border-gold/30 bg-gold/[0.05] p-5 sm:p-6">
                <span
                  aria-hidden
                  className="absolute -top-3 left-5 font-display text-3xl leading-none text-gold/80 bg-card px-2"
                >
                  &ldquo;
                </span>
                <p className="font-display italic text-lg sm:text-xl leading-snug text-foreground text-pretty">
                  {PULL_QUOTE}
                </p>
              </blockquote>

              <p>{LETTER_PARAGRAPHS[2]}</p>
            </div>

            <div className="mt-10 sm:mt-12">
              <div className="h-px hairline-gold mb-8" aria-hidden />
              <div>
                <p className="font-display italic text-3xl sm:text-4xl tracking-tight text-foreground">
                  Tucker Peterson
                </p>
                <p className="mt-1.5 text-sm text-foreground/70 font-medium">
                  Lead Editor · Claude Publishing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditorsLetter;
