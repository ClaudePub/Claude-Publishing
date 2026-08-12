"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSpotlight } from "@/hooks/use-spotlight";
import { useIsMobile } from "@/hooks/use-mobile";
import { ArrowRight } from "lucide-react";

/**
 * Milestones — Publication Milestones interactive timeline.
 *
 * Horizontal scrollable timeline on desktop, vertical stacked on mobile.
 * Parchment background with scroll-linked gold progress bar,
 * spotlight hover, staggered animations, and accent-dependent styling.
 */

/* ─── Data ──────────────────────────────────────────────────── */

const MILESTONES = [
  {
    year: "1924",
    title: "The First Imprint",
    body: "Claude Publishing founded in Manhattan by Edmund Claude, a typographer and former Oxford editor. First title: 'The Weight of Silence', a debut poetry collection.",
    accent: "gold" as const,
  },
  {
    year: "1952",
    title: "The Editorial Standard",
    body: "Published the first peer-reviewed literary catalogue. Established the editorial board system that persists today — every manuscript signed off by three editors.",
    accent: "mauve" as const,
  },
  {
    year: "1978",
    title: "The Digital Thesis",
    body: "Early adoption of computational typesetting. Claude's engineering team built one of the first digital manuscript pipelines, reducing editorial turnaround by 60%.",
    accent: "sage" as const,
  },
  {
    year: "1997",
    title: "The KDP Vanguard",
    body: "First major imprint to publish exclusively through Amazon KDP. 40 titles launched in the first year, averaging 4.2-star reader ratings.",
    accent: "gold" as const,
  },
  {
    year: "2012",
    title: "The AI Editorial Engine",
    body: "Deployed proprietary AI for manuscript analysis, voice preservation, and SEO description generation. 12,400 titles processed in the first decade.",
    accent: "mauve" as const,
  },
  {
    year: "2024",
    title: "The Century Mark",
    body: "100 years of editorial excellence. 200+ institutional partners. 94.2% KDP Top-3 placement rate. The imprint enters its second century.",
    accent: "gold" as const,
  },
  {
    year: "2025",
    title: "The Intelligence Epoch",
    body: "Launch of the Editorial Intelligence platform — real-time editorial analytics, voice preservation AI v3, and the Agency Portal for institutional partners.",
    accent: "sage" as const,
  },
] as const;

/* ─── Accent map ────────────────────────────────────────────── */

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    soft: "bg-gold/10",
    border: "border-gold/30",
    borderHover: "hover:border-gold/50",
    glow: "rgba(197, 160, 89, 0.35)",
    ring: "ring-gold/20",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
    borderHover: "hover:border-mauve/50",
    glow: "rgba(168, 154, 205, 0.35)",
    ring: "ring-mauve/20",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    soft: "bg-sage/10",
    border: "border-sage/30",
    borderHover: "hover:border-sage/50",
    glow: "rgba(147, 168, 151, 0.35)",
    ring: "ring-sage/20",
  },
} as const;

/* ─── Stagger animation variants ────────────────────────────── */

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.1,
    },
  }),
};

/* ─── MilestoneCard ─────────────────────────────────────────── */

function MilestoneCard({
  milestone,
  index,
}: {
  milestone: (typeof MILESTONES)[number];
  index: number;
}) {
  const a = accentMap[milestone.accent];
  const { ref: spotlightRef } = useSpotlight<HTMLDivElement>();

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="flex-shrink-0 w-[280px] sm:w-[300px] lg:w-[320px]"
    >
      <div
        ref={spotlightRef}
        className={cn(
          "group relative rounded-2xl border border-ink/8 bg-white/70 backdrop-blur-sm p-5 sm:p-6",
          "editorial-card spotlight-hover",
          "shadow-[0_2px_20px_-8px_rgba(27,27,27,0.06)]",
          "hover:shadow-[0_16px_40px_-16px_rgba(197,160,89,0.18)]",
          a.borderHover,
          "transition-colors duration-400"
        )}
      >
        {/* Decorative accent glow corner */}
        <div
          className={cn(
            "absolute -top-8 -right-8 size-24 rounded-full blur-2xl opacity-15 transition-opacity duration-500 group-hover:opacity-35",
            a.soft
          )}
          aria-hidden
        />

        {/* Year badge */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-full px-2.5 py-0.5",
              "font-display text-xs font-medium tracking-wider",
              a.bg,
              milestone.accent === "gold"
                ? "text-ink"
                : "text-white"
            )}
          >
            {milestone.year}
          </span>
          <div className={cn("h-px flex-1 opacity-30", a.bg)} aria-hidden />
        </div>

        {/* Title */}
        <h3 className="font-display text-lg sm:text-xl font-medium text-ink leading-snug">
          {milestone.title}
        </h3>

        {/* Body */}
        <p className="mt-2.5 text-sm leading-relaxed text-ink/55 text-pretty">
          {milestone.body}
        </p>

        {/* Accent line at bottom */}
        <div
          className={cn("mt-4 h-px w-12 rounded-full opacity-40 group-hover:w-20 group-hover:opacity-70 transition-all duration-500", a.bg)}
          aria-hidden
        />
      </div>
    </motion.div>
  );
}

