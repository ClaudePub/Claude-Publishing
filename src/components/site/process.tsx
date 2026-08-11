"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  PenLine,
  ScanSearch,
  FileCheck2,
  Sparkles,
  Rocket,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * How We Work — an editorial process timeline.
 *
 * Vertical scroll-linked progress spine on desktop, animated step cards
 * that fade and lift as they enter the viewport. On mobile the spine
 * collapses to a left-edge indicator.
 */
const STEPS = [
  {
    no: "01",
    title: "Submission & Intake",
    duration: "Day 0 — Day 1",
    icon: PenLine,
    accent: "gold" as const,
    body: "Authors and agencies submit manuscripts through the secure portal. Each file is fingerprinted, versioned, and routed to the correct editorial lane within minutes.",
    deliverables: ["Secure portal upload", "Versioned manuscript", "Routing confirmation"],
  },
  {
    no: "02",
    title: "AI Manuscript Analysis",
    duration: "Day 1 — Day 3",
    icon: ScanSearch,
    accent: "mauve" as const,
    body: "Our proprietary router sends the draft to DeepSeek for structural analysis, Claude for voice scoring, and GPT-4o for metadata — returning a 12-page editorial dossier.",
    deliverables: ["Structural breakdown", "Voice consistency score", "Comparable titles map"],
  },
  {
    no: "03",
    title: "Editorial Pass",
    duration: "Day 3 — Day 14",
    icon: FileCheck2,
    accent: "sage" as const,
    body: "Tucker Peterson's team executes three passes: structural, line, and copy. Every change is tracked and signed off in the editorial dossier before the manuscript earns the imprint.",
    deliverables: ["Structural edit", "Line edit", "Copy edit + proof"],
  },
  {
    no: "04",
    title: "SEO Description Engine",
    duration: "Day 14 — Day 16",
    icon: Sparkles,
    accent: "gold" as const,
    body: "The description engine engineers the blurb against live Amazon query data — A/B seeded for placement, tuned for the algorithm, and stress-tested before launch.",
    deliverables: ["A/B seeded description", "Keyword matrix", "KDP category tree"],
  },
  {
    no: "05",
    title: "KDP Launch",
    duration: "Day 16 — Day 18",
    icon: Rocket,
    accent: "mauve" as const,
    body: "Exclusive distribution through Amazon KDP. Metadata, categories, and keywords locked. The title goes live with a launch window engineered for algorithmic momentum.",
    deliverables: ["KDP metadata lock", "Launch window", "Initial traction report"],
  },
  {
    no: "06",
    title: "Post-Launch Velocity",
    duration: "Day 18 +",
    icon: TrendingUp,
    accent: "sage" as const,
    body: "We monitor placement, refine metadata in flight, and deliver a 90-day velocity report. 81% of our 2024 launches held Top-3 placement through the first quarter.",
    deliverables: ["30/60/90 reports", "In-flight metadata tuning", "Quarterly review"],
  },
];

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    soft: "bg-gold/10",
    border: "border-gold/30",
    ring: "ring-gold/30",
    glow: "rgba(197, 160, 89, 0.35)",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
    ring: "ring-mauve/30",
    glow: "rgba(168, 154, 205, 0.35)",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    soft: "bg-sage/10",
    border: "border-sage/30",
    ring: "ring-sage/30",
    glow: "rgba(147, 168, 151, 0.35)",
  },
} as const;

