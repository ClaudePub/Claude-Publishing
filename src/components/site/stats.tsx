"use client";

import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/use-count-up";
import { STATS } from "@/lib/books";
import { cn } from "@/lib/utils";

/**
 * Authority band — four KPIs on a deep ink background with animated
 * count-up numbers when each tile scrolls into view.
 */
export function Stats() {
  return (
    <section className="relative py-16 sm:py-20 bg-ink text-parchment overflow-hidden section-reveal-top edge-gleam">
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
        {/* Eyebrow */}
        <div className="text-center mb-10">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="eyebrow text-gold"
          >
            By the Numbers
          </motion.span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-parchment/10 rounded-2xl overflow-hidden border border-parchment/10">
          {STATS.map((s, i) => (
            <StatTile key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatTile({
  stat,
  index,
}: {
  stat: (typeof STATS)[number];
  index: number;
}) {
  // Parse the value into a numeric end target + decorative prefix/suffix.
  const { end, prefix, suffix } = parseStatValue(stat.value);

  const { ref, formatted } = useCountUp<HTMLDivElement>({
    end,
    prefix,
    suffix,
    duration: 1800,
    decimals: end % 1 === 0 ? 0 : 1,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative bg-ink p-6 sm:p-8 text-center transition-colors duration-500 hover:bg-ink/80 animate-breathe-glow"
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
        {formatted}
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
 * Convert a stat string like "200+", "12,400", "94.2%", "41" into a numeric
 * target plus optional prefix/suffix for the count-up animation.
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

export default Stats;
