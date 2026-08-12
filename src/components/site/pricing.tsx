"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Sparkles,
  Building2,
  PenLine,
  Crown,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Cycle = "monthly" | "annual";

interface Tier {
  id: string;
  name: string;
  tagline: string;
  icon: typeof PenLine;
  accent: "gold" | "mauve" | "sage";
  monthly: number;
  annual: number;
  unit: string;
  highlight?: boolean;
  badge?: string;
  cta: string;
  features: string[];
}

const TIERS: Tier[] = [
  {
    id: "author",
    name: "Author",
    tagline: "For the writer with a single manuscript in hand.",
    icon: PenLine,
    accent: "sage",
    monthly: 0,
    annual: 0,
    unit: "per manuscript",
    cta: "Submit a manuscript",
    features: [
      "Manuscript intake & versioning",
      "12-page editorial dossier",
      "Voice consistency score",
      "SEO description (1 round)",
      "KDP metadata lock",
      "Email support · 48h SLA",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    tagline: "For ghostwriting agencies shipping 20+ titles a quarter.",
    icon: Building2,
    accent: "gold",
    monthly: 2400,
    annual: 24000,
    unit: "per month",
    highlight: true,
    badge: "Most Popular",
    cta: "Begin agency intake",
    features: [
      "Everything in Author, plus —",
      "Bulk uploads · 500+ manuscripts/mo",
      "Multi-model routing priority",
      "A/B seeded description engine",
      "Dedicated programme manager",
      "30/60/90 velocity reports",
      "Slack channel · 4h SLA",
      "Quarterly editorial review",
    ],
  },
  {
    id: "enterprise",
    name: "Imprint",
    tagline: "For institutions building a private label with us.",
    icon: Crown,
    accent: "mauve",
    monthly: 9800,
    annual: 98000,
    unit: "per month",
    badge: "By invitation",
    cta: "Request invitation",
    features: [
      "Everything in Agency, plus —",
      "Private editorial lane",
      "Custom voice model training",
      "On-prem manuscript vault",
      "KDP category exclusivity",
      "Co-branded imprint seal",
      "Dedicated editorial team",
      "24/7 priority · 1h SLA",
      "Annual governance review",
    ],
  },
];

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/40",
    ring: "ring-gold/40",
    dot: "bg-gold",
    soft: "bg-gold/5",
    gradient: "from-gold/15 via-gold/5 to-transparent",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve/10",
    border: "border-mauve/40",
    ring: "ring-mauve/40",
    dot: "bg-mauve",
    soft: "bg-mauve/5",
    gradient: "from-mauve/15 via-mauve/5 to-transparent",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage/10",
    border: "border-sage/40",
    ring: "ring-sage/40",
    dot: "bg-sage",
    soft: "bg-sage/5",
    gradient: "from-sage/15 via-sage/5 to-transparent",
  },
} as const;

