"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Accent map — static Tailwind class extraction for safe purge       */
/* ------------------------------------------------------------------ */
const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold",
    soft: "bg-gold/10",
    border: "border-gold/30",
    ring: "ring-gold/30",
    hoverBorder: "group-hover:border-gold/60",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve",
    soft: "bg-mauve/10",
    border: "border-mauve/30",
    ring: "ring-mauve/30",
    hoverBorder: "group-hover:border-mauve/60",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage",
    soft: "bg-sage/10",
    border: "border-sage/30",
    ring: "ring-sage/30",
    hoverBorder: "group-hover:border-sage/60",
  },
} as const;

type Accent = keyof typeof accentMap;

/* ------------------------------------------------------------------ */
/*  Team data                                                          */
/* ------------------------------------------------------------------ */
interface TeamMember {
  name: string;
  role: string;
  accent: Accent;
  bio: string;
}

const TEAM: TeamMember[] = [
  {
    name: "Tucker Peterson",
    role: "Lead Writer",
    accent: "mauve",
    bio: "MFA Iowa Writers' Workshop. 3× NYT Notable. Former senior editor at a legacy imprint.",
  },
  {
    name: "Andrew Chen",
    role: "Programme Director",
    accent: "gold",
    bio: "15 years publishing operations. Former VP at Penguin Random House digital.",
  },
  {
    name: "Sophia Marchetti",
    role: "Senior Editor",
    accent: "sage",
    bio: "Princeton literature PhD. Specializes in literary fiction and narrative non-fiction.",
  },
  {
    name: "David Okafor",
    role: "AI Editorial Engine",
    accent: "mauve",
    bio: "ML engineer turned editor. Architected the SEO Description Engine and voice-preservation models.",
  },
  {
    name: "Elena Vasquez",
    role: "KDP Operations",
    accent: "gold",
    bio: "200+ successful KDP launches. Amazon certified partner since 2019.",
  },
  {
    name: "James Whitfield",
    role: "Developmental Edit",
    accent: "sage",
    bio: "Former editor at The Atlantic. 12 years shaping debut novels into bestsellers.",
  },
  {
    name: "Priya Sharma",
    role: "Rights & Distribution",
    accent: "mauve",
    bio: "International rights specialist. 40+ territory deals across 12 languages.",
  },
  {
    name: "Marcus Webb",
    role: "Quality Assurance",
    accent: "gold",
    bio: "Copy-editing precision at scale. 98.7% first-pass acceptance rate across 12,400 titles.",
  },
];

/* ------------------------------------------------------------------ */
/*  Helper — extract initials                                          */
/* ------------------------------------------------------------------ */
function initials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/* ------------------------------------------------------------------ */
/*  Card component                                                     */
/* ------------------------------------------------------------------ */
function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const [hovered, setHovered] = useState(false);
  const a = accentMap[member.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7",
        "editorial-card transition-all duration-500",
        "hover:shadow-[0_24px_48px_-24px_rgba(27,27,27,0.22)]",
        a.hoverBorder
      )}
    >
      {/* Decorative accent glow corner */}
      <div
        className={cn(
          "absolute -top-12 -right-12 size-32 rounded-full blur-2xl opacity-30 transition-opacity duration-500 group-hover:opacity-60",
          a.soft
        )}
        aria-hidden="true"
      />

      {/* Default content */}
      <motion.div
        animate={{ opacity: hovered ? 0 : 1, y: hovered ? -8 : 0 }}
        transition={{ duration: 0.3 }}
        className="relative flex flex-col gap-4"
      >
        {/* Monogram avatar */}
        <div
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold ring-2",
            a.soft,
            a.text,
            a.ring
          )}
        >
          {initials(member.name)}
        </div>

        {/* Name */}
        <h3 className="font-display text-xl font-medium text-foreground transition-colors duration-300 group-hover:text-gold">
          {member.name}
        </h3>

        {/* Role */}
        <span className={cn("eyebrow", a.text)}>{member.role}</span>

        {/* Bio */}
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 text-pretty">
          {member.bio}
        </p>
      </motion.div>

      {/* Hover overlay — "Full profile →" */}
      <motion.div
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 12 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-card/95 backdrop-blur-sm p-6"
        style={{ pointerEvents: hovered ? "auto" : "none" }}
      >
        <div
          className={cn(
            "flex size-14 items-center justify-center rounded-full font-display text-xl font-semibold ring-2",
            a.soft,
            a.text,
            a.ring
          )}
        >
          {initials(member.name)}
        </div>
        <span className="font-display text-lg font-medium text-foreground">
          {member.name}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-medium link-underline cursor-pointer",
            a.text
          )}
        >
          Full profile
          <ArrowRight className="size-3.5" />
        </span>
      </motion.div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export function TeamRoster() {
  return (
    <section
      id="team"
      aria-label="Editorial team"
      className="relative py-24 sm:py-32 parchment-grain section-reveal-top"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            The Imprint
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            Editorial minds,{" "}
            <span className="text-gradient-gold italic">not algorithms.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Every manuscript that bears our imprint has been shaped by human
            expertise — writers, editors, and strategists whose instincts no
            model can replicate. Meet the minds behind the margin notes.
          </motion.p>
        </div>

        {/* Card grid */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {TEAM.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 sm:mt-16 text-center"
        >
          <a
            href="#manuscript"
            className="inline-flex items-center gap-2 font-display text-lg font-medium text-foreground link-underline transition-colors duration-300 hover:text-gold"
          >
            Join the imprint
            <ArrowRight className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default TeamRoster;