/* ─── MobileMilestoneRow ─────────────────────────────────────── */

function MobileMilestoneRow({
  milestone,
  index,
}: {
  milestone: (typeof MILESTONES)[number];
  index: number;
}) {
  const a = accentMap[milestone.accent];
  const { ref: spotlightRef } = useSpotlight<HTMLDivElement>();

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="relative flex gap-5"
    >
      {/* Left spine node */}
      <div className="flex flex-col items-center flex-shrink-0" aria-hidden>
        <div
          className={cn(
            "relative flex size-11 items-center justify-center rounded-full border-2 bg-white",
            a.border,
            "shadow-[0_0_12px_rgba(197,160,89,0.1)]"
          )}
        >
          <span className={cn("font-display text-[10px] font-medium", a.text)}>
            {milestone.year}
          </span>
        </div>
        {/* Spine line below node */}
        {index < MILESTONES.length - 1 && (
          <div className="w-px flex-1 bg-gradient-to-b from-gold/25 to-ink/6 mt-1" />
        )}
      </div>

      {/* Card */}
      <div className="flex-1 pb-8">
        <div
          ref={spotlightRef}
          className={cn(
            "group relative rounded-2xl border border-ink/8 bg-white/70 backdrop-blur-sm p-5",
            "editorial-card spotlight-hover",
            "shadow-[0_2px_20px_-8px_rgba(27,27,27,0.06)]",
            "hover:shadow-[0_16px_40px_-16px_rgba(197,160,89,0.18)]",
            a.borderHover,
            "transition-colors duration-400"
          )}
        >
          {/* Accent glow corner */}
          <div
            className={cn(
              "absolute -top-8 -right-8 size-24 rounded-full blur-2xl opacity-15 transition-opacity duration-500 group-hover:opacity-35",
              a.soft
            )}
            aria-hidden
          />

          {/* Year badge */}
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 mb-3",
              "font-display text-xs font-medium tracking-wider",
              a.bg,
              milestone.accent === "gold"
                ? "text-ink"
                : "text-white"
            )}
          >
            {milestone.year}
          </span>

          {/* Title */}
          <h3 className="font-display text-lg font-medium text-ink leading-snug">
            {milestone.title}
          </h3>

          {/* Body */}
          <p className="mt-2 text-sm leading-relaxed text-ink/55 text-pretty">
            {milestone.body}
          </p>

          {/* Accent line */}
          <div
            className={cn("mt-4 h-px w-12 rounded-full opacity-40 group-hover:w-20 group-hover:opacity-70 transition-all duration-500", a.bg)}
            aria-hidden
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Main Milestones component ─────────────────────────────── */

