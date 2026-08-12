"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Heritage Timeline — a century of editorial milestones.
 *
 * Interactive vertical timeline with scroll-linked spine progress,
 * alternating left/right milestone cards on desktop, and pulsing
 * accent nodes. Dark ink background with gold/mauve/sage accents.
 */

const MILESTONES = [
  {
    year: "1923",
    title: "The First Desk",
    body: "A single editorial desk on Fifth Avenue. Three editors, one principle: every manuscript earns its imprint through three passes.",
    accent: "gold" as const,
  },
  {
    year: "1947",
    title: "The Post-War Expansion",
    body: "The house opens its first satellite office in London. Forty titles shipped in a single quarter — a record that stands for two decades.",
    accent: "sage" as const,
  },
  {
    year: "1962",
    title: "The Editorial Standard Codified",
    body: "The three-pass editorial protocol is formalised in writing. Every manuscript now moves through structural, line, and copy edits — signed off in ink.",
    accent: "mauve" as const,
  },
  {
    year: "1985",
    title: "The Digital Archive",
    body: "One hundred thousand manuscripts digitised. The institutional memory becomes searchable. The house begins to see patterns no single editor could.",
    accent: "gold" as const,
  },
  {
    year: "2019",
    title: "The AI Editorial Engine",
    body: "Andrew joins as Project Manager. The first AI-assisted editorial dossier is generated — twelve seconds for what once took a week of analysis.",
    accent: "mauve" as const,
  },
  {
    year: "2021",
    title: "KDP-Exclusive Strategy",
    body: "The house makes its defining bet: all distribution through Amazon KDP. Fragmented reach is traded for algorithmic dominance. The data vindicates the decision within eighteen months.",
    accent: "sage" as const,
  },
  {
    year: "2023",
    title: "The Multi-Model Router",
    body: "DeepSeek, Claude, GPT-4o — seven models in active rotation. The router selects the optimal model per task. Voice-consistency scoring reaches 94.2% accuracy.",
    accent: "gold" as const,
  },
  {
    year: "2025",
    title: "Twelve Thousand Titles",
    body: "12,400 volumes published. 200+ institutional partners. 81% of launches achieve Top-3 algorithmic placement. The century-old editorial standard, now executed at modern velocity.",
    accent: "sage" as const,
  },
];

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    soft: "bg-gold/10",
    border: "border-gold/30",
    glow: "rgba(197, 160, 89, 0.35)",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
    glow: "rgba(168, 154, 205, 0.35)",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    soft: "bg-sage/10",
    border: "border-sage/30",
    glow: "rgba(147, 168, 151, 0.35)",
  },
} as const;

export function HeritageTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 30%", "end 70%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="heritage-timeline"
      aria-label="Heritage Timeline"
      className="relative py-24 sm:py-32 bg-ink text-parchment overflow-hidden"
    >
      {/* Gold hairline at top */}
      <div className="hairline-gold absolute top-0 left-0 right-0" aria-hidden />

      {/* Subtle background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 50% 20%, rgba(197,160,89,0.08), transparent 55%), radial-gradient(700px 400px at 30% 80%, rgba(168,154,205,0.06), transparent 50%), radial-gradient(600px 350px at 80% 70%, rgba(147,168,151,0.05), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-gold"
            >
              A Century of Heritage
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-parchment text-balance"
            >
              The institutional memory behind every imprint.
              <span className="text-gradient-gold italic"> The through-line is always the work.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-parchment/60 text-pretty"
            >
              From a single editorial desk to a global AI-powered publishing operation — the through-line is always the work.
            </motion.p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Track spine (background) */}
          <div
            className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-parchment/10"
            aria-hidden
          />
          {/* Animated progress spine — gold gradient fills as you scroll */}
          <motion.div
            style={{ scaleY: spineScale, transformOrigin: "top" }}
            className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-gradient-to-b from-gold via-mauve to-sage"
            aria-hidden
          />

          <div className="space-y-8 sm:space-y-12">
            {MILESTONES.map((milestone, i) => (
              <MilestoneRow key={milestone.year} milestone={milestone} index={i} />
            ))}
          </div>
        </div>

        {/* Ornamental divider at bottom — thin gold line with a small fleuron diamond */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 flex items-center justify-center gap-4"
          aria-hidden
        >
          <div className="fleuron-rule flex-1 max-w-xs" />
          {/* Small fleuron diamond */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="text-gold/70"
          >
            <path d="M7 0L14 7L7 14L0 7Z" fill="currentColor" fillOpacity="0.6" />
            <path d="M7 2L12 7L7 12L2 7Z" stroke="currentColor" strokeOpacity="0.3" strokeWidth="0.5" fill="none" />
          </svg>
          <div className="fleuron-rule flex-1 max-w-xs" />
        </motion.div>
      </div>
    </section>
  );
}

