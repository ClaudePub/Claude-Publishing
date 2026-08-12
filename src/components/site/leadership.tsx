"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Quote, Check, Briefcase, GraduationCap, BookOpen } from "lucide-react";
import { LEADERS } from "@/lib/books";
import { cn } from "@/lib/utils";

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    ring: "ring-gold/30",
    soft: "bg-gold/10",
    border: "border-gold/30",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve",
    ring: "ring-mauve/30",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    ring: "ring-sage/30",
    soft: "bg-sage/10",
    border: "border-sage/30",
  },
} as const;

const PILLARS = [
  {
    title: "Editorial Rigour",
    body: "Every manuscript passes through three editorial passes and a structural review before it earns the imprint.",
  },
  {
    title: "Voice Integrity",
    body: "Our lead writer sets the house voice — then protects each author's own against the pull of the algorithm.",
  },
  {
    title: "Institutional Trust",
    body: "Two hundred agency and platform partners route their most delicate manuscripts through our pipeline.",
  },
];

/* Map credential text to an appropriate icon */
function credentialIcon(text: string) {
  const lower = text.toLowerCase();
  if (lower.includes("mfa") || lower.includes("iowa") || lower.includes("workshop") || lower.includes("degree")) return GraduationCap;
  if (lower.includes("shipped") || lower.includes("titles") || lower.includes("notable") || lower.includes("bestseller")) return BookOpen;
  return Briefcase;
}

export function Leadership() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  // Parallax: avatars move slightly slower (translateY offsets)
  const avatarY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className="relative py-24 sm:py-32 parchment-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-gold"
            >
              Legacy &amp; Leadership
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              A house built on editorial standards
              <span className="text-mauve italic"> older than the algorithm.</span>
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
              Claude Publishing inherits the discipline of a century-old
              imprint and the velocity of a modern technology firm. Our
              leadership is the bridge between the two.
            </motion.p>
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-16 grid sm:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-background p-7 sm:p-8 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-gold" />
                <span className="eyebrow text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-medium text-foreground">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Leadership cards */}
        <div className="mt-16 sm:mt-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="eyebrow text-muted-foreground">The House</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {LEADERS.map((leader, i) => {
              const a = accentMap[leader.accent];
              return (
                <motion.article
                  key={leader.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-9 transition-all duration-500 hover:shadow-[0_30px_60px_-30px_rgba(27,27,27,0.25)] hover:-translate-y-1"
                >
                  {/* Accent corner */}
                  <div
                    className={cn(
                      "absolute -top-16 -right-16 size-40 rounded-full blur-2xl opacity-40 transition-opacity duration-500 group-hover:opacity-70",
                      a.soft
                    )}
                    aria-hidden
                  />

                  <div className="relative flex items-start gap-5">
                    {/* Monogram avatar with parallax */}
                    <motion.div
                      style={{ y: avatarY }}
                      className={cn(
                        "flex size-16 sm:size-20 shrink-0 items-center justify-center rounded-full font-display text-2xl sm:text-3xl font-semibold ring-2",
                        a.soft,
                        a.text,
                        a.ring
                      )}
                    >
                      {leader.initials}
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground">
                          {leader.name}
                        </h3>
                        <span className={cn("eyebrow", a.text)}>{leader.role}</span>
                      </div>
                      <p className="mt-1 text-xs italic text-muted-foreground">
                        {leader.tenure}
                      </p>
                    </div>

                    <Quote
                      className={cn("size-6 shrink-0 opacity-30", a.text)}
                      aria-hidden
                    />
                  </div>

                  <p className="relative mt-6 text-[15px] leading-relaxed text-foreground/80 text-pretty">
                    {leader.bio}
                  </p>

                  <ul className="relative mt-6 space-y-2.5 border-t border-border pt-5">
                    {leader.credentials.map((c) => {
                      const CIcon = credentialIcon(c);
                      return (
                        <li
                          key={c}
                          className="flex items-center gap-2.5 text-sm text-muted-foreground"
                        >
                          <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-md", a.soft)}>
                            <CIcon className={cn("size-3", a.text)} />
                          </span>
                          {c}
                        </li>
                      );
                    })}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Leadership;
