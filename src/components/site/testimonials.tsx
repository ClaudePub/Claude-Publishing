"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionIndex } from "@/components/site/section-index";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  org: string;
  stars: number;
  accent: "gold" | "mauve" | "sage";
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Claude Publishing transformed our agency's output. We went from shipping six titles a quarter to twenty-four — without sacrificing a single editorial standard. The AI-assisted manuscript analysis alone saved us forty hours per title.",
    author: "Lena Marchetti",
    role: "Director of Operations",
    org: "Pacific Ghostwriting",
    stars: 5,
    accent: "gold",
  },
  {
    quote:
      "The SEO description engine is extraordinary. Our first three launches all debuted in the Top 3 of their KDP categories. I've never seen a new imprint achieve that kind of placement — not in twenty years in this industry.",
    author: "David Okonkwo",
    role: "Senior Editor",
    org: "Emerald Ghostwriting",
    stars: 5,
    accent: "mauve",
  },
  {
    quote:
      "What impressed me most was the voice consistency scoring. Our authors have distinct, irreplaceable voices — and Claude's analysis proved the editorial process preserved them. That's the trust metric that matters.",
    author: "Sarah Whitfield",
    role: "Managing Partner",
    org: "Brooklyn Ghostwriting",
    stars: 5,
    accent: "sage",
  },
  {
    quote:
      "The bulk upload pipeline alone justified the partnership. We handle forty manuscripts a month — the intake, versioning and routing happen in minutes now. It's institutional infrastructure, not a tool.",
    author: "James Harada",
    role: "CTO",
    org: "Manhattan Literary",
    stars: 5,
    accent: "gold",
  },
  {
    quote:
      "We've worked with four publishing platforms before finding Claude. None of them understood that exclusive distribution through a single dominant channel is a strategy, not a limitation. This team does.",
    author: "Rosa Alvarez",
    role: "Agency Principal",
    org: "West Coast Scribes",
    stars: 5,
    accent: "mauve",
  },
];

const accentMap = {
  gold: { text: "text-gold", bg: "bg-gold/10", border: "border-gold/30" },
  mauve: { text: "text-mauve", bg: "bg-mauve/10", border: "border-mauve/30" },
  sage: { text: "text-sage", bg: "bg-sage/10", border: "border-sage/30" },
};

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const t = TESTIMONIALS[active];
  const a = accentMap[t.accent];

  const prev = useCallback(() => {
    setDirection(-1);
    setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);
  const next = useCallback(() => {
    setDirection(1);
    setActive((i) => (i + 1) % TESTIMONIALS.length);
  }, []);

  // Auto-advance every 6s
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      {/* Faint decorative gold line at the top of the section */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Editorial section index */}
      <div className="absolute top-28 right-5 sm:right-8 hidden sm:flex">
        <SectionIndex index={3} label="Testimonials" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance max-w-3xl"
          >
            Trusted by the houses that
            <span className="text-mauve italic"> shape the industry.</span>
          </motion.h2>
        </div>

        {/* Testimonial carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl border border-border bg-card p-8 sm:p-12 shadow-[0_20px_60px_-30px_rgba(27,27,27,0.15)] overflow-hidden"
            >
              {/* Thin gold border on left side */}
              <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gold" />

              {/* Subtle gradient background from gold/3% to transparent */}
              <div className="absolute inset-0 bg-gradient-to-r from-gold/[0.03] to-transparent pointer-events-none" />

              {/* Large decorative opening quotation mark in gold at top-left */}
              <span
                className="absolute top-3 left-5 sm:top-4 sm:left-7 text-gold/20 font-display text-[5rem] sm:text-[7rem] leading-none select-none pointer-events-none"
                aria-hidden
              >
                &ldquo;
              </span>

              {/* Large faded quote mark decoration (right) */}
              <Quote
                className={cn("absolute top-4 right-4 sm:top-6 sm:right-6 size-24 sm:size-32 opacity-[0.06]", a.text)}
                aria-hidden
              />

              {/* Stars — 5 gold stars with glow and rating text */}
              <div className="flex items-center gap-1.5 mb-5">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "size-5 transition-all duration-300",
                        i < t.stars
                          ? "fill-gold text-gold drop-shadow-[0_1px_6px_rgba(197,160,89,0.6)]"
                          : "fill-transparent text-border"
                      )}
                    />
                  ))}
                </div>
                <span className="text-gold font-display text-sm font-semibold tracking-wide">
                  5.0
                </span>
              </div>

              {/* Quote */}
              <blockquote className="relative text-lg sm:text-xl leading-relaxed text-foreground/90 font-display italic text-pretty">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="mt-8 flex items-center gap-4">
                <div
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full font-display text-lg font-semibold ring-2 shrink-0",
                    a.bg,
                    a.text,
                    a.border
                  )}
                >
                  {t.author
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{t.author}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-semibold text-gold uppercase tracking-wider">
                      <CheckCircle className="size-3" />
                      Verified Partner
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                  <span className="inline-flex items-center rounded-md bg-gold/8 px-2 py-0.5 text-[11px] font-medium text-gold/80 w-fit">
                    {t.org}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
            >
              <ChevronLeft className="size-4" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((tm, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    i === active
                      ? cn("size-2.5", accentMap[tm.accent].bg.replace("/10", ""))
                      : "size-1.5 bg-border"
                  )}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground/70 hover:text-foreground hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Agency logos strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          {[
            "Pacific Ghostwriting",
            "Emerald Ghostwriting",
            "Brooklyn Ghostwriting",
            "Manhattan Literary",
            "West Coast Scribes",
          ].map((name) => (
            <div
              key={name}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span className="size-1.5 rounded-full bg-gold/60" />
              {name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
