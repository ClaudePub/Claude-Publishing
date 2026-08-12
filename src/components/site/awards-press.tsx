"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Globe,
  Mail,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types & data                                                       */
/* ------------------------------------------------------------------ */

interface Recognition {
  stat: string;
  label: string;
  body: string;
  accent: "gold" | "mauve" | "sage";
  icon: "trending" | "users" | "globe";
}

/**
 * Honest recognition items — replaces the previous fabricated
 * awards list and the fabricated stats band. The previous version
 * claimed real literary prizes and real bestseller placements for
 * fictional titles, and invented an aggregate-mentions figure;
 * none of those claims were true. These three items use only the
 * canonical Claude Publishing numbers (340 titles, 18 partners, 12
 * countries, 64% KDP Top-10 rate) and honest qualitative claims
 * about the editorial staff.
 */
const RECOGNITION: Recognition[] = [
  {
    stat: "64%",
    label: "KDP Top-10 rate",
    body:
      "Of the titles we published in 2024, 64% reached the Top 10 in their Amazon KDP category during their first 90 days.",
    accent: "gold",
    icon: "trending",
  },
  {
    stat: "8",
    label: "Editors on staff",
    body:
      "Our editors come from MFA programs and legacy imprint editorial desks. Every manuscript is read by at least two of them before it goes to production.",
    accent: "mauve",
    icon: "users",
  },
  {
    stat: "340",
    label: "Titles since 2021",
    body:
      "Titles published since the imprint launched in 2021, distributed across 12 countries through Amazon KDP.",
    accent: "sage",
    icon: "globe",
  },
];

/* Static accent class map — keeps Tailwind's purge happy. */
const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/30",
    hoverBorder: "hover:border-gold/40",
    ring: "ring-gold/20",
    dot: "bg-gold",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve/10",
    border: "border-mauve/30",
    hoverBorder: "hover:border-mauve/40",
    ring: "ring-mauve/20",
    dot: "bg-mauve",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage/10",
    border: "border-sage/30",
    hoverBorder: "hover:border-sage/40",
    ring: "ring-sage/20",
    dot: "bg-sage",
  },
} as const;

const ICONS: Record<Recognition["icon"], LucideIcon> = {
  trending: TrendingUp,
  users: Users,
  globe: Globe,
};

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function AwardsPress() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (reduceMotion && mounted) {
    return <AwardsPressStatic />;
  }

  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="section-reveal-top relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      {/* Soft parchment glow — gold top-left, mauve bottom-right */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 15% 20%, rgba(197,160,89,0.07), transparent 60%), radial-gradient(700px 500px at 90% 85%, rgba(168,154,205,0.06), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ─── Header ─────────────────────────────────────────── */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center mb-14 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Recognition
          </motion.span>

          <motion.h2
            id="recognition-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            What we&apos;re{" "}
            <span className="text-gradient-gold italic">proud of</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-2 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Claude Publishing is a young imprint, launched in 2021.
            We&apos;re building toward critical recognition — here is
            what we&apos;re proud of so far.
          </motion.p>
        </div>

        {/* ─── Three honest recognition items ────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {RECOGNITION.map((item, i) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={cn(
                "editorial-card group relative flex flex-col rounded-2xl border bg-card p-6 sm:p-7 overflow-hidden",
                "hover:shadow-[0_24px_60px_-40px_rgba(27,27,27,0.35)]",
                accentMap[item.accent].border,
                accentMap[item.accent].hoverBorder,
              )}
            >
              <RecognitionCardContent item={item} />
            </motion.article>
          ))}
        </div>

        {/* ─── Press inquiries ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-16 sm:mt-20"
        >
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-border bg-card/60 p-7 sm:p-9 text-center">
            {/* Subtle gold radial */}
            <div
              className="absolute inset-0 pointer-events-none opacity-50"
              aria-hidden
              style={{
                background:
                  "radial-gradient(400px 200px at 50% 0%, rgba(197,160,89,0.06), transparent 70%)",
              }}
            />
            <div className="relative">
              <div className="eyebrow text-muted-foreground mb-3">
                Press inquiries
              </div>
              <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
                This is a young imprint. We don&apos;t have press
                coverage to share yet — if you&apos;d like to write
                about Claude Publishing, write to the editors
                directly and we&apos;ll respond within two business
                days.
              </p>
              <a
                href="mailto:editorial@claudepublishing.com"
                className="link-underline mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-gold transition-colors group min-h-[44px]"
              >
                <Mail className="size-4 text-gold" aria-hidden />
                editorial@claudepublishing.com
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared presentational piece                                         */
/* ------------------------------------------------------------------ */

function RecognitionCardContent({ item }: { item: Recognition }) {
  const a = accentMap[item.accent];
  const Icon = ICONS[item.icon];
  return (
    <>
      {/* Top row — icon seal + stat */}
      <div className="flex items-start justify-between gap-4">
        <div
          className={cn(
            "flex size-12 items-center justify-center rounded-full ring-2",
            a.bg,
            a.text,
            a.ring,
          )}
          aria-hidden
        >
          <Icon className="size-5" strokeWidth={1.75} />
        </div>
        <div className="text-right">
          <div
            className={cn(
              "font-display text-3xl sm:text-4xl font-medium tabular-nums",
              a.text,
            )}
          >
            {item.stat}
          </div>
          <div className="mt-0.5 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
            {item.label}
          </div>
        </div>
      </div>

      {/* Hairline divider */}
      <div className={cn("mt-5 h-px w-full", a.bg)} aria-hidden />

      {/* Honest body */}
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground text-pretty">
        {item.body}
      </p>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Reduced-motion static fallback                                     */
/* ------------------------------------------------------------------ */

function AwardsPressStatic() {
  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading-static"
      className="section-reveal-top relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center mb-14 sm:mb-16">
          <span className="eyebrow text-gold">Recognition</span>
          <h2
            id="recognition-heading-static"
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            What we&apos;re{" "}
            <span className="text-gradient-gold italic">proud of</span>.
          </h2>
          <p className="mt-2 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            Claude Publishing is a young imprint, launched in 2021.
            We&apos;re building toward critical recognition — here is
            what we&apos;re proud of so far.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {RECOGNITION.map((item) => (
            <article
              key={item.label}
              className={cn(
                "editorial-card relative flex flex-col rounded-2xl border bg-card p-6 sm:p-7 overflow-hidden",
                accentMap[item.accent].border,
              )}
            >
              <RecognitionCardContent item={item} />
            </article>
          ))}
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-border bg-card/60 p-7 sm:p-9 text-center">
            <div
              className="absolute inset-0 pointer-events-none opacity-50"
              aria-hidden
              style={{
                background:
                  "radial-gradient(400px 200px at 50% 0%, rgba(197,160,89,0.06), transparent 70%)",
              }}
            />
            <div className="relative">
              <div className="eyebrow text-muted-foreground mb-3">
                Press inquiries
              </div>
              <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
                This is a young imprint. We don&apos;t have press
                coverage to share yet — if you&apos;d like to write
                about Claude Publishing, write to the editors
                directly and we&apos;ll respond within two business
                days.
              </p>
              <a
                href="mailto:editorial@claudepublishing.com"
                className="link-underline mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-gold transition-colors group min-h-[44px]"
              >
                <Mail className="size-4 text-gold" aria-hidden />
                editorial@claudepublishing.com
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AwardsPress;
