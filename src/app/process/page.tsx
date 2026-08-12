import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { Process } from "@/components/site/process";
import { ManuscriptEstimator } from "@/components/site/manuscript-estimator";
import { Fleuron } from "@/components/site/fleuron";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Claude Publishing's editorial process — a three-pass protocol from structural edit to KDP publication.",
  alternates: {
    canonical: "https://claudepublishing.com/process",
  },
  openGraph: {
    title: "Process — Claude Publishing",
    description:
      "Claude Publishing's editorial process — a three-pass protocol from structural edit to KDP publication.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /process — the editorial process page.
 *
 * Server component. Renders the shared SectionLayout chrome (Header,
 * Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress,
 * BackToTop, StructuredData) plus a page header (h1), the Process
 * section (six honest stages over six to ten weeks), the
 * ManuscriptEstimator (honest pricing + timeline), and a closing CTA
 * linking to /submit.
 *
 * Copy constraints:
 *  - One page h1 ("How we edit").
 *  - The Process and ManuscriptEstimator components own their own h2s
 *    ("The editorial process." and "Estimate your edit.").
 *  - No `text-gradient-gold italic` use on this page (the budget stays
 *    available for other pages' single permitted use).
 *  - No buzzwords, no em-dash aphorisms, no fabricated stats.
 */
export default function ProcessPage() {
  return (
    <SectionLayout>
      {/* ─── Page header ─────────────────────────────────────── */}
      <section
        aria-labelledby="process-page-title"
        className="relative bg-background pt-28 sm:pt-36 pb-12 sm:pb-16 parchment-grain overflow-hidden"
      >
        <div
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
          aria-hidden
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow text-gold">Process</span>
            <h1
              id="process-page-title"
              className="mt-4 font-display text-4xl sm:text-6xl font-medium leading-[1.05] tracking-tight text-foreground text-balance"
            >
              How we edit.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              Six stages from manuscript intake through to KDP publication.
              Three human editorial passes — structural, line, voice — with
              AI-assisted analysis on comp titles, readability, and
              metadata. A typical 60,000–100,000-word manuscript takes six
              to ten weeks end to end.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Editorial process timeline ─────────────────────── */}
      <Process />

      {/* ─── Honest pricing & timeline calculator ───────────── */}
      <ManuscriptEstimator />

      {/* ─── Ornamental divider ──────────────────────────────── */}
      <Fleuron variant="rule" />

      {/* ─── Closing CTA ─────────────────────────────────────── */}
      <section
        aria-labelledby="process-cta-title"
        className="relative bg-background py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2
            id="process-cta-title"
            className="font-display text-2xl sm:text-4xl font-medium leading-tight tracking-tight text-foreground text-balance"
          >
            Tell us what you&apos;re working on.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            We read every submission and reply within two business days.
          </p>
          <Link
            href="/submit"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors min-h-[44px] shadow-[0_8px_24px_-8px_rgba(27,27,27,0.35)]"
          >
            Submit a manuscript
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </SectionLayout>
  );
}