function formatPrice(n: number) {
  if (n === 0) return "$0";
  return `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
}

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  return (
    <section
      id="pricing"
      aria-label="Partnership tiers"
      className="relative py-24 sm:py-32 bg-secondary/30 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 50% 0%, rgba(197,160,89,0.08), transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            Partnership Tiers
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance max-w-3xl"
          >
            Three paths into the imprint.
            <span className="text-gradient-gold italic"> One editorial standard.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl text-sm sm:text-base text-muted-foreground text-pretty"
          >
            Whether you bring one manuscript or four hundred, the editorial
            pipeline is identical. Pricing scales with volume and access.
          </motion.p>
        </div>

        {/* Billing cycle toggle */}
        <div className="flex items-center justify-center mb-12">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1">
            {(["monthly", "annual"] as Cycle[]).map((c) => (
              <button
                key={c}
                onClick={() => setCycle(c)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  cycle === c
                    ? "text-ink"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {cycle === c && (
                  <motion.span
                    layoutId="cycle-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  />
                )}
                <span className="relative z-10 capitalize">{c}</span>
                {c === "annual" && (
                  <span
                    className={cn(
                      "relative z-10 ml-1.5 text-[0.65rem] font-medium rounded-full px-1.5 py-0.5",
                      cycle === "annual"
                        ? "bg-ink/15 text-ink"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    −17%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tiers grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {TIERS.map((tier, i) => (
            <TierCard key={tier.id} tier={tier} cycle={cycle} index={i} />
          ))}
        </div>

        {/* Trust band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 grid sm:grid-cols-3 gap-4 rounded-2xl border border-border bg-card p-6 sm:p-7"
        >
          {[
            { icon: Shield, label: "SOC 2 Type II", sub: "Audited annually" },
            { icon: Sparkles, label: "14-day editorial SLA", sub: "On every tier" },
            { icon: Check, label: "Cancel anytime", sub: "No long-term lock-in" },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-gold">
                <t.icon className="size-4" />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{t.label}</div>
                <div className="text-xs text-muted-foreground">{t.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TierCard({ tier, cycle, index }: { tier: Tier; cycle: Cycle; index: number }) {
  const a = accentMap[tier.accent];
  const Icon = tier.icon;
  const price = cycle === "monthly" ? tier.monthly : tier.annual;
  const periodLabel = cycle === "monthly" ? "/mo" : "/yr";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={cn(
        "group relative flex flex-col rounded-2xl border bg-card overflow-hidden transition-all duration-500",
        "hover:-translate-y-1",
        tier.highlight
          ? cn("border-2 shadow-[0_30px_70px_-40px_rgba(197,160,89,0.5)] animate-border-glow", a.border)
          : "border-border hover:shadow-[0_24px_50px_-30px_rgba(27,27,27,0.25)] hover:border-gold/30"
      )}
    >
      {/* Gradient cap */}
      <div
        className={cn(
          "h-1.5 w-full bg-gradient-to-r",
          a.gradient
        )}
        aria-hidden
      />

      {/* Highlight glow */}
      {tier.highlight && (
        <div
          className="absolute -top-20 -right-20 size-44 rounded-full bg-gold/15 blur-3xl pointer-events-none"
          aria-hidden
        />
      )}

      <div className="relative flex flex-col flex-1 p-7 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex size-11 items-center justify-center rounded-xl ring-1",
                a.bg,
                a.text,
                a.ring
              )}
            >
              <Icon className="size-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-medium text-foreground">
                {tier.name}
              </h3>
              <p className="text-xs text-muted-foreground">{tier.unit}</p>
            </div>
          </div>
          {tier.badge && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider",
                a.border,
                a.bg,
                a.text
              )}
            >
              <Sparkles className="size-2.5" />
              {tier.badge}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty min-h-[2.5rem]">
          {tier.tagline}
        </p>

        {/* Price */}
        <div className="mt-5 flex items-baseline gap-2">
          <span className="font-display text-4xl sm:text-5xl font-semibold text-foreground">
            {formatPrice(price)}
          </span>
          {price > 0 && (
            <span className="text-sm text-muted-foreground">{periodLabel}</span>
          )}
        </div>
        {tier.monthly > 0 && cycle === "annual" && (
          <p className="mt-1 text-xs text-sage">
            Save ${formatPrice(tier.monthly * 12 - tier.annual)} vs. monthly
          </p>
        )}
        {tier.monthly > 0 && cycle === "monthly" && (
          <p className="mt-1 text-xs text-muted-foreground">
            Billed monthly · cancel anytime
          </p>
        )}
        {tier.monthly === 0 && (
          <p className="mt-1 text-xs text-muted-foreground">
            Free intake · pay only on launch
          </p>
        )}

        {/* CTA */}
        <a
          href="#contact"
          className={cn(
            "mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300",
            tier.highlight
              ? "bg-gold text-ink hover:bg-gold/90 shadow-[0_10px_30px_-12px_rgba(197,160,89,0.6)]"
              : "bg-ink text-parchment hover:bg-ink/90"
          )}
        >
          {tier.cta}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Divider */}
        <div className="my-6 h-px bg-border" />

        {/* Features */}
        <ul className="space-y-2.5 flex-1">
          {tier.features.map((f, idx) => {
            const isHeader = idx === 0 && f.startsWith("Everything in");
            return (
              <li
                key={f}
                className={cn(
                  "flex items-start gap-2.5 text-sm",
                  isHeader ? "font-medium text-foreground italic" : "text-muted-foreground"
                )}
              >
                {!isHeader && (
                  <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-md mt-0.5", tier.highlight ? "bg-gold/15" : "bg-secondary")}>
                    <Check className={cn("size-3", tier.highlight ? "text-gold" : "text-sage")} />
                  </span>
                )}
                {f}
              </li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}

export default Pricing;
