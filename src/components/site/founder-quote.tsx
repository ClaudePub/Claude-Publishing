"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { Fleuron } from "@/components/site/fleuron";

/**
 * FounderQuote — a pull-quote band that breaks the page rhythm.
 *
 * The quote is from Andrew Marsh, who launched the modern Claude
 * Publishing imprint in 2021 as a continuation of Claude Kendall &
 * Co. (est. 1923). He is Operations Director — not "Founder &
 * Publisher." The export name (`FounderQuote`) is preserved for
 * backward compatibility with the page composition.
 *
 * Sits on the deep-ink surface for maximum contrast against the
 * surrounding parchment sections — a "black plate" in traditional
 * book design.
 */
export function FounderQuote() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Static fallback for reduced-motion users.
  if (reduceMotion && mounted) {
    return <FounderQuoteStatic />;
  }

  return (
    <section
      aria-label="Statement from the Operations Director"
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
      {/* Top gold-foil shimmer (paused globally under reduced-motion) */}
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
          <span className="h-px w-8 bg-gold/40" aria-hidden />
          <span className="eyebrow text-gold/90">
            From the Operations Director
          </span>
          <span className="h-px w-8 bg-gold/40" aria-hidden />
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
          <Quote className="size-10 sm:size-14 text-gold/70 -scale-x-100" strokeWidth={1} />
        </motion.div>

        {/* The quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-display text-2xl sm:text-3xl lg:text-[2.4rem] font-medium leading-[1.28] tracking-tight text-parchment text-balance letterpress-dark">
            We kept the editorial protocol Claude Kendall designed in
            1947 — three passes, no shortcuts. What changed in 2021 is
            that our editors now have AI-assisted analysis for the
            parts that used to eat their evenings: comp titles,
            metadata, formatting.{" "}
            <span className="text-gradient-gold italic">
              The judgement is still human.
            </span>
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
            <span className="h-px w-6 bg-gold/50" aria-hidden />
            <div className="flex size-12 items-center justify-center rounded-full bg-gold/12 text-gold ring-1 ring-gold/30 font-display text-base font-semibold">
              AM
            </div>
            <span className="h-px w-6 bg-gold/50" aria-hidden />
          </div>
          <div className="text-center">
            <div className="font-display text-lg sm:text-xl italic text-parchment">
              Andrew Marsh
            </div>
            <div className="mt-0.5 eyebrow text-parchment/60 text-[0.65rem]">
              Operations Director · Claude Publishing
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

/* ------------------------------------------------------------------ */
/*  Static fallback — for prefers-reduced-motion                       */
/* ------------------------------------------------------------------ */
function FounderQuoteStatic() {
  return (
    <section
      aria-label="Statement from the Operations Director"
      className="relative overflow-hidden bg-ink text-parchment"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 50% 50%, rgba(197,160,89,0.12), transparent 60%), radial-gradient(700px 400px at 0% 100%, rgba(168,154,205,0.08), transparent 60%)",
        }}
      />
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
        <Fleuron variant="ornament" className="!py-0 !text-gold/70 mb-10 sm:mb-14" />

        <div className="flex items-center justify-center gap-3 mb-8 sm:mb-10">
          <span className="h-px w-8 bg-gold/40" aria-hidden />
          <span className="eyebrow text-gold/90">
            From the Operations Director
          </span>
          <span className="h-px w-8 bg-gold/40" aria-hidden />
        </div>

        <div className="flex justify-center mb-6 sm:mb-8" aria-hidden>
          <Quote className="size-10 sm:size-14 text-gold/70 -scale-x-100" strokeWidth={1} />
        </div>

        <blockquote className="text-center">
          <p className="font-display text-2xl sm:text-3xl lg:text-[2.4rem] font-medium leading-[1.28] tracking-tight text-parchment text-balance letterpress-dark">
            We kept the editorial protocol Claude Kendall designed in
            1947 — three passes, no shortcuts. What changed in 2021 is
            that our editors now have AI-assisted analysis for the
            parts that used to eat their evenings: comp titles,
            metadata, formatting.{" "}
            <span className="text-gradient-gold italic">
              The judgement is still human.
            </span>
          </p>
        </blockquote>

        <div className="mt-10 sm:mt-14 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-gold/50" aria-hidden />
            <div className="flex size-12 items-center justify-center rounded-full bg-gold/12 text-gold ring-1 ring-gold/30 font-display text-base font-semibold">
              AM
            </div>
            <span className="h-px w-6 bg-gold/50" aria-hidden />
          </div>
          <div className="text-center">
            <div className="font-display text-lg sm:text-xl italic text-parchment">
              Andrew Marsh
            </div>
            <div className="mt-0.5 eyebrow text-parchment/60 text-[0.65rem]">
              Operations Director · Claude Publishing
            </div>
          </div>
        </div>

        <Fleuron variant="ornament" className="!py-0 !text-gold/70 mt-12 sm:mt-16" />
      </div>
    </section>
  );
}

export default FounderQuote;
