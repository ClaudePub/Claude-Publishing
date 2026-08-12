"use client";

import { motion } from "framer-motion";
import {
  Store,
  Search,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const PIPELINE = [
  {
    step: "01",
    title: "Manuscript Intake",
    body: "Bulk uploads from agencies flow into a versioned, auditable pipeline. Every file is fingerprinted and routed.",
    icon: Store,
  },
  {
    step: "02",
    title: "Editorial Pass",
    body: "Lead-writer-grade structural review against the house voice. No manuscript ships without a signed editorial dossier.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "SEO Description Engine",
    body: "Descriptions engineered against live Amazon query data and A/B seeded for placement before launch.",
    icon: Search,
  },
  {
    step: "04",
    title: "KDP Launch",
    body: "Exclusive distribution through Amazon KDP — categories, keywords and metadata tuned for algorithmic dominance.",
    icon: TrendingUp,
  },
];

export function Distribution() {
  return (
    <section
      id="distribution"
      className="relative py-24 sm:py-32 bg-ink text-parchment overflow-hidden section-reveal-top edge-gleam"
    >
      {/* Ambient glow */}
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
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-gold"
            >
              Exclusive Distribution
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-balance"
            >
              We publish through one channel.
              <span className="text-gradient-gold italic"> On purpose.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-parchment/70 text-pretty"
            >
              Claude Publishing distributes strictly and exclusively through
              Amazon KDP. We do not pursue multi-platform distribution — we
              pursue dominance within the channel that holds 80%+ of the
              market. Depth over breadth, every time.
            </motion.p>

            {/* Animated pipeline node strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-8"
            >
              <div className="relative flex items-center justify-between">
                {/* Connecting line behind nodes */}
                <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-parchment/10" />
                {/* Animated flowing connector overlay */}
                <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden">
                  <div className="animate-connector-flow h-full w-full" />
                </div>

                {/* Step nodes */}
                {PIPELINE.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.step} className="relative z-10 flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, delay: i * 0.15 }}
                        className="animate-pipeline-pulse flex size-10 sm:size-11 items-center justify-center rounded-full border border-gold/30 bg-ink text-gold"
                        style={{ animationDelay: `${i * 0.75}s` }}
                      >
                        <Icon className="size-4 sm:size-4.5" />
                      </motion.div>
                      <span className="text-[0.55rem] sm:text-[0.6rem] text-parchment/50 font-medium tracking-wider uppercase text-center leading-tight">
                        {p.step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* SEO callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 rounded-2xl glass-gold p-6"
            >
              <div className="flex items-center gap-2.5 text-gold">
                <Sparkles className="size-4" />
                <span className="eyebrow">Proprietary Engine</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-medium text-parchment">
                SEO-Optimised Book Descriptions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment/70 text-pretty">
                Every description is engineered against live Amazon query
                data, A/B seeded for placement, and tuned to dominate the
                algorithm — not to fill a word count.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-parchment/10">
                {[
                  { v: "81%", l: "Top-3 placement" },
                  { v: "2.4×", l: "CTR vs. baseline" },
                  { v: "Top 100", l: "in 94% of launches" },
                ].map((s) => (
                  <div key={s.l} className="bg-ink/40 p-3 text-center">
                    <div className="font-display text-lg font-semibold text-gold">
                      {s.v}
                    </div>
                    <div className="mt-0.5 text-[0.65rem] uppercase tracking-wider text-parchment/55">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — pipeline */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Vertical spine */}
              <div className="absolute left-[27px] sm:left-[31px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/40 via-mauve/30 to-sage/30" />

              <div className="space-y-5">
                {PIPELINE.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <motion.div
                      key={p.step}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className="group relative flex gap-5 sm:gap-6"
                    >
                      {/* Node */}
                      <div className="relative z-10 flex size-14 sm:size-16 shrink-0 items-center justify-center rounded-full bg-ink border border-gold/30 text-gold shadow-[0_0_0_6px_rgba(20,20,20,1)] animate-pipeline-pulse"
                        style={{ animationDelay: `${i * 0.75}s` }}
                      >
                        <Icon className="size-5 sm:size-6" />
                      </div>

                      {/* Card */}
                      <div className="flex-1 rounded-2xl border border-parchment/10 bg-parchment/[0.03] backdrop-blur-sm p-5 sm:p-6 transition-colors duration-300 group-hover:bg-parchment/[0.06] group-hover:border-gold/25">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-lg sm:text-xl font-medium text-parchment">
                            {p.title}
                          </h3>
                          <span className="eyebrow text-parchment/40">
                            {p.step}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-parchment/65 text-pretty">
                          {p.body}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* KDP exclusivity badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/25 bg-gold/[0.04] p-5 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <Store className="size-5 text-gold" />
                <div>
                  <div className="font-display text-base font-medium text-parchment">
                    Exclusive Amazon KDP Partner
                  </div>
                  <div className="text-xs text-parchment/55">
                    No multi-platform distribution. By design.
                  </div>
                </div>
              </div>
              <a
                href="#catalogue"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-parchment transition-colors"
              >
                See the results
                <ArrowUpRight className="size-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Distribution;
