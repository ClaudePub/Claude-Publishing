"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Feather } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Hero — light, parchment-background opening section.
 *
 * Claude Publishing is the modern continuation of Claude Kendall & Co.,
 * the literary house founded in 1923. The hero therefore leads with
 * heritage and gets out of the way quickly: compact height (max 70svh),
 * honest copy, two CTAs, no particle canvas, no typewriter, no fake
 * authority strip.
 *
 * Design notes:
 *  - Light parchment (`bg-background`) by default; never dark.
 *  - Static radial gradient wash (gold/mauve/sage, low opacity) — no
 *    animation, no canvas, no shimmer. Replaced the previous 70-node
 *    particle field.
 *  - Single honest headline. The only `text-gradient-gold italic` use
 *    in any chrome component lives here, on the phrase "Kindle era".
 *  - Honours `prefers-reduced-motion`: when set, all Framer Motion
 *    entrance animations are skipped and content renders statically.
 */
export function Hero() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  // Avoid SSR/CSR mismatch on reduced-motion-driven class differences.
  useEffect(() => setMounted(true), []);

  // When reduced motion is requested, render a fully static tree —
  // no Framer Motion wrappers, no transforms.
  if (reduceMotion && mounted) {
    return <HeroStatic />;
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      {/* Static radial gradient wash — replaces the previous particle
          canvas. Purely decorative, no animation. */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(820px 460px at 50% -8%, rgba(197,160,89,0.14), transparent 65%)," +
            "radial-gradient(620px 420px at 88% 108%, rgba(168,154,205,0.10), transparent 60%)," +
            "radial-gradient(560px 380px at 8% 92%, rgba(147,168,151,0.09), transparent 60%)",
        }}
      />
      {/* Soft top hairline */}
      <div className="absolute top-8 sm:top-12 inset-x-0 h-px hairline-gold opacity-25" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center px-5 sm:px-8 pt-8 sm:pt-12 pb-14 sm:pb-16 text-center min-h-[70svh]">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center w-full"
        >
          {/* Heritage lineage badge — Claude Kendall & Co. → Claude Publishing.
              This is the hero's single eyebrow-like element. */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-3.5 py-1.5 text-xs text-foreground/80"
          >
            <Feather className="size-3.5 text-gold" aria-hidden="true" />
            <span className="font-medium tracking-wide">
              Continuation of{" "}
              <span className="italic font-display">Claude Kendall &amp; Co.</span>{" "}
              · Est. 1923
            </span>
          </motion.div>

          {/* Headline — honest, specific, 2 lines max. The single
              text-gradient-gold italic instance in these chrome components. */}
          <motion.h1
            id="hero-heading"
            variants={item}
            className="mt-6 font-display font-medium leading-[1.06] tracking-tight text-balance letterpress"
            style={{ fontSize: "clamp(2rem, 5.2vw, 4.2rem)" }}
          >
            An independent literary imprint,
            <br className="hidden sm:block" />{" "}
            editing books for the{" "}
            <span className="text-gradient-gold italic">Kindle era</span>.
          </motion.h1>

          {/* Subhead — 1–2 honest sentences. Mentions Kendall 1923,
              Amazon KDP, human editorial process with AI-assisted
              analysis, and the honest 6–10 week cycle. */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            The modern continuation of Claude Kendall &amp; Co., founded in
            1923. Every manuscript is read and edited by a person — with
            AI-assisted analysis on structure, market fit, and Amazon KDP
            readiness. Most books ship in six to ten weeks.
          </motion.p>

          {/* CTAs — no shimmer, subtle hover only. */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-col sm:flex-row items-center gap-3"
          >
            <Button
              asChild
              size="lg"
              className="group rounded-full bg-ink px-7 text-parchment hover:bg-ink/90 font-medium shadow-[0_10px_40px_-12px_rgba(27,27,27,0.5)] transition-transform hover:-translate-y-0.5"
            >
              <a href="/submit">
                Submit a manuscript
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 ml-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-ink/20 bg-secondary/40 text-foreground hover:bg-secondary hover:border-gold/40 font-medium"
            >
              <a href="/catalogue">
                <BookOpen className="size-4 mr-1.5" aria-hidden="true" />
                Browse the catalogue
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Static variant used when the user prefers reduced motion. Same content,
 * no Framer Motion wrappers, no transforms.
 */
function HeroStatic() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(820px 460px at 50% -8%, rgba(197,160,89,0.14), transparent 65%)," +
            "radial-gradient(620px 420px at 88% 108%, rgba(168,154,205,0.10), transparent 60%)," +
            "radial-gradient(560px 380px at 8% 92%, rgba(147,168,151,0.09), transparent 60%)",
        }}
      />
      <div className="absolute top-8 sm:top-12 inset-x-0 h-px hairline-gold opacity-25" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center px-5 sm:px-8 pt-8 sm:pt-12 pb-14 sm:pb-16 text-center min-h-[70svh]">
        <div className="flex flex-col items-center w-full">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-3.5 py-1.5 text-xs text-foreground/80">
            <Feather className="size-3.5 text-gold" aria-hidden="true" />
            <span className="font-medium tracking-wide">
              Continuation of{" "}
              <span className="italic font-display">Claude Kendall &amp; Co.</span>{" "}
              · Est. 1923
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 font-display font-medium leading-[1.06] tracking-tight text-balance letterpress"
            style={{ fontSize: "clamp(2rem, 5.2vw, 4.2rem)" }}
          >
            An independent literary imprint,
            <br className="hidden sm:block" />{" "}
            editing books for the{" "}
            <span className="text-gradient-gold italic">Kindle era</span>.
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            The modern continuation of Claude Kendall &amp; Co., founded in
            1923. Every manuscript is read and edited by a person — with
            AI-assisted analysis on structure, market fit, and Amazon KDP
            readiness. Most books ship in six to ten weeks.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-ink px-7 text-parchment hover:bg-ink/90 font-medium shadow-[0_10px_40px_-12px_rgba(27,27,27,0.5)]"
            >
              <a href="/submit">
                Submit a manuscript
                <ArrowRight className="size-4 ml-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-ink/20 bg-secondary/40 text-foreground hover:bg-secondary hover:border-gold/40 font-medium"
            >
              <a href="/catalogue">
                <BookOpen className="size-4 mr-1.5" aria-hidden="true" />
                Browse the catalogue
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
