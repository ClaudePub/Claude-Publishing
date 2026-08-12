import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { Leadership } from "@/components/site/leadership";
import { TeamRoster } from "@/components/site/team-roster";
import { FounderQuote } from "@/components/site/founder-quote";
import { EditorsLetter } from "@/components/site/editors-letter";
import { Fleuron } from "@/components/site/fleuron";

export const metadata: Metadata = {
  title: "Editors",
  description: "The editors and team behind Claude Publishing.",
  alternates: {
    canonical: "https://claudepublishing.com/leadership",
  },
  openGraph: {
    title: "Editors — Claude Publishing",
    description: "The editors and team behind Claude Publishing.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /leadership — the editors & team page.
 *
 * Server component. Renders the shared SectionLayout chrome (Header,
 * Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress,
 * BackToTop) plus a page header (h1), the canonical Leadership +
 * TeamRoster + FounderQuote + EditorsLetter components, and a closing
 * CTA linking to /submit.
 *
 * Copy constraints:
 *  - One page h1 ("The editors").
 *  - Each child component owns its own h2 ("Who edits your book",
 *    "Eight people, three editorial passes", the FounderQuote eyebrow,
 *    and "From the editor").
 *  - No buzzwords, no em-dash aphorisms, no fabricated stats.
 */
export default function LeadershipPage() {
  return (
    <SectionLayout>
      {/* ─── Page header ─────────────────────────────────────── */}
      <section
        aria-labelledby="leadership-page-heading"
        className="mx-auto max-w-5xl px-5 sm:px-8 pt-28 sm:pt-32 pb-16"
      >
        <h1
          id="leadership-page-heading"
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
        >
          The editors
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
          Andrew Marsh runs operations; Tucker Peterson leads the
          editorial pass on every title. Six more editors, copy
          editors, and production staff run each manuscript from
          intake through to its KDP launch.
        </p>
      </section>

      {/* ─── Leadership (two featured editors + three-pass overview) */}
      <Leadership />

      {/* ─── Full eight-person roster */}
      <TeamRoster />

      {/* ─── Andrew Marsh pull-quote band */}
      <FounderQuote />

      {/* ─── Tucker Peterson's letter */}
      <EditorsLetter />

      {/* ─── Ornamental divider ──────────────────────────────── */}
      <Fleuron variant="rule" />

      {/* ─── Closing CTA ─────────────────────────────────────── */}
      <section
        aria-labelledby="leadership-cta-heading"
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
                id="leadership-cta-heading"
                className="font-display text-2xl sm:text-3xl font-medium leading-snug tracking-tight text-foreground text-balance"
              >
                Send a manuscript to the editors above.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
                Authors and agencies may submit a manuscript for the
                three-pass editorial review described on this page. We
                read every submission and respond within two business
                days.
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
