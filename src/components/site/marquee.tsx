"use client";

import { motion } from "framer-motion";
import { PARTNERS } from "@/lib/books";

/**
 * Global Partnerships Marquee — a sleek, infinitely scrolling banner.
 * Represents the firm's 200+ institutional connections (Google, Meta,
 * Amazon, OpenAI, Anthropic/Claude, etc.). Monochrome + muted gold to
 * match the elegant theme.
 */
export function PartnershipsMarquee() {
  // Duplicate the list so the marquee can loop seamlessly at -50%.
  const loop = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="syndicate"
      aria-label="Global partnerships"
      className="relative border-y border-border bg-secondary/40 py-14 sm:py-16 overflow-hidden"
    >
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-9 sm:mb-10">
        <div className="flex flex-col items-center text-center gap-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            The Global Syndicate
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground text-balance"
          >
            Two hundred institutions. One editorial standard.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl text-sm sm:text-base text-muted-foreground text-pretty"
          >
            Our legal connections span the world&apos;s leading technology,
            distribution and publishing institutions — a syndicate assembled
            to give every Claude Publishing title its proper reach.
          </motion.p>
        </div>
      </div>

      {/* Marquee track */}
      <div className="marquee-pause relative">
        <div className="flex w-max animate-marquee">
          {loop.map((name, i) => (
            <PartnerBadge key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>

      {/* Quiet count line */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-10 flex items-center justify-center gap-3 text-xs text-muted-foreground">
        <span className="h-px w-10 bg-border" />
        <span className="eyebrow tracking-[0.3em]">
          200+ Verified Institutional Partners
        </span>
        <span className="h-px w-10 bg-border" />
      </div>
    </section>
  );
}

function PartnerBadge({ name }: { name: string }) {
  return (
    <div className="group flex items-center gap-3 px-8 sm:px-10">
      <span className="size-1.5 rounded-full bg-gold/60 group-hover:bg-gold transition-colors" />
      <span className="font-display text-lg sm:text-xl font-medium tracking-wide text-foreground/55 group-hover:text-foreground transition-colors duration-300 whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export default PartnershipsMarquee;
