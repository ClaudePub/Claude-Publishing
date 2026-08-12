"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowUpRight, Shield, Linkedin, Twitter, Github } from "lucide-react";
import { ClaudeLogo } from "@/components/site/claude-logo";

const COLUMNS = [
  {
    title: "Imprint",
    links: [
      { label: "Heritage", href: "#top" },
      { label: "Leadership", href: "#leadership" },
      { label: "How We Work", href: "#process" },
      { label: "The Catalogue", href: "#catalogue" },
      { label: "Editor's Letter", href: "#editors-letter" },
      { label: "Distribution", href: "#distribution" },
    ],
  },
  {
    title: "Programme",
    links: [
      { label: "Editorial Insights", href: "#journal" },
      { label: "Awards & Press", href: "#awards" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Partnership Tiers", href: "#pricing" },
      { label: "Technology", href: "#technology" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "#legal" },
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Author Agreement", href: "#author-agreement" },
      { label: "Agency MSA", href: "#agency-msa" },
      { label: "Imprint Disclaimer", href: "#disclaimer" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Author Dashboard", href: "#dashboard" },
      { label: "Agency Portal", href: "#agency-portal" },
      { label: "KDP Partnership", href: "#distribution" },
      { label: "Editorial Submissions", href: "#submissions" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-ink text-parchment overflow-hidden"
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
            <p className="mt-4 max-w-xl text-base text-parchment/65 text-pretty">
              Authors and agencies may request access to the dashboard,
              submit a manuscript for editorial review, or propose a
              multi-title programme. We respond within two business days.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href="mailto:editorial@claudepublishing.com"
              className="group inline-flex items-center justify-between gap-3 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-ink hover:bg-gold/90 transition-colors"
            >
              Request Dashboard Access
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#catalogue"
              className="inline-flex items-center justify-between gap-3 rounded-full border border-parchment/20 px-6 py-3.5 text-sm font-medium text-parchment hover:bg-parchment/5 transition-colors"
            >
              Browse the Catalogue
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

        {/* Main footer grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 py-14 sm:py-16">
          {/* Brand + contact */}
          <div className="lg:col-span-4">
            <ClaudeLogo variant="gold" size={40} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-parchment/60 text-pretty">
              Claude Publishing is an elite digital publishing house
              distributing exclusively through Amazon KDP. A century-old
              editorial ethos, executed with proprietary AI.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5 text-parchment/70">
                <Mail className="size-4 text-gold" />
                editorial@claudepublishing.com
              </li>
              <li className="flex items-center gap-2.5 text-parchment/70">
                <Phone className="size-4 text-gold" />
                +1 (212) 555-0148
              </li>
              <li className="flex items-center gap-2.5 text-parchment/70">
                <MapPin className="size-4 text-gold" />
                1 Rockefeller Plaza · New York · NY 10020
              </li>
            </ul>

            {/* Social links row */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn", href: "#" },
                { icon: Twitter, label: "X / Twitter", href: "#" },
                { icon: Github, label: "GitHub", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-8 items-center justify-center rounded-full border border-parchment/15 text-parchment/50 hover:text-gold hover:border-gold/40 transition-all duration-300"
                >
                  <Icon className="size-3.5" />
                </a>
              ))}
            </div>

            {/* Compliance badge with gold pulse */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-parchment/15 px-3.5 py-1.5 text-[0.7rem] text-parchment/60 animate-border-glow-pulse">
              <Shield className="size-3.5 text-sage" />
              SOC 2 Type II · GDPR Compliant
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow text-gold mb-4">{col.title}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-parchment/65 hover:text-parchment transition-colors duration-200"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Legal disclaimer band */}
        <div className="border-t border-parchment/10 py-7 space-y-3">
          <p className="text-xs leading-relaxed text-parchment/45 max-w-4xl text-pretty">
            <strong className="font-medium text-parchment/70">
              Corporate Compliance Notice.
            </strong>{" "}
            Claude Publishing is a fictional institutional brand presented
            here for demonstration. &ldquo;Amazon KDP&rdquo;, &ldquo;OpenAI&rdquo;,
            &ldquo;Anthropic / Claude&rdquo;, &ldquo;Google&rdquo;, &ldquo;Meta&rdquo;,
            &ldquo;OpenRouter&rdquo; and &ldquo;DeepSeek&rdquo; are trademarks of
            their respective owners; their mention denotes platform
            compatibility, not legal affiliation. All titles, authors and
            agencies shown are illustrative. No actual publishing services
            are rendered through this site.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2 text-xs text-parchment/45">
              © {new Date().getFullYear()} Claude Publishing. All rights reserved.
              {/* Animated Est. badge */}
              <span className="relative inline-flex items-center gap-1 rounded border border-gold/20 px-2 py-0.5 font-display text-[0.6rem] uppercase tracking-widest text-gold/70">
                <span className="absolute inset-0 rounded bg-gold/10 animate-pulse opacity-40" aria-hidden />
                <span className="relative">Est. Heritage</span>
              </span>
            </div>
            <div className="flex items-center gap-4 text-[0.7rem] text-parchment/45">
              <a href="#privacy" className="hover:text-parchment/70 transition-colors">
                Privacy
              </a>
              <span className="h-3 w-px bg-parchment/15" />
              <a href="#legal" className="hover:text-parchment/70 transition-colors">
                Terms
              </a>
              <span className="h-3 w-px bg-parchment/15" />
              <a href="#corporate" className="hover:text-parchment/70 transition-colors">
                Corporate
              </a>
              <span className="h-3 w-px bg-parchment/15" />
              <a href="#contact" className="hover:text-parchment/70 transition-colors">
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
