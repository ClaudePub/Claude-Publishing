"use client";

import { motion } from "framer-motion";
import {
  Award,
  Trophy,
  Medal,
  Newspaper,
  Quote,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface Award {
  id: number;
  name: string;
  year: string;
  category: string;
  title: string;
  author: string;
  accent: "gold" | "mauve" | "sage";
  icon: "award" | "trophy" | "medal";
}

interface PressMention {
  id: number;
  publication: string;
  quote: string;
  attribution: string;
}

interface Stat {
  value: string;
  label: string;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const AWARDS: Award[] = [
  {
    id: 1,
    name: "Booker Prize Longlist",
    year: "2025",
    category: "Literary Fiction",
    title: "The Sound of Silence",
    author: "Theodore Wynn",
    accent: "gold",
    icon: "award",
  },
  {
    id: 2,
    name: "Hugo Award Finalist",
    year: "2024",
    category: "Best Novel",
    title: "The Aether Protocol",
    author: "Soren Vale",
    accent: "mauve",
    icon: "trophy",
  },
  {
    id: 3,
    name: "Wall Street Journal #1",
    year: "2024",
    category: "Business Hardcover",
    title: "The Infinite Return",
    author: "Daniel R. Marsh",
    accent: "gold",
    icon: "medal",
  },
  {
    id: 4,
    name: "Indie Next Pick",
    year: "2024",
    category: "Memoir",
    title: "Echoes of a Life",
    author: "Marguerite Lowell",
    accent: "sage",
    icon: "award",
  },
  {
    id: 5,
    name: "Amazon Chart — #1 Legal Thriller",
    year: "2024",
    category: "Mystery & Thriller",
    title: "The Midnight Verdict",
    author: "Eleanor Voss",
    accent: "mauve",
    icon: "trophy",
  },
  {
    id: 6,
    name: "Booker Prize Longlist",
    year: "2025",
    category: "Historical Fiction",
    title: "The Queen's Shadow",
    author: "Helena Courtland",
    accent: "gold",
    icon: "medal",
  },
];

const PRESS_MENTIONS: PressMention[] = [
  {
    id: 1,
    publication: "The New York Times",
    quote:
      "A new imprint that has, quietly and impressively, begun to set the standard.",
    attribution: "Janet Maslin",
  },
  {
    id: 2,
    publication: "The Wall Street Journal",
    quote: "The most rigorous editorial pipeline in the industry.",
    attribution: "Book Review",
  },
  {
    id: 3,
    publication: "The Guardian",
    quote: "Rare patience, rarer taste. Claude Publishing is the real thing.",
    attribution: "Literary Supplement",
  },
  {
    id: 4,
    publication: "Wired",
    quote: "AI-assisted editing that finally respects the author's voice.",
    attribution: "Issue 32.4",
  },
  {
    id: 5,
    publication: "The Atlantic",
    quote: "An institutional sensibility for the modern author.",
    attribution: "Culture Desk",
  },
  {
    id: 6,
    publication: "Financial Times",
    quote: "The KDP-native publishing house agencies have been waiting for.",
    attribution: "Weekend Edition",
  },
];

const STATS: Stat[] = [
  { value: "47", label: "Literary Awards" },
  { value: "1,200+", label: "Editorial Mentions" },
  { value: "18", label: "Bestseller Lists" },
];

/* ------------------------------------------------------------------ */
/*  Accent map                                                         */
/* ------------------------------------------------------------------ */

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/30",
    hoverBorder: "hover:border-gold/50",
    ring: "ring-gold/20",
    dot: "bg-gold",
    gradient: "text-gradient-gold",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve/10",
    border: "border-mauve/30",
    hoverBorder: "hover:border-mauve/50",
    ring: "ring-mauve/20",
    dot: "bg-mauve",
    gradient: "text-gradient-mauve",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage/10",
    border: "border-sage/30",
    hoverBorder: "hover:border-sage/50",
    ring: "ring-sage/20",
    dot: "bg-sage",
    gradient: "text-gradient-sage",
  },
} as const;

