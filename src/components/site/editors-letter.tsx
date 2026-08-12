"use client";

import { motion, type Transition } from "framer-motion";
import { Feather, Quote, PenLine, Award } from "lucide-react";
import { LEADERS } from "@/lib/books";
import { cn } from "@/lib/utils";

/**
 * Editor's Letter — a personalized editorial letter from Tucker Peterson,
 * Lead Writer. Conveys the human, literary, heritage side of the brand.
 * Placed on the landing page between the Book Showcase and the Journal.
 */

const LETTER_PARAGRAPHS: string[] = [
  "To the author reading this page: every manuscript that arrives at our door carries something rare — a voice not yet heard, a story not yet told, a thesis not yet argued. Our first obligation is to honour that. We do not begin with the market. We begin with the manuscript itself, read closely and argued generously, before a single line is committed to print.",
  "A century ago, the editor's job was to read closely, to argue generously, and to defend the author's voice against the gravity of the marketplace. That job has not changed. What has changed is the speed at which we can do it, and the depth of evidence we bring to each decision. Our proprietary intelligence — built on OpenRouter, DeepSeek and Claude — does not replace the editor's judgement. It sharpens it.",
  "We will tell you, in writing, where your manuscript is strong and where it is not. We will show you the comparable titles, the market positioning, the algorithmic placement of every book in your category. And then we will hand you a single, signed editorial decision — the kind of decision an imprint once delivered across a mahogany desk.",
  "We will never flatten your voice to fit a template, and we will never publish a book we would not ourselves read. Every volume that leaves this house carries a single standard — and that standard is the one our authors are remembered for.",
  "If that is the kind of publishing house you have been looking for, we would be honoured to read your work.",
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
};

export function EditorsLetter() {
  // Tucker Peterson — Lead Writer (LEADERS[1]).
  const tucker = LEADERS[1];

  return (
    <section
      id="editors-letter"
      aria-label="Editor's letter"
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
            From the Editor&apos;s Desk
          </motion.span>
          <motion.span
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="font-display italic text-sm sm:text-base text-muted-foreground tracking-wide"
          >
            Vol. III · Issue IX · Autumn 2025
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
                    "bg-mauve/10 text-mauve ring-mauve/40"
                  )}
                >
                  {tucker.initials}
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium text-foreground">
                  {tucker.name}
                </h3>
                <p className="mt-1 text-sm text-mauve font-medium">
                  Lead Writer · Editorial Voice of the House
                </p>
                <p className="mt-1 text-xs italic text-muted-foreground">
                  Two decades in literary non-fiction
                </p>
              </div>

              {/* Hairline */}
              <div className="my-6 h-px hairline-gold opacity-30" />

              {/* Credentials */}
              <div>
                <span className="eyebrow text-muted-foreground inline-flex items-center gap-2">
                  <Award className="size-3.5 text-gold" aria-hidden />
                  Credentials
                </span>
                <ul className="mt-3 space-y-2.5">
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

              {/* Footer quote — mauve/sage accent */}
              <div className="relative mt-7 rounded-xl border border-mauve/25 bg-mauve/[0.06] p-4">
                <Quote
                  className="size-4 text-mauve/70 mb-2"
                  aria-hidden
                />
                <p className="font-display italic text-sm leading-snug text-foreground/85 text-pretty">
                  Every manuscript that leaves this house carries a single
                  standard.
                </p>
              </div>
            </div>
          </motion.aside>

          {/* Right — the letter */}
          <div className="lg:col-span-8">
            <motion.h2
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-tight text-foreground text-balance"
            >
              A letter to the author considering{" "}
              <span className="text-gradient-gold italic">our imprint.</span>
            </motion.h2>

            {/* Letter body */}
            <div className="mt-8 sm:mt-10 space-y-5 text-[15px] sm:text-base leading-[1.85] text-foreground/85 text-pretty">
              {LETTER_PARAGRAPHS.map((p, i) => {
                const t: Transition = { duration: 0.6, delay: 0.1 + i * 0.08 };
                return (
                  <motion.p key={i} {...fadeUp} transition={t}>
                    {i === 0 ? (
                      <>
                        <span
                          aria-hidden
                          className="float-left font-display text-6xl leading-[0.8] mr-2 mt-1 text-gold italic"
                        >
                          {p.charAt(0)}
                        </span>
                        {p.slice(1)}
                      </>
                    ) : (
                      p
                    )}
                  </motion.p>
                );
              })}
            </div>

            {/* Signature */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 sm:mt-12 flex items-end justify-between gap-6 border-t border-border pt-8"
            >
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground italic mb-3">
                  Yours in the craft,
                </p>
                <p className="font-display italic text-3xl sm:text-4xl tracking-tight text-foreground">
                  Tucker Peterson
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  Lead Writer, Claude Publishing
                </p>
              </div>

              {/* Wax seal — circular gold border + CP monogram */}
              <div className="shrink-0 flex flex-col items-center gap-2">
                <div className="relative flex size-16 sm:size-20 items-center justify-center rounded-full border-2 border-gold/70 bg-gold/[0.06] shadow-[inset_0_0_12px_rgba(197,160,89,0.18)]">
                  <span className="font-display text-lg sm:text-xl font-semibold text-gold">
                    CP
                  </span>
                  {/* Inner hairline ring */}
                  <span
                    className="absolute inset-1.5 rounded-full border border-gold/30"
                    aria-hidden
                  />
                </div>
                <span className="eyebrow text-[0.55rem] text-muted-foreground inline-flex items-center gap-1">
                  <PenLine className="size-2.5" aria-hidden />
                  Imprint Seal
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditorsLetter;
