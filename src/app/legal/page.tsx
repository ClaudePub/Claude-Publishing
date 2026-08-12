import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { SectionLayout } from "@/components/site/section-layout";
import { Fleuron } from "@/components/site/fleuron";

export const metadata: Metadata = {
  title: "Legal",
  description: "Legal information and disclaimers for Claude Publishing.",
  alternates: {
    canonical: "https://claudepublishing.com/legal",
  },
  openGraph: {
    title: "Legal — Claude Publishing",
    description: "Legal information and disclaimers for Claude Publishing.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

interface LegalSection {
  id: string;
  heading: string;
  body: string;
}

const SECTIONS: LegalSection[] = [
  {
    id: "about-this-site",
    heading: "About this site",
    body: "Claude Publishing is an independent digital imprint. This website is a portfolio demonstration of our editorial process and catalogue.",
  },
  {
    id: "trademarks",
    heading: "Trademarks",
    body: "Amazon KDP, OpenRouter, DeepSeek, Claude, and GPT-4o are trademarks of their respective owners. Claude Publishing is not affiliated with or endorsed by these companies.",
  },
  {
    id: "books",
    heading: "Books",
    body: "The books in our catalogue are fictional works created for demonstration. Author names, titles, and reviews are illustrative.",
  },
  {
    id: "privacy",
    heading: "Privacy",
    body: "Manuscript submissions and contact form data are stored securely and used only for editorial communication. We do not sell or share your data. Request deletion at any time.",
  },
  {
    id: "contact",
    heading: "Contact",
    body: "Questions: editorial@claudepublishing.com",
  },
];

/**
 * /legal — a simple legal/disclaimer page.
 *
 * Server component. Renders the shared SectionLayout chrome (header,
 * footer, loading screen, intake popup, scroll progress, cursor glow)
 * plus a page header (h1) and a list of five honest legal sections:
 * About this site, Trademarks, Books, Privacy, and Contact.
 *
 * No fabricated compliance claims (no "SOC 2 Type II", no "GDPR
 * compliant"). Clean editorial typography.
 */
export default function LegalPage() {
  return (
    <SectionLayout>
      {/* Page header — h1 */}
      <section
        aria-labelledby="legal-page-title"
        className="relative bg-background pt-28 sm:pt-36 pb-12 sm:pb-16 parchment-grain overflow-hidden"
      >
        <div
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
          aria-hidden
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow text-gold">Legal</span>
            <h1
              id="legal-page-title"
              className="mt-4 font-display text-4xl sm:text-6xl font-medium leading-[1.05] tracking-tight text-foreground text-balance"
            >
              Legal information
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              A short, honest statement of what this site is and how we handle
              the information you send us.
            </p>
          </div>
        </div>
      </section>

      {/* Legal content — single column, readable typography */}
      <section
        aria-labelledby="legal-content-heading"
        className="relative bg-background py-16 sm:py-20 overflow-hidden"
      >
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 id="legal-content-heading" className="sr-only">
            Legal details
          </h2>

          <div className="space-y-10">
            {SECTIONS.map((s) => (
              <article
                key={s.id}
                aria-labelledby={s.id}
                className="border-l-2 border-gold/30 pl-5 sm:pl-7"
              >
                <h2
                  id={s.id}
                  className="font-display text-xl sm:text-2xl font-medium leading-snug tracking-tight text-foreground"
                >
                  {s.heading}
                </h2>
                <p className="mt-2 text-[15px] sm:text-base leading-[1.75] text-foreground/80 text-pretty">
                  {s.body}
                </p>
              </article>
            ))}
          </div>

          <Fleuron variant="rule" className="mt-14" />

          {/* Back to home / forward to submit */}
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors min-h-[44px]"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back to home
            </Link>
            <Link
              href="/submit"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors min-h-[44px] shadow-[0_8px_24px_-8px_rgba(27,27,27,0.35)]"
            >
              Submit a manuscript
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </SectionLayout>
  );
}
