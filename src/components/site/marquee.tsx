"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TECHNOLOGIES } from "@/lib/books";

/**
 * Tools Marquee — an honest, infinitely scrolling banner showing the
 * platforms and models we build on. NOT "partners" (we haven't been
 * endorsed by these companies) — these are the tools in our pipeline.
 */
export function PartnershipsMarquee() {
  const reduce = useReducedMotion();
  // Duplicate so the marquee can loop seamlessly at -50%.
  const loop = [...TECHNOLOGIES, ...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <section
      aria-label="Tools we build on"
      className="relative border-y border-border bg-secondary/40 py-12 sm:py-14 overflow-hidden"
    >
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="mx-auto max-w-5xl px-5 sm:px-8 mb-8">
        <div className="flex flex-col items-center text-center gap-2">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground"
          >
            Tools we build on
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="max-w-md text-sm text-muted-foreground"
          >
            The platforms and AI models in our editorial pipeline.
          </motion.p>
        </div>
      </div>

      {/* Marquee track */}
      <div className="marquee-pause relative" aria-hidden={reduce ? true : undefined}>
        {reduce ? (
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5">
            {TECHNOLOGIES.map((name) => (
              <ToolBadge key={name} name={name} />
            ))}
          </div>
        ) : (
          <div className="flex w-max animate-marquee">
            {loop.map((name, i) => (
              <ToolBadge key={`t-${name}-${i}`} name={name} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ToolBadge({ name }: { name: string }) {
  return (
    <div className="group flex items-center gap-3 px-7 sm:px-9">
      <span className="size-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
      <span className="font-display text-base sm:text-lg font-medium tracking-wide text-foreground/50 group-hover:text-foreground transition-colors duration-300 whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export default PartnershipsMarquee;
