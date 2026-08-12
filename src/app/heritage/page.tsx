import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { HeritageLineage } from "@/components/site/heritage-lineage";
import { Fleuron } from "@/components/site/fleuron";

export const metadata: Metadata = {
  title: "Heritage",
  description:
    "The history of Claude Publishing — a digital-native continuation of Claude Kendall & Co., founded in 1923.",
  alternates: {
    canonical: "https://claudepublishing.com/heritage",
  },
  openGraph: {
    title: "Heritage — Claude Publishing",
    description:
      "The history of Claude Publishing — a digital-native continuation of Claude Kendall & Co., founded in 1923.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /heritage — the heritage page.
 *
 * Server component. Renders the shared SectionLayout chrome (Header,
 * Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress,
 * BackToTop) plus a page header, the canonical HeritageLineage
 * timeline, an ornamental fleuron divider, and a closing CTA linking
 * to the manuscript submission route.
 *
 * Copy constraints:
 *  - The single permitted `text-gradient-gold italic` use on the page
 *    is consumed by HeritageLineage (the phrase "editorial work" in
 *    the section heading). The page h1 below is plain.
 *  - No buzzwords, no em-dash aphorisms, no fabricated stats.
 */
export default function HeritagePage() {
  return (
    <SectionLayout>
      {/* ─── Page header ─────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 pt-28 sm:pt-32 pb-16">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-foreground text-balance">
          Our history
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
          Claude Publishing is the digital-native continuation of Claude
          Kendall &amp; Co., a literary publishing house founded in New York
          in 1923. The predecessor firm closed in 2010; the modern imprint
          launched in 2021 under Andrew Marsh, who had acquired the Kendall
          archive and editorial protocols two years earlier.
        </p>
      </section>

      {/* ─── Canonical timeline ──────────────────────────────── */}
      <HeritageLineage />

      {/* ─── Ornamental divider ──────────────────────────────── */}
      <Fleuron variant="rule" />

      {/* ─── Closing CTA ─────────────────────────────────────── */}
      <section
        aria-labelledby="heritage-cta-heading"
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
                id="heritage-cta-heading"
                className="font-display text-2xl sm:text-3xl font-medium leading-snug tracking-tight text-foreground text-balance"
              >
                Submit a manuscript for editorial review.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
                Authors and agencies may submit a manuscript for the same
                three-pass editorial review described above. We respond
                within two business days.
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
