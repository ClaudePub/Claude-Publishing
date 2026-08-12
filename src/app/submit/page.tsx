import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { ManuscriptSubmit } from "@/components/site/manuscript-submit";
import { Fleuron } from "@/components/site/fleuron";

export const metadata: Metadata = {
  title: "Submit a Manuscript",
  description:
    "Submit your manuscript for editorial review. We assess structure, voice, and market fit, then respond within two business days.",
  alternates: {
    canonical: "https://claudepublishing.com/submit",
  },
  openGraph: {
    title: "Submit a Manuscript — Claude Publishing",
    description:
      "Submit your manuscript for editorial review. We assess structure, voice, and market fit, then respond within two business days.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

// Honest FAQ teaser — three questions that map to the existing /faq page.
const FAQ_TEASERS: { q: string; a: string }[] = [
  {
    q: "How many editorial passes does each manuscript receive?",
    a: "Three signed passes: structural, line, and voice. The order is deliberate — structure first, line second, voice last.",
  },
  {
    q: "Will AI replace the editor's role in your process?",
    a: "No. AI handles comp-title research, readability scoring, and a first pass at metadata. The editorial judgement remains with our editors.",
  },
  {
    q: "How long does a typical edit take?",
    a: "Six to ten weeks for a 60,000–100,000-word manuscript. Shorter books are faster; revision rounds add time.",
  },
];

/**
 * /submit — the manuscript submission page.
 *
 * Server component. Renders the shared SectionLayout chrome (Header,
 * Footer, LoadingScreen, IntakePopup, CursorGlow, ScrollProgress,
 * BackToTop, StructuredData) plus a page header (h1), the
 * ManuscriptSubmit three-step wizard, a Fleuron divider, a short FAQ
 * teaser that links through to /faq, and a closing CTA pointing at the
 * pricing page (so an author who isn't ready to submit can compare
 * tiers).
 *
 * Copy constraints:
 *  - One page h1 ("Submit a manuscript").
 *  - The ManuscriptSubmit component owns its own h2 ("Tell us about
 *    your book."). The FAQ teaser uses h2; each question is an h3.
 *  - No `text-gradient-gold italic` use on this page.
 *  - No buzzwords, no em-dash aphorisms, no fabricated stats.
 */
export default function SubmitPage() {
  return (
    <SectionLayout>
      {/* ─── Page header ─────────────────────────────────────── */}
      <section
        aria-labelledby="submit-page-title"
        className="relative bg-background pt-28 sm:pt-36 pb-12 sm:pb-16 parchment-grain overflow-hidden"
      >
        <div
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
          aria-hidden
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow text-gold">Submission</span>
            <h1
              id="submit-page-title"
              className="mt-4 font-display text-4xl sm:text-6xl font-medium leading-[1.05] tracking-tight text-foreground text-balance"
            >
              Submit a manuscript
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              Three short steps. We read every submission and respond
              within two business days with structural notes, the
              recommended editorial tier, and a formal quote. You can
              attach the manuscript now if you like, or wait — we&apos;ll
              request it after the first read.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Three-step submission wizard ───────────────────── */}
      <ManuscriptSubmit />

      {/* ─── Ornamental divider ──────────────────────────────── */}
      <Fleuron variant="rule" />

      {/* ─── FAQ teaser ──────────────────────────────────────── */}
      <section
        aria-labelledby="submit-faq-heading"
        className="relative bg-background py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center mb-10">
            <span className="eyebrow text-gold">Before you submit</span>
            <h2
              id="submit-faq-heading"
              className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-foreground text-balance"
            >
              A few common questions.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
              Three quick answers below. The full set of eight questions
              lives on the FAQ page.
            </p>
          </div>

          <ul className="space-y-4 list-none p-0">
            {FAQ_TEASERS.map((item) => (
              <li
                key={item.q}
                className="rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <h3 className="font-display text-base sm:text-lg font-medium text-foreground text-pretty">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {item.a}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex justify-center">
            <Link
              href="/faq"
              className="group inline-flex items-center gap-1 text-sm font-medium text-gold hover:text-gold/80 transition-colors link-underline min-h-[44px]"
            >
              See all eight questions on the FAQ page
              <ChevronRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Closing CTA — pricing ──────────────────────────── */}
      <section
        aria-labelledby="submit-cta-title"
        className="relative bg-background pb-20 sm:pb-24 overflow-hidden"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2
            id="submit-cta-title"
            className="font-display text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-foreground text-balance"
          >
            Not ready to submit yet?
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            Compare the three editorial tiers — Editorial review, Full
            edit, Comprehensive — and what each one includes.
          </p>
          <Link
            href="/pricing"
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium text-foreground hover:border-gold/40 hover:bg-gold/[0.03] transition-colors min-h-[44px]"
          >
            See pricing &amp; tiers
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </SectionLayout>
  );
}