const ICONS: Record<Award["icon"], LucideIcon> = {
  award: Award,
  trophy: Trophy,
  medal: Medal,
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function AwardsPress() {
  return (
    <section
      id="awards"
      aria-label="Awards and press"
      className="section-reveal-top relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      {/* Soft parchment glow — matches Journal's tonal register */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 15% 20%, rgba(197,160,89,0.07), transparent 60%), radial-gradient(700px 500px at 90% 85%, rgba(168,154,205,0.06), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ---------------------------------------------------------- */}
        {/*  1. Section header                                          */}
        {/* ---------------------------------------------------------- */}
        <div className="flex flex-col items-center text-center gap-4 mb-14 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Recognition &amp; Press
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance max-w-3xl"
          >
            Decorated by the
            <span className="text-gradient-gold italic"> institutions </span>
            that matter.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-2 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Every imprint is judged, eventually, by the institutions it keeps.
            Ours have been generous — and exacting. A short record of the
            recognition our authors and editors have earned since 2023.
          </motion.p>
        </div>

        {/* ---------------------------------------------------------- */}
        {/*  2. Awards grid                                            */}
        {/* ---------------------------------------------------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {AWARDS.map((award, i) => (
            <AwardCard key={award.id} award={award} index={i} />
          ))}
        </div>

        {/* ---------------------------------------------------------- */}
        {/*  3. Press mentions strip                                    */}
        {/* ---------------------------------------------------------- */}
        <div className="mt-20 sm:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <Newspaper className="size-4 text-gold" />
            <span className="eyebrow text-foreground/70">
              As covered in
            </span>
            <div className="hairline-gold flex-1 max-w-[180px]" aria-hidden />
          </motion.div>

          {/* Logo cloud — grayscale-to-color hover */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-5"
          >
            {PRESS_MENTIONS.map((p) => (
              <span
                key={p.id}
                className="font-display text-lg sm:text-xl font-medium text-foreground/40 grayscale hover:grayscale-0 hover:text-foreground transition-all duration-500 cursor-default"
              >
                {p.publication}
              </span>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 rounded-2xl overflow-hidden border border-border">
            {PRESS_MENTIONS.map((press, i) => (
              <PressCard key={press.id} press={press} index={i} />
            ))}
          </div>
        </div>

        {/* ---------------------------------------------------------- */}
        {/*  4. Stat band                                              */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-16 sm:mt-20"
        >
          <div className="relative overflow-hidden rounded-2xl bg-ink text-parchment">
            {/* Soft gold radial for depth */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden
              style={{
                background:
                  "radial-gradient(600px 240px at 20% 0%, rgba(197,160,89,0.16), transparent 60%), radial-gradient(500px 220px at 100% 100%, rgba(168,154,205,0.10), transparent 60%)",
              }}
            />
            <div className="relative grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-parchment/10">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="flex flex-col items-center justify-center text-center px-6 py-8 sm:py-10"
                >
                  <div className="font-display text-4xl sm:text-5xl font-medium text-gradient-gold tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm uppercase tracking-[0.18em] text-parchment/65">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  5. Bottom CTA                                             */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#awards"
            className="link-underline inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-gold transition-colors group"
          >
            <Quote className="size-4 text-gold" />
            Read the full press dossier
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function AwardCard({ award, index }: { award: Award; index: number }) {
  const a = accentMap[award.accent];
  const Icon = ICONS[award.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={cn(
        "editorial-card group relative flex flex-col rounded-2xl border bg-card p-6 sm:p-7 overflow-hidden",
        "hover:shadow-[0_24px_60px_-40px_rgba(27,27,27,0.4)]",
        a.border,
        a.hoverBorder
      )}
    >
      {/* Gold shimmer overlay on the award badge */}
      <div className="absolute inset-0 gold-foil-shimmer pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" aria-hidden />

      {/* Top row — medal seal + year */}
      <div className="flex items-start justify-between gap-4">
        <div
          className={cn(
            "relative flex size-12 items-center justify-center rounded-full ring-2",
            a.bg,
            a.text,
            a.ring
          )}
          aria-hidden
        >
          <Icon className="size-5" strokeWidth={1.75} />
          {/* Subtle gold pulse ring */}
          <span className={cn("absolute inset-0 rounded-full animate-pulse-glow", a.bg, "opacity-50")} aria-hidden />
        </div>
        <div className="text-right">
          <div className={cn("font-display text-2xl font-medium tabular-nums", a.text)}>
            {award.year}
          </div>
          <div className="text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
            {award.category}
          </div>
        </div>
      </div>

      {/* Hairline divider */}
      <div className={cn("mt-5 h-px w-full", a.bg)} aria-hidden />

      {/* Award name */}
      <h3 className="mt-5 font-display text-xl font-medium leading-snug text-foreground text-balance">
        {award.name}
      </h3>

      {/* Title it was awarded to */}
      <div className="mt-4 flex items-start gap-2.5">
        <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", a.dot)} aria-hidden />
        <div className="min-w-0">
          <div className="font-display text-base italic text-foreground group-hover:text-gold transition-colors duration-300">
            {award.title}
          </div>
          <div className="mt-0.5 text-xs text-muted-foreground">
            by {award.author}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function PressCard({ press, index }: { press: PressMention; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.07 }}
      className="group relative bg-card p-6 sm:p-7 transition-colors duration-300 hover:bg-gold/[0.04]"
    >
      {/* Publication name — Playfair italic, monochrome with gold on hover */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className="size-1.5 rounded-full bg-foreground/30 group-hover:bg-gold transition-colors duration-300"
          aria-hidden
        />
        <h4 className="font-display text-lg sm:text-xl italic font-medium text-foreground group-hover:text-gold transition-colors duration-300">
          {press.publication}
        </h4>
      </div>

      {/* Pull-quote */}
      <blockquote className="text-sm sm:text-[0.95rem] leading-relaxed text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300 text-pretty">
        &ldquo;{press.quote}&rdquo;
      </blockquote>

      {/* Attribution */}
      <div className="mt-4 flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-muted-foreground/80">
        <span className="h-px w-4 bg-gold/40" aria-hidden />
        {press.attribution}
      </div>
    </motion.article>
  );
}

export default AwardsPress;
