"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Fleuron — an ornamental gold divider used between major sections of the
 * Claude Publishing landing page. Evokes traditional book typography
 * (printer's ornaments / asterism dividers).
 *
 * Three variants:
 *   - "rule"      — thin gold gradient rule with a central diamond
 *   - "ornament"  — full SVG fleuron (curls + central diamond)
 *   - "asterism"  — three asterisks in a triangle (traditional section break)
 *
 * Animates in via Framer Motion when scrolled into view.
 */

type FleuronVariant = "rule" | "ornament" | "asterism" | "dot" | "ornate";

export function Fleuron({
  variant = "ornament",
  className,
  delay = 0,
}: {
  variant?: FleuronVariant;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex w-full items-center justify-center py-6 text-gold/60",
        className,
      )}
    >
      {variant === "rule" && <RuleVariant />}
      {variant === "ornament" && <OrnamentVariant />}
      {variant === "asterism" && <AsterismVariant />}
      {variant === "dot" && <DotVariant />}
      {variant === "ornate" && <OrnateVariant />}
    </motion.div>
  );
}

/* ── Rule + diamond ── */
function RuleVariant() {
  return (
    <div className="flex w-full max-w-md items-center gap-4">
      <div className="fleuron-rule flex-1" />
      <Diamond />
      <div className="fleuron-rule flex-1" />
    </div>
  );
}

/* ── Full ornament (curls + diamond + curls) ── */
function OrnamentVariant() {
  return (
    <div className="flex items-center gap-3 sm:gap-5">
      <Curl mirror />
      <div className="fleuron-rule w-12 sm:w-20" />
      <Diamond />
      <div className="fleuron-rule w-12 sm:w-20" />
      <Curl />
    </div>
  );
}

/* ── Asterism (three asterisks in triangle) ── */
function AsterismVariant() {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="text-gold/70 text-lg leading-none">✻</div>
      <div className="flex gap-3 text-gold/70 text-lg leading-none">
        <span>✻</span>
        <span>✻</span>
      </div>
    </div>
  );
}

/* ── Diamond mark ── */
function Diamond() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      className="text-gold"
    >
      <path
        d="M5 0L10 5L5 10L0 5Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <path
        d="M5 1.5L8.5 5L5 8.5L1.5 5Z"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="0.5"
        fill="none"
      />
    </svg>
  );
}

/* ── Curl ornament ── */
function Curl({ mirror = false }: { mirror?: boolean }) {
  return (
    <svg
      width="48"
      height="20"
      viewBox="0 0 48 20"
      fill="none"
      className={cn(
        "text-gold/50",
        mirror && "-scale-x-100",
      )}
    >
      <path
        d="M2 10 C 10 4, 18 4, 22 10 C 18 16, 10 16, 2 10 Z M 22 10 C 26 6, 32 6, 36 10 C 32 14, 26 14, 22 10 Z M 36 10 L 46 10"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="22" cy="10" r="1" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

/* ── Dot — centered gold dot with thin lines extending left and right ── */
function DotVariant() {
  return (
    <div className="flex w-full max-w-xs items-center gap-3">
      <div className="fleuron-rule flex-1" />
      <div className="size-2 rounded-full bg-gold/60" />
      <div className="fleuron-rule flex-1" />
    </div>
  );
}

/* ── Ornate — decorative diamond + dots pattern ── */
function OrnateVariant() {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="fleuron-rule w-6 sm:w-10" />
      <div className="size-1 rounded-full bg-gold/50" />
      <div className="fleuron-rule w-4 sm:w-6" />
      <Diamond />
      <div className="fleuron-rule w-4 sm:w-6" />
      <div className="size-1 rounded-full bg-gold/50" />
      <div className="fleuron-rule w-6 sm:w-10" />
    </div>
  );
}

export default Fleuron;
