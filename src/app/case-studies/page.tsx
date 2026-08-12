import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { CaseStudies } from "@/components/site/case-studies";
import { Testimonials } from "@/components/site/testimonials";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "How Claude Publishing works with ghostwriting agencies to edit and publish books for Amazon KDP.",
  alternates: {
    canonical: "https://claudepublishing.com/case-studies",
  },
  openGraph: {
    title: "Case Studies — Claude Publishing",
    description:
      "How Claude Publishing works with ghostwriting agencies to edit and publish books for Amazon KDP.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /case-studies — a dedicated page for agency partnership write-ups.
 *
 * Server component. Renders the shared SectionLayout chrome (header,
 * footer, loading screen, intake popup, scroll progress, cursor glow)
 * plus a page header (h1), the CaseStudies section, the Testimonials
 * section as social proof, and a final CTA to /submit.
 */
export default function CaseStudiesPage() {
  return (
    <SectionLayout>
      {/* Page header — h1 */}
      <section
        aria-labelledby="case-studies-page-title"
        className="relative bg-background pt-28 sm:pt-36 pb-12 sm:pb-16 parchment-grain overflow-hidden"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow text-gold">Case Studies</span>
            <h1
              id="case-studies-page-title"
              className="mt-4 font-display text-4xl sm:text-6xl font-medium leading-[1.05] tracking-tight text-foreground text-balance"
            >
              How three agencies work with us.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              Each summary covers the challenge, what we did, and the result
              — with honest numbers. Where we can&apos;t measure something
              precisely, we say so.
            </p>
          </div>
        </div>
      </section>

      {/* Case studies first, then testimonials as social proof */}
      <CaseStudies />
      <Testimonials />

      {/* Bottom CTA */}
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