function MilestoneRow({
  milestone,
  index,
}: {
  milestone: (typeof MILESTONES)[number];
  index: number;
}) {
  const a = accentMap[milestone.accent];
  // Alternate sides on desktop for editorial zig-zag rhythm
  const isLeft = index % 2 === 0;
  const [visible, setVisible] = useState(false);
  const [nodePulse, setNodePulse] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const nodeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Node pulse when it enters viewport
  useEffect(() => {
    const node = nodeRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setNodePulse(true);
            const t = setTimeout(() => setNodePulse(false), 3000);
            io.disconnect();
            return () => clearTimeout(t);
          }
        }
      },
      { threshold: 0.5 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className={cn(
        "relative flex items-start gap-5 sm:gap-0",
        "sm:grid sm:grid-cols-2 sm:gap-12"
      )}
    >
      {/* Milestone card */}
      <div
        className={cn(
          "pl-12 sm:pl-0 sm:pr-12",
          isLeft ? "sm:col-start-1 sm:text-right" : "sm:col-start-2 sm:pl-12 sm:order-2"
        )}
      >
        <div
          className={cn(
            "group relative rounded-2xl border border-parchment/10 bg-parchment/[0.04] p-6 sm:p-7 transition-all duration-500",
            "hover:shadow-[0_24px_50px_-30px_rgba(197,160,89,0.25)] hover:-translate-y-1",
            "hover:border-gold/25"
          )}
        >
          {/* Accent glow in corner */}
          <div
            className={cn(
              "absolute -top-12 -right-12 sm:-right-16 size-32 rounded-full blur-2xl opacity-20 transition-opacity duration-500 group-hover:opacity-50",
              a.soft
            )}
            aria-hidden
          />

          {/* Year in large display font with accent color */}
          <div className={cn("mb-3", isLeft && "sm:text-right")}>
            <span
              className={cn(
                "font-display text-4xl sm:text-5xl font-medium editorial-number",
                a.text
              )}
            >
              {milestone.year}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-xl sm:text-2xl font-medium text-parchment">
            {milestone.title}
          </h3>

          {/* Body text */}
          <p className="mt-2.5 text-sm leading-relaxed text-parchment/55 text-pretty">
            {milestone.body}
          </p>

          {/* Subtle accent line at bottom of card */}
          <div
            className={cn("mt-4 h-px w-16 rounded-full opacity-40", a.bg, isLeft ? "sm:ml-auto" : "")}
            aria-hidden
          />
        </div>
      </div>

      {/* Desktop spacer for the other side */}
      {isLeft ? (
        <div className="hidden sm:block sm:col-start-2" />
      ) : (
        <div className="hidden sm:block sm:col-start-1 sm:row-start-1" />
      )}

      {/* Node on the spine with year and pulsing accent */}
      <div
        ref={nodeRef}
        className="absolute left-0 sm:left-1/2 top-5 -translate-x-0 sm:-translate-x-1/2 z-10"
        aria-hidden
      >
        <div
          className={cn(
            "relative flex size-14 items-center justify-center rounded-full bg-ink border-2 shadow-[0_0_0_6px_#1B1B1B]",
            a.border,
            nodePulse && "animate-pulse-glow"
          )}
          style={{
            boxShadow: `0 0 0 6px #1B1B1B, 0 0 ${nodePulse ? 28 : 12}px ${nodePulse ? a.glow.replace("0.35", "0.5") : a.glow.replace("0.35", "0.15")}`,
            transition: "box-shadow 0.5s ease",
          }}
        >
          <span className={cn("font-display text-xs font-medium editorial-number", a.text)}>
            {milestone.year}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default HeritageTimeline;
