import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { BookShowcase } from "@/components/site/book-showcase";
import { RecommendationQuiz } from "@/components/site/recommendation-quiz";
import { Fleuron } from "@/components/site/fleuron";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Browse Claude Publishing's catalogue of literary fiction, memoir, and narrative nonfiction — all available on Amazon KDP.",
  alternates: {
    canonical: "https://claudepublishing.com/catalogue",
  },
  openGraph: {
    title: "Catalogue — Claude Publishing",
    description:
      "Browse Claude Publishing's catalogue of literary fiction, memoir, and narrative nonfiction — all available on Amazon KDP.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /catalogue — the dedicated catalogue page.
 *
 * Server component. Renders the shared SectionLayout chrome (Header,
 * Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress,
 * BackToTop) plus a page header (h1), the canonical BookShowcase
 * section (12 titles with synopsis, pull-quote, and catalogue
 * reference for each), a Fleuron divider, the RecommendationQuiz
 * (3-question book-matching), and a closing CTA to /submit.
 *
 * Copy constraints:
 *  - One page h1 ("Catalogue").
 *  - BookShowcase owns its own section h2 ("Catalogue" eyebrow + h2).
 *  - RecommendationQuiz owns its own section h2 ("Find your next read
 *    in three questions.").
 *  - Closing CTA is an h2.
 *  - Honest numbers: 12 showcase titles, 340 in the full catalogue.
 *  - No buzzwords, no em-dash aphorisms, no fabricated stats.
 */
export default function CataloguePage() {
  return (
    <SectionLayout>
      {/* ─── Page header ─────────────────────────────────────── */}
      <section
        aria-labelledby="catalogue-page-heading"
        className="relative bg-background pt-28 sm:pt-32 pb-8 sm:pb-12 overflow-hidden"
      >
        <div
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
          aria-hidden
        />
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <span className="eyebrow text-gold">Catalogue</span>
          <h1
            id="catalogue-page-heading"
            className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
          >
            Catalogue
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            Twelve titles from our 2024–2025 list, with synopsis,
            editorial pull-quote, and catalogue reference for each.
            The full catalogue of 340 titles is available on request.
            All titles are published through Amazon KDP.
          </p>
        </div>
      </section>

      {/* ─── Book showcase (12 titles, genre filter, detail modal) */}
      <BookShowcase />

      {/* ─── Ornamental divider */}
      <Fleuron variant="dot" />

      {/* ─── Recommendation quiz (3-question book matcher) */}
      <RecommendationQuiz />

      {/* ─── Closing CTA ────────────────────────────────────── */}
      <section
        aria-labelledby="catalogue-cta-heading"
        className="relative bg-background py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2
            id="catalogue-cta-heading"
            className="font-display text-2xl sm:text-4xl font-medium leading-tight tracking-tight text-foreground text-balance"
          >
            Looking for something specific?
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            Send us a manuscript and we&apos;ll match it to the right
            editorial lane. We read every submission and reply within
            two business days.
          </p>
          <Link
            href="/submit"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors min-h-[44px] shadow-[0_8px_24px_-8px_rgba(27,27,27,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Submit a manuscript
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </section>
    </SectionLayout>
  );
}
