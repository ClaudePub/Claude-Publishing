"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useCountUp } from "@/hooks/use-count-up";
import { STATS, type Stat } from "@/lib/books";

/**
 * Stats — honest authority band: four modest, real numbers on a deep ink
 * background, with a subtle count-up animation when each tile scrolls into
 * view.
 *
 * Design principles (Task 8):
 *  - Honest numbers (already canonical in src/lib/books.ts via Task 4a):
 *    340 titles, 18 agency partners, 12 countries, 64% KDP Top-10.
 *  - The 94.2% "Algorithmic Top-3" / "voice-consistency accuracy" label
 *    confusion is gone — the canonical stat is 64% KDP Top-10 Placement,
 *    consistent across the site.
 *  - Count-up respects `prefers-reduced-motion`: when set, tiles render
 *    their final value with no animation.
 *  - Count-up pauses when off-screen (the `useCountUp` hook uses
 *    IntersectionObserver with `once: true` — it does not run until the
 *    tile is at least 40% visible, then disconnects so it doesn't keep
 *    firing).
 *  - Honest heading: "By the numbers" is kept (it's honest, not a buzzword).
 *  - `mounted` guard prevents SSR/CSR hydration mismatch on the
 *    reduced-motion branch.
 */
export function Stats() {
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
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.6, delay },
        };

  return (
    <section
      aria-labelledby="stats-heading"
      className="relative py-16 sm:py-20 bg-ink text-parchment overflow-hidden section-reveal-top edge-gleam"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(700px 300px at 50% 100%, rgba(197,160,89,0.14), transparent 60%), radial-gradient(500px 300px at 10% 0%, rgba(168,154,205,0.08), transparent 60%), radial-gradient(500px 300px at 90% 0%, rgba(147,168,151,0.08), transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-parchment/5" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <motion.h2
            id="stats-heading"
            {...reveal()}
            className="font-display text-2xl sm:text-3xl font-medium text-parchment text-balance"
          >
            By the numbers
          </motion.h2>
          <motion.p
            {...reveal(0.08)}
            className="mt-3 text-sm text-parchment/60 text-pretty max-w-xl mx-auto"
          >
            Modest, honest figures for a growing independent imprint.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-parchment/10 rounded-2xl overflow-hidden border border-parchment/10">
          {STATS.map((s, i) => (
            <StatTile
              key={s.label}
              stat={s}
              index={i}
              animate={mounted && !prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatTile({
  stat,
  index,
  animate,
}: {
  stat: Stat;
  index: number;
  animate: boolean;
}) {
  const { end, prefix, suffix } = parseStatValue(stat.value);

  // Parse "64%" → end=64, suffix="%" → decimals=0
  // Parse "340" → end=340 → decimals=0
  const decimals = end % 1 === 0 ? 0 : 1;

  const { ref, formatted } = useCountUp<HTMLDivElement>({
    end,
    prefix,
    suffix,
    duration: 1600,
    decimals,
    // Pause when off-screen + only run once. The hook internally uses an
    // IntersectionObserver; `once: true` disconnects after the first
    // intersection so the animation does not restart when the tile leaves
    // and re-enters the viewport.
    once: true,
  });

  // When the user prefers reduced motion (or before mount), render the
  // final value statically — no count-up.
  const staticFormatted = formatStatic(end, decimals, prefix, suffix);

  return (
    <motion.div
      initial={
        animate ? { opacity: 0, y: 20 } : false
      }
      whileInView={
        animate ? { opacity: 1, y: 0 } : undefined
      }
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative bg-ink p-6 sm:p-8 text-center transition-colors duration-500 hover:bg-ink/80"
    >
      {/* Hover accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-12 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden
      />
      <div
        ref={ref}
        className="font-display text-4xl sm:text-5xl font-semibold text-gradient-gold tabular-nums"
      >
        {animate ? formatted : staticFormatted}
      </div>
      <div className="mt-2.5 text-sm font-medium text-parchment">
        {stat.label}
      </div>
      <div className="mt-1 text-xs text-parchment/55 text-pretty max-w-[16rem] mx-auto">
        {stat.sublabel}
      </div>
    </motion.div>
  );
}

/**
 * Convert a stat string like "340", "18", "64%" into a numeric target plus
 * optional prefix/suffix for the count-up animation.
 */
function parseStatValue(value: string): {
  end: number;
  prefix: string;
  suffix: string;
} {
  const match = value.match(/^([^\d]*)([\d.,]+)([^\d]*)$/);
  if (!match) return { end: 0, prefix: "", suffix: value };
  const [, prefix, num, suffix] = match;
  const cleaned = num.replace(/,/g, "");
  const end = parseFloat(cleaned);
  return { end: Number.isFinite(end) ? end : 0, prefix, suffix };
}

/** Format the final value statically for reduced-motion / pre-mount render. */
function formatStatic(
  end: number,
  decimals: number,
  prefix: string,
  suffix: string
): string {
  const fixed = end.toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");
  const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${prefix}${decPart ? `${withSep}.${decPart}` : withSep}${suffix}`;
}

export default Stats;
