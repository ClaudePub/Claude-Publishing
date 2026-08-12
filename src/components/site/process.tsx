"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  PenLine,
  ScanSearch,
  FileCheck2,
  Type,
  Sparkles,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Process — the editorial pipeline.
 *
 * Six honest stages from manuscript intake through to KDP publication.
 * Total elapsed time for a typical 60k–100k word manuscript is
 * 6–10 weeks: structural edit, line edit, voice pass, formatting,
 * and KDP upload. AI-assisted analysis (comp titles, readability
 * scoring, metadata generation) runs alongside the human editors;
 * every AI output is reviewed before it reaches the author.
 */

type Accent = "gold" | "mauve" | "sage";

interface Step {
  no: string;
  title: string;
  duration: string;
  icon: typeof PenLine;
  accent: Accent;
  body: string;
  deliverables: string[];
}

const STEPS: Step[] = [
  {
    no: "01",
    title: "Manuscript intake",
    duration: "Days 1–2",
    icon: PenLine,
    accent: "gold",
    body: "Authors and agencies submit manuscripts through the intake form. We verify the word count, confirm the genre classification, and assign the manuscript to an editor. You receive a tracking ID by email.",
    deliverables: ["Tracking ID", "Word count verified", "Editor assigned"],
  },
  {
    no: "02",
    title: "AI-assisted analysis",
    duration: "Days 3–5",
    icon: ScanSearch,
    accent: "mauve",
    body: "Models handle the parts that don't need a human: comparable-title research, readability scoring, and a first pass at metadata. An editor reviews every output before it goes anywhere near the manuscript.",
    deliverables: ["Comp titles list", "Readability score", "Draft metadata"],
  },
  {
    no: "03",
    title: "Structural edit",
    duration: "Weeks 1–3",
    icon: FileCheck2,
    accent: "sage",
    body: "Our editors review the manuscript for structure, pacing, and argument. Structural notes are written up and shared with the author before any line-level work begins — that's the order Claude Kendall codified in 1947, and it still works.",
    deliverables: ["Structural notes", "Author conversation", "Revised outline"],
  },
  {
    no: "04",
    title: "Line edit",
    duration: "Weeks 3–5",
    icon: Type,
    accent: "gold",
    body: "Sentence-level editing for clarity, rhythm, and consistency. Every change is tracked. The author sees the edited manuscript and accepts, rejects, or queries each edit.",
    deliverables: ["Tracked line edits", "Style sheet", "Author review"],
  },
  {
    no: "05",
    title: "Voice pass",
    duration: "Weeks 5–7",
    icon: Sparkles,
    accent: "mauve",
    body: "A final pass to make sure the author's voice is consistent throughout. This is the pass that catches the small drifts — a chapter that reads differently from the rest, a paragraph that has slipped out of register.",
    deliverables: ["Voice pass", "Consistency check", "Sign-off"],
  },
  {
    no: "06",
    title: "Production & KDP upload",
    duration: "Weeks 7–8",
    icon: Rocket,
    accent: "sage",
    body: "Formatting, final metadata, cover check, and publication through Amazon KDP. We send the author the live link and the dashboard entry to track placement in the first weeks after launch.",
    deliverables: ["Formatted manuscript", "KDP metadata", "Live listing"],
  },
];

const accentMap: Record<Accent, {
  text: string;
  bg: string;
  soft: string;
  border: string;
  glow: string;
}> = {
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
};

