"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/books";

export function Stats() {
  return (
    <section className="relative py-16 sm:py-20 bg-ink text-parchment overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(700px 300px at 50% 100%, rgba(197,160,89,0.12), transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-parchment/10 rounded-2xl overflow-hidden border border-parchment/10">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-ink p-6 sm:p-8 text-center"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-gradient-gold">
                {s.value}
              </div>
              <div className="mt-2.5 text-sm font-medium text-parchment">
                {s.label}
              </div>
              <div className="mt-1 text-xs text-parchment/55">
                {s.sublabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
