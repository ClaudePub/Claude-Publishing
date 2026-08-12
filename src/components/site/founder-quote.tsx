"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Fleuron } from "@/components/site/fleuron";

/**
 * FounderQuote — a striking pull-quote band that breaks the page rhythm with
 * an oversized editorial statement. Functions as a printed epigraph would in
 * a heritage book: a single authoritative voice, set in Playfair Display,
 * flanked by gold ornamentation.
 *
 * Sits on the deep-ink surface for maximum contrast against the surrounding
 * parchment sections — a "black plate" in traditional book design.
 */
export function FounderQuote() {
  return (
    <section
      aria-label="Founder's statement"
      className="relative overflow-hidden bg-ink text-parchment"
    >
      {/* Layered gold/mauve radial glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 50% 50%, rgba(197,160,89,0.12), transparent 60%), radial-gradient(700px 400px at 0% 100%, rgba(168,154,205,0.08), transparent 60%), radial-gradient(500px 300px at 100% 0%, rgba(147,168,151,0.06), transparent 60%)",
        }}
      />
      {/* Top gold-foil shimmer */}
      <div
        aria-hidden
        className="gold-foil-shimmer absolute inset-x-0 top-0 h-32 pointer-events-none"
      />
      {/* Top + bottom hairline gold rules */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(197,160,89,0.5), transparent)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(197,160,89,0.35), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 py-24 sm:py-32">
        {/* Top fleuron */}
        <Fleuron variant="ornament" className="!py-0 !text-gold/70 mb-10 sm:mb-14" />

        {/* Attribution eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-8 sm:mb-10"
        >
          <span className="h-px w-8 bg-gold/40" />
          <span className="eyebrow text-gold/90">A Word from the Founder</span>
          <span className="h-px w-8 bg-gold/40" />
        </motion.div>

        {/* Oversized opening quote mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-6 sm:mb-8"
          aria-hidden
        >
          <Quote
            className="size-10 sm:size-14 text-gold/70 -scale-x-100"
            strokeWidth={1}
          />
        </motion.div>

        {/* The quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.18] tracking-tight text-parchment text-balance letterpress-dark">
            We do not publish books.{" "}
            <span className="text-gradient-gold italic">
              We publish decisions.
            </span>{" "}
            Every manuscript that leaves this house carries the weight of an
            editorial board that has read it twice — and the precision of a
            machine that has read it{" "}
            <span className="text-gradient-mauve italic">ten thousand</span>{" "}
            times.
          </p>
        </motion.blockquote>

        {/* Attribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 sm:mt-14 flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-gold/50" />
            <div className="flex size-12 items-center justify-center rounded-full bg-gold/12 text-gold ring-1 ring-gold/30 font-display text-base font-semibold">
              A
            </div>
            <span className="h-px w-6 bg-gold/50" />
          </div>
          <div className="text-center">
            <div className="font-display text-lg sm:text-xl italic text-parchment">
              Andrew
            </div>
            <div className="mt-0.5 eyebrow text-parchment/60 text-[0.65rem]">
              Founder &amp; Publisher · Claude Publishing
            </div>
          </div>
        </motion.div>

        {/* Bottom fleuron */}
        <Fleuron
          variant="ornament"
          className="!py-0 !text-gold/70 mt-12 sm:mt-16"
          delay={0.1}
        />
      </div>
    </section>
  );
}

export default FounderQuote;