export function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 30%", "end 70%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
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
            <motion.h2
              id="process-heading"
              initial={mounted && !reduceMotion ? { opacity: 0, y: 16 } : false}
              whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              The editorial process.
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={mounted && !reduceMotion ? { opacity: 0, y: 16 } : false}
              whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              From manuscript to KDP, six stages, six to ten weeks for a
              typical book. Three human editorial passes — structural, line,
              voice — with AI-assisted analysis on comp titles, readability,
              and metadata. Every AI output is reviewed by an editor before
              it touches the manuscript.
            </motion.p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div
            className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-border"
            aria-hidden
          />
          {!reduceMotion && (
            <motion.div
              style={{ scaleY: spineScale, transformOrigin: "top" }}
              className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 -translate-x-1/2 sm:-translate-x-px w-px bg-gradient-to-b from-gold via-mauve to-sage"
              aria-hidden
            />
          )}

          <ol className="space-y-8 sm:space-y-12 list-none p-0">
            {STEPS.map((step, i) => (
              <StepRow key={step.no} step={step} index={i} />
            ))}
          </ol>
        </div>

        {/* Footer note */}
        <motion.div
          initial={mounted && !reduceMotion ? { opacity: 0, y: 16 } : false}
          whileInView={mounted && !reduceMotion ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6"
        >
          <div className="flex items-start gap-3">
            <FileCheck2 className="size-5 text-gold shrink-0 mt-0.5" />
            <div>
              <div className="font-display text-base font-medium text-foreground">
                Six to ten weeks, signed off in writing.
              </div>
              <div className="text-sm text-muted-foreground">
                Every manuscript receives three human editorial passes. Times
                vary with length and revision rounds.
              </div>
            </div>
          </div>
          <a
            href="/submit"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors whitespace-nowrap min-h-[44px]"
          >
            Submit a manuscript
            <Sparkles className="size-3.5 text-gold" aria-hidden />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function StepRow({ step, index }: { step: Step; index: number }) {
  const a = accentMap[step.accent];
  const Icon = step.icon;
  const isLeft = index % 2 === 0;
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLLIElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduceMotion) return;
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
      { threshold: 0.3 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [reduceMotion]);

  const shouldAnimate = mounted && !reduceMotion && visible;

  return (
    <motion.li
      ref={ref}
      initial={mounted && !reduceMotion ? { opacity: 0, y: 28 } : false}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative flex items-start gap-5 sm:gap-0 list-none",
        "sm:grid sm:grid-cols-2 sm:gap-12",
      )}
    >
      {/* Mobile + desktop-left card */}
      <div
        className={cn(
          "pl-12 sm:pl-0 sm:pr-12",
          isLeft ? "sm:col-start-1 sm:text-right" : "sm:col-start-2 sm:pl-12 sm:order-2",
        )}
      >
        <div
          className={cn(
            "group relative rounded-2xl border border-border bg-card p-6 sm:p-7 transition-all duration-500",
            "hover:shadow-[0_24px_50px_-30px_rgba(27,27,27,0.3)] hover:-translate-y-1",
            "hover:border-gold/30",
          )}
        >
          <div
            className={cn(
              "absolute -top-12 -right-12 sm:-right-16 size-32 rounded-full blur-2xl opacity-30 transition-opacity duration-500 group-hover:opacity-60",
              a.soft,
            )}
            aria-hidden
          />

          <div
            className={cn(
              "flex items-center gap-2.5 mb-3",
              isLeft && "sm:flex-row-reverse",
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

          <ul
            className={cn(
              "mt-4 flex flex-wrap gap-1.5 list-none p-0",
              isLeft && "sm:justify-end",
            )}
          >
            {step.deliverables.map((d) => (
              <li
                key={d}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-medium text-muted-foreground",
                  a.border,
                  a.soft,
                )}
              >
                <span className={cn("size-1 rounded-full", a.bg)} aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Desktop-spacer for the other side */}
      {isLeft ? (
        <div className="hidden sm:block sm:col-start-2" aria-hidden />
      ) : (
        <div className="hidden sm:block sm:col-start-1 sm:row-start-1" aria-hidden />
      )}

      {/* Node (always centered on the spine) */}
      <div
        className="absolute left-0 sm:left-1/2 top-5 -translate-x-0 sm:-translate-x-1/2 z-10"
        aria-hidden
      >
        <div
          className={cn(
            "relative flex size-14 items-center justify-center rounded-full bg-background border-2 shadow-[0_0_0_6px_var(--background)]",
            a.border,
          )}
          style={{ boxShadow: `0 0 0 6px var(--background), 0 0 24px ${a.glow}` }}
        >
          <Icon className={cn("size-5", a.text)} />
          <span
            className={cn(
              "absolute -bottom-7 left-1/2 -translate-x-1/2 text-[0.65rem] eyebrow",
              a.text,
            )}
          >
            {step.no}
          </span>
        </div>
      </div>
    </motion.li>
  );
}

export default Process;
