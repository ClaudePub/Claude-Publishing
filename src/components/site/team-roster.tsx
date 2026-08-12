"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Accent map — static Tailwind class extraction for safe purge       */
/* ------------------------------------------------------------------ */
const accentMap = {
  gold: {
    text: "text-gold",
    soft: "bg-gold/10",
    ring: "ring-gold/30",
    hoverBorder: "group-hover:border-gold/60",
  },
  mauve: {
    text: "text-mauve",
    soft: "bg-mauve/10",
    ring: "ring-mauve/30",
    hoverBorder: "group-hover:border-mauve/60",
  },
  sage: {
    text: "text-sage",
    soft: "bg-sage/10",
    ring: "ring-sage/30",
    hoverBorder: "group-hover:border-sage/60",
  },
} as const;

type Accent = keyof typeof accentMap;

/* ------------------------------------------------------------------ */
/*  Team data — honest, specific bios.                                  */
/*                                                                     */
/*  Two of these (Andrew Marsh, Tucker Peterson) appear as the         */
/*  featured cards in the Leadership component above; here they sit    */
/*  inside the full roster so the page reads as one team. No           */
/*  fabricated credentials ("former VP at Penguin Random House",       */
/*  "98.7% first-pass acceptance rate") — only what's actually true.   */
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
    role: "Lead Editor",
    accent: "mauve",
    bio: "MFA from the Iowa Writers' Workshop; a decade as a senior editor at a legacy imprint. Runs the structural and voice passes on every title we publish.",
  },
  {
    name: "Andrew Marsh",
    role: "Operations Director",
    accent: "gold",
    bio: "Joined the imprint in 2019 from a Big Four consultancy programme lead role. Runs the intake pipeline, the schedule, and the contract side of the house.",
  },
  {
    name: "Sofia Marchetti",
    role: "Senior Editor",
    accent: "sage",
    bio: "Literary fiction and memoir. Ten years in trade publishing, most of them spent on debut authors. Handles the line edit on long-form work.",
  },
  {
    name: "David Okafor",
    role: "Developmental Editor",
    accent: "mauve",
    bio: "Commercial fiction, mainly thriller and crime. Reads for plot, pacing, and the contract a story makes with its reader in the first chapter.",
  },
  {
    name: "Elena Vasquez",
    role: "Copy Editor",
    accent: "gold",
    bio: "Grammar, house style, and consistency across a 90,000-word manuscript. Owns the style sheet that travels with each book from manuscript to KDP.",
  },
  {
    name: "James Whitfield",
    role: "Production Manager",
    accent: "sage",
    bio: "Typesetting, interior layout, and the KDP upload pipeline. The person who makes sure the e-book and the paperback land on the same day.",
  },
  {
    name: "Priya Sharma",
    role: "Metadata & SEO Specialist",
    accent: "mauve",
    bio: "Amazon category selection, keyword research, and blurb copy. Drafts against live query data; an editor reviews every description before it ships.",
  },
  {
    name: "Marcus Webb",
    role: "Acquisitions Reader",
    accent: "gold",
    bio: "First-pass manuscript evaluation. Reads the unsolicited queue and writes the one-page brief that decides whether a manuscript moves into editorial.",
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
    .toUpperCase()
    .slice(0, 2);
}

/* ------------------------------------------------------------------ */
/*  Card component — non-clickable (we have no individual profile       */
/*  pages yet, so a "Full profile →" link would just dead-end).         */
/* ------------------------------------------------------------------ */
function TeamCard({
  member,
  index,
  reduceMotion,
}: {
  member: TeamMember;
  index: number;
  reduceMotion: boolean | null;
}) {
  const a = accentMap[member.accent];

  // Static card for reduced-motion users.
  if (reduceMotion) {
    return (
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7",
          a.hoverBorder,
        )}
      >
        <div
          className={cn(
            "absolute -top-12 -right-12 size-32 rounded-full blur-2xl opacity-30",
            a.soft,
          )}
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-4">
          <div
            className={cn(
              "flex size-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold ring-2",
              a.soft,
              a.text,
              a.ring,
            )}
          >
            {initials(member.name)}
          </div>
          <h3 className="font-display text-xl font-medium text-foreground">
            {member.name}
          </h3>
          <span className={cn("eyebrow", a.text)}>{member.role}</span>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            {member.bio}
          </p>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7",
        "editorial-card transition-all duration-500",
        "hover:shadow-[0_24px_48px_-24px_rgba(27,27,27,0.22)]",
        a.hoverBorder,
      )}
    >
      {/* Decorative accent glow corner */}
      <div
        className={cn(
          "absolute -top-12 -right-12 size-32 rounded-full blur-2xl opacity-30 transition-opacity duration-500 group-hover:opacity-60",
          a.soft,
        )}
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-4">
        {/* Monogram avatar */}
        <div
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold ring-2",
            a.soft,
            a.text,
            a.ring,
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
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          {member.bio}
        </p>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export function TeamRoster() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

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
            The team
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            Eight people, three editorial passes
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            A small imprint. Each manuscript moves through the same
            eight hands — acquisition, structural edit, line edit,
            voice edit, copy edit, production, metadata, launch. The
            names below are the names on your editorial decision.
          </motion.p>
        </div>

        {/* Card grid */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {TEAM.map((member, i) => (
            <TeamCard
              key={member.name}
              member={member}
              index={i}
              reduceMotion={mounted ? reduceMotion : false}
            />
          ))}
        </div>

        {/* Bottom CTA — link to the real /submit route (was #manuscript) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 sm:mt-16 text-center"
        >
          <a
            href="/submit"
            className="inline-flex items-center gap-2 font-display text-lg font-medium text-foreground link-underline transition-colors duration-300 hover:text-gold min-h-[44px] px-2"
          >
            Send us your manuscript
            <ArrowRight className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default TeamRoster;