export function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 30%", "end 70%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-label="How we work"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 90% 10%, rgba(168,154,205,0.06), transparent 60%), radial-gradient(700px 500px at 10% 90%, rgba(197,160,89,0.06), transparent 60%)",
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
              className="eyebrow text-sage"
            >
              How We Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              From manuscript to KDP,
              <span className="text-gradient-sage italic"> in eighteen measured days.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              A six-stage editorial pipeline — audited at every step, signed
              off in writing, and engineered to ship institutional-grade
              volumes at modern velocity.
            </motion.p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Track spine (background) */}
          <div
            className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-border"
            aria-hidden
          />
          {/* Animated progress spine */}
          <motion.div
            style={{ scaleY: spineScale, transformOrigin: "top" }}
            className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-gradient-to-b from-gold via-mauve to-sage"
            aria-hidden
          />

          <div className="space-y-8 sm:space-y-12">
            {STEPS.map((step, i) => (
              <StepRow key={step.no} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6"
        >
          <div className="flex items-start gap-3">
            <FileCheck2 className="size-5 text-gold shrink-0 mt-0.5" />
            <div>
              <div className="font-display text-base font-medium text-foreground">
                Every step is auditable, signed, and delivered in writing.
              </div>
              <div className="text-sm text-muted-foreground">
                No manuscript ships without an editorial dossier. No exceptions.
              </div>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors whitespace-nowrap"
          >
            Begin a project
            <Sparkles className="size-3.5 text-gold" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function StepRow({
  step,
  index,
}: {
  step: (typeof STEPS)[number];
  index: number;
}) {
  const a = accentMap[step.accent];
  const Icon = step.icon;
  // Alternate sides on desktop for an editorial zig-zag rhythm.
  const isLeft = index % 2 === 0;
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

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
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative flex items-start gap-5 sm:gap-0",
        "sm:grid sm:grid-cols-2 sm:gap-12"
      )}
    >
      {/* Mobile + desktop-left card */}
      <div
        className={cn(
          "pl-12 sm:pl-0 sm:pr-12",
          isLeft ? "sm:col-start-1 sm:text-right" : "sm:col-start-2 sm:pl-12 sm:order-2"
        )}
      >
        <div
          className={cn(
            "group relative rounded-2xl border border-border bg-card p-6 sm:p-7 transition-all duration-500",
            "hover:shadow-[0_24px_50px_-30px_rgba(27,27,27,0.3)] hover:-translate-y-1",
            "hover:border-gold/30"
          )}
        >
          {/* Accent glow */}
          <div
            className={cn(
              "absolute -top-12 -right-12 sm:-right-16 size-32 rounded-full blur-2xl opacity-30 transition-opacity duration-500 group-hover:opacity-60",
              a.soft
            )}
            aria-hidden
          />

          <div
            className={cn(
              "flex items-center gap-2.5 mb-3",
              isLeft && "sm:flex-row-reverse"
            )}
          >
            <span className={cn("eyebrow", a.text)}>{step.duration}</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-foreground">
            {step.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground text-pretty">
            {step.body}
          </p>

          {/* Deliverables */}
          <ul
            className={cn(
              "mt-4 flex flex-wrap gap-1.5",
              isLeft && "sm:justify-end"
            )}
          >
            {step.deliverables.map((d) => (
              <li
                key={d}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-medium text-muted-foreground",
                  a.border,
                  a.soft
                )}
              >
                <span className={cn("size-1 rounded-full", a.bg)} />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Desktop-spacer for the other side */}
      {isLeft ? (
        <div className="hidden sm:block sm:col-start-2" />
      ) : (
        <div className="hidden sm:block sm:col-start-1 sm:row-start-1" />
      )}

      {/* Node (always centered on the spine) */}
      <div
        className="absolute left-0 sm:left-1/2 top-5 -translate-x-0 sm:-translate-x-1/2 z-10"
        aria-hidden
      >
        <div
          className={cn(
            "relative flex size-14 items-center justify-center rounded-full bg-background border-2 shadow-[0_0_0_6px_var(--background)]",
            a.border
          )}
          style={{ boxShadow: `0 0 0 6px var(--background), 0 0 24px ${a.glow}` }}
        >
          <Icon className={cn("size-5", a.text)} />
          <span
            className={cn(
              "absolute -bottom-7 left-1/2 -translate-x-1/2 text-[0.65rem] eyebrow",
              a.text
            )}
          >
            {step.no}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default Process;
