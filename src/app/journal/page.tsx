import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { Journal } from "@/components/site/journal";
import { AwardsPress } from "@/components/site/awards-press";
import { Fleuron } from "@/components/site/fleuron";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Editorial notes and craft articles from Claude Publishing's editors.",
  alternates: {
    canonical: "https://claudepublishing.com/journal",
  },
  openGraph: {
    title: "Journal — Claude Publishing",
    description:
      "Editorial notes and craft articles from Claude Publishing's editors.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /journal — the editorial notes page.
 *
 * Server component. Renders the shared SectionLayout chrome (Header,
 * Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress,
 * BackToTop, StructuredData) plus a page header (h1), the canonical
 * Journal section (four honest editorial pieces), a Fleuron divider,
 * the AwardsPress section (honest "Recognition" + press contact),
 * and a closing CTA linking to /submit.
 *
 * Copy constraints:
 *  - One page h1 ("Editorial notes").
 *  - Each child component owns its own h2 (Journal "From the
 *    journal"; AwardsPress "What we're proud of"; closing CTA
 *    "Read a manuscript the way our editors do.").
 *  - The single `text-gradient-gold italic` use on the page lives
 *    inside AwardsPress (on the phrase "proud of"). The page h1 and
 *    the Journal section heading are plain foreground.
 *  - No buzzwords, no em-dash aphorisms, no fabricated stats, no
 *    fabricated press quotes.
 */
export default function JournalPage() {
  return (
    <SectionLayout>
      {/* ─── Page header ─────────────────────────────────────── */}
      <section
        aria-labelledby="journal-page-heading"
        className="mx-auto max-w-5xl px-5 sm:px-8 pt-28 sm:pt-32 pb-16"
      >
        <h1
          id="journal-page-heading"
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
        >
          Editorial notes
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
          Short pieces from the editors on craft, process, and the
          tools we use in the manuscript pipeline. Below the notes,
          a short honest record of what the imprint has done so far.
        </p>
      </section>

      {/* ─── Journal (four honest editorial articles) ────────── */}
      <Journal />

      {/* ─── Ornamental divider ──────────────────────────────── */}
      <Fleuron variant="rule" />

      {/* ─── Recognition + press contact ─────────────────────── */}
      <AwardsPress />

      {/* ─── Closing CTA ─────────────────────────────────────── */}
      <section
        aria-labelledby="journal-cta-heading"
        className="mx-auto max-w-5xl px-5 sm:px-8 py-20 sm:py-24"
      >
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-8 sm:p-12">
          <div
            className="absolute -top-20 -right-20 size-56 rounded-full bg-gold/10 blur-3xl pointer-events-none"
            aria-hidden
          />
          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="max-w-xl">
              <h2
                id="journal-cta-heading"
                className="font-display text-2xl sm:text-3xl font-medium leading-snug tracking-tight text-foreground text-balance"
              >
                Read a manuscript the way our editors do.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
                Authors and agencies may submit a manuscript for the
                three-pass editorial review described in the journal
                above. We read every submission and respond within
                two business days.
              </p>
            </div>
            <Link
              href="/submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors min-h-[44px] self-start sm:self-auto"
            >
              Submit a manuscript
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </section>
    </SectionLayout>
  );
}