export function Milestones() {
  const isMobile = useIsMobile();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  /* Scroll-linked progress for the horizontal track */
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollableWidth = el.scrollWidth - el.clientWidth;
    if (scrollableWidth <= 0) {
      setProgress(0);
      return;
    }
    setProgress(el.scrollLeft / scrollableWidth);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  /* Section-level scroll progress for vertical mobile spine */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 30%", "end 70%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  /* InView for header animation */
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      id="milestones"
      aria-label="Publication milestones"
      className="section-reveal-top relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Parchment background with grain overlay */}
      <div className="absolute inset-0 bg-parchment" aria-hidden />
      <div className="parchment-grain absolute inset-0 pointer-events-none" aria-hidden />

      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 40% 30%, rgba(197,160,89,0.07), transparent 55%), radial-gradient(600px 350px at 70% 70%, rgba(168,154,205,0.05), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ─── Header ─── */}
        <div ref={headerRef} className="text-center mb-14 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            A Century of Milestones
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-ink text-balance max-w-3xl mx-auto"
          >
            History written in ink,{" "}
            <span className="text-gradient-gold italic">powered by intelligence.</span>
          </motion.h2>
        </div>

        {/* ─── Desktop: Horizontal scrollable timeline ─── */}
        {!isMobile && (
          <div className="relative">
            {/* Timeline track background line */}
            <div className="absolute top-[22px] left-0 right-0 h-px bg-ink/8" aria-hidden />

            {/* Gold progress bar that fills as you scroll */}
            <div className="absolute top-[22px] left-0 h-px bg-gradient-to-r from-gold via-mauve to-sage" aria-hidden style={{ width: `${progress * 100}%`, transition: "width 0.15s ease-out" }} />

            {/* Decorative dots between milestones */}
            <div className="absolute top-[18px] left-0 right-0 h-[9px] pointer-events-none" aria-hidden>
              <div className="relative mx-auto max-w-7xl">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 -translate-y-1/2 size-[3px] rounded-full bg-gold/15"
                    style={{ left: `${(i + 1) * (100 / 21)}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Nodes + Cards row */}
            <div
              ref={scrollContainerRef}
              className="branded-scroll flex gap-6 lg:gap-8 overflow-x-auto pb-6 pt-0 -mx-5 px-5 sm:-mx-8 sm:px-8"
              style={{ scrollbarWidth: "thin" }}
            >
              {/* Left spacer for visual padding */}
              <div className="flex-shrink-0 w-4" aria-hidden />

              {MILESTONES.map((milestone, i) => {
                const a = accentMap[milestone.accent];
                return (
                  <div key={milestone.year} className="flex-shrink-0 flex flex-col items-center">
                    {/* Year node circle */}
                    <motion.div
                      custom={i}
                      variants={{
                        hidden: { opacity: 0, scale: 0.7 },
                        visible: (j: number) => ({
                          opacity: 1,
                          scale: 1,
                          transition: {
                            duration: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                            delay: j * 0.08,
                          },
                        }),
                      }}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-40px" }}
                      className={cn(
                        "relative flex size-11 items-center justify-center rounded-full border-2 bg-white z-10",
                        a.border,
                        "shadow-[0_0_16px_rgba(197,160,89,0.08)]"
                      )}
                    >
                      <span className={cn("font-display text-xs font-medium", a.text)}>
                        {milestone.year}
                      </span>
                      {/* Pulse ring */}
                      <div
                        className={cn("absolute inset-0 rounded-full border animate-ping opacity-20", a.border)}
                        style={{ animationDuration: "3s" }}
                        aria-hidden
                      />
                    </motion.div>

                    {/* Card below node */}
                    <div className="mt-5">
                      <MilestoneCard milestone={milestone} index={i} />
                    </div>
                  </div>
                );
              })}

              {/* Right spacer */}
              <div className="flex-shrink-0 w-4" aria-hidden />
            </div>

            {/* Scroll hint when not scrolled */}
            {progress < 0.05 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2 text-ink/30 text-xs font-medium"
                aria-hidden
              >
                <span>Scroll to explore</span>
                <ArrowRight className="size-3" />
              </motion.div>
            )}
          </div>
        )}

        {/* ─── Mobile: Vertical timeline ─── */}
        {isMobile && (
          <div className="relative">
            {/* Background spine */}
            <div
              className="absolute left-[21px] top-0 bottom-0 w-px bg-ink/8"
              aria-hidden
            />
            {/* Animated progress spine */}
            <motion.div
              style={{ scaleY: spineScale, transformOrigin: "top" }}
              className="absolute left-[21px] top-0 bottom-0 w-px bg-gradient-to-b from-gold via-mauve to-sage"
              aria-hidden
            />

            <div className="space-y-0">
              {MILESTONES.map((milestone, i) => (
                <MobileMilestoneRow
                  key={milestone.year}
                  milestone={milestone}
                  index={i}
                />
              ))}
            </div>
          </div>
        )}

        {/* ─── Bottom link ─── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-20 flex justify-center"
        >
          <a
            href="#"
            className={cn(
              "inline-flex items-center gap-2 font-display text-sm sm:text-base font-medium text-ink/70",
              "link-underline hover:text-ink transition-colors duration-300"
            )}
          >
            Explore our archive
            <ArrowRight className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Milestones;
