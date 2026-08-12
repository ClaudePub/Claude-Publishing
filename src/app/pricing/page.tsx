import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { Pricing } from "@/components/site/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Pricing for individual authors, ghostwriting agencies, and publishing imprints. Per-edit and monthly plans.",
  alternates: {
    canonical: "https://claudepublishing.com/pricing",
  },
  openGraph: {
    title: "Pricing — Claude Publishing",
    description:
      "Pricing for individual authors, ghostwriting agencies, and publishing imprints. Per-edit and monthly plans.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * Pricing-related FAQ teaser. Each card links to /faq (the dedicated FAQ
 * route, to be wired up separately). Brief, honest answers — the full
 * answers live on the FAQ page.
 */
const FAQ_TEASERS = [
  {
    q: "What's included in the Author tier?",
    a: "Manuscript intake, the three-pass editorial review, AI-assisted comp-title analysis, KDP metadata setup, and the author dashboard. You pay per edit, no monthly fee.",
  },
  {
    q: "How does annual billing work?",
    a: "Agency and Imprint plans can be billed annually. You pay for ten months and receive twelve — we save the paperwork and pass the two-month difference back.",
  },
  {
    q: "Can I switch between tiers?",
    a: "Yes. Move up at any point in the billing cycle and we prorate the difference. Move down at the end of the current cycle.",
  },
  {
    q: "Do you offer custom pricing for larger publishers?",
    a: "The Imprint tier covers most catalogue workflows. For publishers with specific volume, residency, or integration requirements, request a consultation.",
  },
] as const;

/**
 * /pricing — the dedicated pricing route.
 *
 * Server component. Renders the shared SectionLayout chrome (header,
 * footer, loading screen, intake popup, scroll progress, cursor glow)
 * plus a page header (h1 "Pricing"), the Pricing section (3 tiers with
 * monthly/annual toggle and honest trust band), a 4-card FAQ teaser
 * linking to /faq, and a final CTA to /submit.
 *
 * Copy constraints:
 *  - One page h1 ("Pricing").
 *  - The Pricing component owns its own h2 ("Plans") with the three
 *    tier names as h3s.
 *  - The FAQ teaser uses one h2 + h3s per card.
 *  - No buzzwords, no em-dash aphorisms, no fabricated stats, no fake
 *    compliance claims.
 */
export default function PricingPage() {
  return (
    <SectionLayout>
      {/* ─── Page header ─────────────────────────────────────── */}
      <section
        aria-labelledby="pricing-page-title"
        className="relative bg-background pt-28 sm:pt-36 pb-12 sm:pb-16 paper-grain overflow-hidden"
      >
        <div
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
          aria-hidden
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h1
              id="pricing-page-title"
              className="font-display text-4xl sm:text-6xl font-medium leading-[1.05] tracking-tight text-foreground text-balance"
            >
              Pricing
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              Per-edit pricing for individual authors, and monthly plans
              for ghostwriting agencies and publishing imprints. The
              editorial cycle runs 6–10 weeks regardless of tier; cancel
              anytime.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Pricing tiers + toggle + honest trust band ─────── */}
      <Pricing />

      {/* ─── FAQ teaser ──────────────────────────────────────── */}
      <section
        aria-labelledby="pricing-faq-heading"
        className="relative bg-background py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="pricing-faq-heading"
              className="font-display text-2xl sm:text-4xl font-medium leading-tight tracking-tight text-foreground text-balance"
            >
              Questions about pricing.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              Four of the most common. The full list — editorial,
              distribution, partnership, and technology — lives on the
              FAQ page.
            </p>
          </div>

          <ul className="mt-10 grid sm:grid-cols-2 gap-4 sm:gap-5 list-none p-0">
            {FAQ_TEASERS.map((item) => (
              <li key={item.q}>
                <Link
                  href="/faq"
                  className="group flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-5 sm:p-6 hover:border-gold/30 hover:shadow-[0_18px_40px_-30px_rgba(27,27,27,0.2)] transition-all duration-300 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <h3 className="font-display text-base sm:text-lg font-medium leading-snug text-foreground">
                    {item.q}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                    {item.a}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-gold">
                    Read in the FAQ
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link
              href="/faq"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors min-h-[44px]"
            >
              See all FAQs
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ──────────────────────────────────────── */}
      <section
        aria-labelledby="submit-cta-title"
        className="relative bg-background py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2
            id="submit-cta-title"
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
