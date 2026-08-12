"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, FileText } from "lucide-react";
import { ClaudeLogo } from "@/components/site/claude-logo";

/* ─── Footer link columns ───────────────────────────────────────────────── */
/* All links point to real routes. Pages that do not yet exist will simply
   404 — the intent is that the site architecture is honest about where
   things live (or will live) rather than pointing users at dead anchors. */
interface FooterLink {
  label: string;
  href: string;
  /** Optional short note shown in muted text below the label. */
  note?: string;
}

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Heritage", href: "/heritage" },
      { label: "Editors", href: "/leadership" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Journal", href: "/journal" },
      { label: "Catalogue", href: "/catalogue" },
    ],
  },
  {
    title: "For Authors",
    links: [
      { label: "Submit a manuscript", href: "/submit" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Contact form", href: "#contact", note: "We reply within 2 business days" },
      { label: "Legal", href: "/legal" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-ink text-parchment overflow-hidden mt-auto"
    >
      {/* Top hairline */}
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-40" />
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 80% 0%, rgba(197,160,89,0.10), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* CTA band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-12 gap-8 items-center py-16 sm:py-20 border-b border-parchment/10"
        >
          <div className="lg:col-span-8">
            <span className="eyebrow text-gold">Begin a project</span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-balance">
              Submit a manuscript.
              <span className="text-gradient-gold italic"> Join the imprint.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-parchment/75 text-pretty">
              Authors and agencies may submit a manuscript for editorial
              review or propose a multi-title programme. We respond within
              two business days.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href="/submit"
              className="group inline-flex items-center justify-between gap-3 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-ink hover:bg-gold/90 transition-colors min-h-[44px]"
            >
              Submit a manuscript
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#catalogue"
              className="inline-flex items-center justify-between gap-3 rounded-full border border-parchment/20 px-6 py-3.5 text-sm font-medium text-parchment hover:bg-parchment/5 transition-colors min-h-[44px]"
            >
              Browse the catalogue
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </motion.div>

        {/* Ornamental fleuron divider */}
        <div className="relative flex items-center justify-center py-10 sm:py-12" aria-hidden>
          <div className="absolute inset-x-0 h-px fleuron-rule" />
          <svg
            className="relative z-10 size-8 text-gold/50"
            viewBox="0 0 32 32"
            fill="currentColor"
          >
            <path d="M16 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 20c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-10-10c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm20 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zM7.76 7.76c.78-.78 2.05-.78 2.83 0s.78 2.05 0 2.83-2.05.78-2.83 0-.78-2.05 0-2.83zm13.65 13.65c.78-.78 2.05-.78 2.83 0s.78 2.05 0 2.83-2.05.78-2.83 0-.78-2.05 0-2.83zm0-13.65c.78.78.78 2.05 0 2.83s-2.05.78-2.83 0-.78-2.05 0-2.83 2.05-.78 2.83 0zM7.76 21.41c.78.78.78 2.05 0 2.83s-2.05.78-2.83 0-.78-2.05 0-2.83 2.05-.78 2.83 0z" />
          </svg>
        </div>

        {/* Main footer grid — Brand + 3 link columns */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 py-14 sm:py-16">
          {/* Brand + contact */}
          <div className="lg:col-span-5">
            <ClaudeLogo variant="gold" size={40} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-parchment/75 text-pretty">
              Claude Publishing is an independent digital imprint, a
              continuation of Claude Kendall &amp; Co. (est. 1923). We
              commission, edit, and distribute trade titles through Amazon
              KDP.
            </p>

            {/* Honest contact: form link + dual-city location */}
            <ul className="mt-6 space-y-2.5 text-sm">
              <li>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 text-parchment/80 hover:text-gold transition-colors min-h-[36px]"
                >
                  <Mail className="size-4 text-gold" aria-hidden />
                  Send us a message
                  <ArrowUpRight className="size-3 text-parchment/40" aria-hidden />
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-parchment/60">
                <FileText className="size-4 text-gold/70" aria-hidden />
                New York · London — independent imprint, est. 2021
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <nav
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8"
            aria-label="Footer"
          >
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow text-gold mb-4">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-parchment/70 hover:text-parchment transition-colors duration-200 inline-block min-h-[36px] py-0.5"
                      >
                        {l.label}
                        {l.note && (
                          <span className="block text-[0.68rem] text-parchment/45">
                            {l.note}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Honest, prominent disclaimer band */}
        <div className="border-t border-parchment/10 py-7 space-y-4">
          <p className="text-sm leading-relaxed text-muted-foreground max-w-4xl text-pretty">
            Claude Publishing is an independent digital imprint. This site is
            a portfolio demonstration of our editorial process and catalogue.
            All titles, authors, and agencies shown are illustrative;
            trademarks of Amazon KDP and other named platforms belong to
            their respective owners and denote platform compatibility, not
            affiliation.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-parchment/60">
              © {new Date().getFullYear()} Claude Publishing — continuation
              of Claude Kendall &amp; Co., est. 1923.
            </div>
            <div className="flex items-center gap-4 text-[0.7rem] text-parchment/60">
              <a
                href="/legal"
                className="hover:text-parchment transition-colors"
              >
                Legal
              </a>
              <span className="h-3 w-px bg-parchment/15" aria-hidden />
              <a href="#contact" className="hover:text-parchment transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
