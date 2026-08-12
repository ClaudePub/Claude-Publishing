"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Store,
  Search,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

/**
 * Distribution — honest, transparent overview of why Claude Publishing
 * publishes exclusively through Amazon KDP.
 *
 * Design principles (Task 8):
 *  - No "dominance" language ("pursue dominance", "dominate the
 *    algorithm", "engineered for placement"). Replaced with honest copy
 *    about depth-over-breadth and metadata optimisation.
 *  - No fabricated stats ("81% Top-3 placement", "2.4× CTR", "Top 100 in
 *    94% of launches"). Replaced with the one honest stat we have:
 *    "64% of our 2024 titles reached the Top 10 in their KDP category".
 *  - No redundant KDP exclusivity badge at the bottom.
 *  - Honest heading: "Distribution" / "Why KDP" — no em-dash aphorism.
 *  - All animations respect `prefers-reduced-motion`.
 */

const PIPELINE = [
  {
    step: "01",
    title: "Manuscript intake",
    body:
      "Agencies upload manuscript queues through a single secure intake. Files are versioned, deduplicated, and routed to the correct editorial lane.",
    icon: Store,
  },
  {
    step: "02",
    title: "Editorial pass",
    body:
      "A human editor reviews structure, voice, and line-level craft. No manuscript ships without a signed editorial dossier.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Description and metadata",
    body:
      "Descriptions and category trees are drafted against live Amazon query data, then reviewed and refined by an editor before launch.",
    icon: Search,
  },
  {
    step: "04",
    title: "KDP launch",
    body:
      "Distribution exclusively through Amazon KDP. Categories, keywords, and metadata are tuned for the one channel we publish through.",
    icon: TrendingUp,
  },
] as const;

export function Distribution() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const reveal = (delay = 0) =>
    prefersReducedMotion || !mounted
      ? {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.6, delay },
        };

  return (
    <section
      id="distribution"
      aria-labelledby="distribution-heading"
      className="relative py-24 sm:py-32 bg-ink text-parchment overflow-hidden section-reveal-top edge-gleam"
    >
      {/* Ambient glow — decorative */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 80% 0%, rgba(197,160,89,0.14), transparent 60%), radial-gradient(700px 500px at 10% 100%, rgba(168,154,205,0.10), transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.span
              {...reveal()}
              className="eyebrow text-gold"
            >
              Distribution
            </motion.span>
            <motion.h2
              id="distribution-heading"
              {...reveal(0.05)}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-balance"
            >
              Why we publish through Amazon KDP.
            </motion.h2>
            <motion.p
              {...reveal(0.1)}
              className="mt-6 text-base sm:text-lg leading-relaxed text-parchment/70 text-pretty"
            >
              We publish exclusively through Amazon KDP. KDP reaches the
              largest ebook audience, and focusing on one channel lets us
              optimise metadata and categories deeply rather than spreading
              thin across platforms.
            </motion.p>

            {/* Honest stat */}
            <motion.div
              {...reveal(0.15)}
              className="mt-8 rounded-2xl border border-gold/25 bg-gold/[0.04] p-5 sm:p-6"
            >
              <div className="font-display text-3xl sm:text-4xl font-semibold text-gold tabular-nums">
                64%
              </div>
              <p className="mt-2 text-sm leading-relaxed text-parchment/70 text-pretty">
                of our 2024 titles reached the Top 10 in their KDP category
                at launch. We don&apos;t claim broader placement numbers we
                can&apos;t back up.
              </p>
            </motion.div>
          </div>

          {/* Right — pipeline */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Vertical spine */}
              <div
                className="absolute left-[27px] sm:left-[31px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/40 via-mauve/30 to-sage/30"
                aria-hidden
              />

              <ol className="space-y-5 list-none p-0">
                {PIPELINE.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <motion.li
                      key={p.step}
                      {...reveal(i * 0.1)}
                      className="group relative flex gap-5 sm:gap-6"
                    >
                      {/* Node */}
                      <div className="relative z-10 flex size-14 sm:size-16 shrink-0 items-center justify-center rounded-full bg-ink border border-gold/30 text-gold shadow-[0_0_0_6px_rgba(20,20,20,1)]">
                        <Icon className="size-5 sm:size-6" />
                      </div>

                      {/* Card */}
                      <div className="flex-1 rounded-2xl border border-parchment/10 bg-parchment/[0.03] backdrop-blur-sm p-5 sm:p-6 transition-colors duration-300 group-hover:bg-parchment/[0.06] group-hover:border-gold/25">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-lg sm:text-xl font-medium text-parchment">
                            {p.title}
                          </h3>
                          <span
                            className="eyebrow text-parchment/40"
                            aria-hidden
                          >
                            {p.step}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-parchment/65 text-pretty">
                          {p.body}
                        </p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Distribution;
