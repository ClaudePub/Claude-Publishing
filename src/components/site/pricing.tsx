"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Banknote,
  Building2,
  Check,
  Clock,
  Crown,
  PenLine,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Cycle = "monthly" | "annual";

interface Tier {
  id: string;
  name: string;
  /** Honest one-to-two-sentence description (per tier). */
  tagline: string;
  icon: typeof PenLine;
  accent: "gold" | "mauve" | "sage";
  monthly: number;
  annual: number;
  unit: string;
  /** Tier-level badge (e.g. "Most Popular" on Agency). */
  badge?: string;
  /** True if this is the highlighted tier. */
  highlight?: boolean;
  cta: string;
  /** Optional header above the feature list (e.g. "Everything in Author, plus —"). */
  featuresHeader?: string;
  features: string[];
}

const TIERS: Tier[] = [
  {
    id: "author",
    name: "Author",
    tagline:
      "For individual authors publishing their first or next book. Pay per edit, no monthly commitment.",
    icon: PenLine,
    accent: "sage",
    monthly: 0,
    annual: 0,
    unit: "per manuscript",
    cta: "Submit a manuscript",
    features: [
      "Manuscript intake and editorial review",
      "Three-pass edit: structural, line, voice",
      "AI-assisted comp-title analysis",
      "KDP metadata and category setup",
      "Author dashboard with submission status",
      "Email support, two-business-day reply",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    tagline:
      "For ghostwriting agencies managing multiple manuscripts per month. Bulk intake, shared dashboard, priority editorial.",
    icon: Building2,
    accent: "gold",
    monthly: 2400,
    annual: 24000,
    unit: "per month",
    badge: "Most Popular",
    highlight: true,
    cta: "Begin agency intake",
    featuresHeader: "Everything in Author, plus —",
    features: [
      "Bulk manuscript intake",
      "Shared team dashboard",
      "Priority editorial queue",
      "Dedicated programme manager",
      "Quarterly editorial review",
      "Email and Slack support",
    ],
  },
  {
    id: "imprint",
    name: "Imprint",
    tagline:
      "For publishers managing multiple imprints or large catalogues. Dedicated editor team, custom workflow, API access.",
    icon: Crown,
    accent: "mauve",
    monthly: 9800,
    annual: 98000,
    unit: "per month",
    cta: "Request consultation",
    featuresHeader: "Everything in Agency, plus —",
    features: [
      "Dedicated editor team",
      "Custom editorial workflow",
      "API access for catalogue integration",
      "Multi-imprint management",
      "Custom metadata templates",
      "Quarterly account review",
    ],
  },
];

const accentMap = {
  gold: {
    text: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/40",
    ring: "ring-gold/40",
    gradient: "from-gold/15 via-gold/5 to-transparent",
  },
  mauve: {
    text: "text-mauve",
    bg: "bg-mauve/10",
    border: "border-mauve/40",
    ring: "ring-mauve/40",
    gradient: "from-mauve/15 via-mauve/5 to-transparent",
  },
  sage: {
    text: "text-sage",
    bg: "bg-sage/10",
    border: "border-sage/40",
    ring: "ring-sage/40",
    gradient: "from-sage/15 via-sage/5 to-transparent",
  },
} as const;

/** Honest trust band — replaces the fabricated SOC 2 / 14-day SLA strip. */
const TRUST_ITEMS = [
  {
    icon: Banknote,
    label: "Cancel anytime",
    sub: "No long-term lock-in",
  },
  {
    icon: Clock,
    label: "Editorial cycle 6–10 weeks",
    sub: "From intake to KDP launch",
  },
  {
    icon: Building2,
    label: "No setup fees",
    sub: "Onboarding is included",
  },
] as const;

function formatPrice(n: number, cycle: Cycle): string {
  if (n === 0) return "$0";
  if (cycle === "annual") {
    return `$${(n / 1000).toFixed(0)}k`;
  }
  return `$${n.toLocaleString("en-US")}`;
}

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Reveal helper — static when reduced motion is requested (or pre-mount
  // to avoid SSR/CSR mismatch).
  const reveal = (delay = 0) =>
    prefersReducedMotion || !mounted
      ? ({
          initial: false as const,
          animate: { opacity: 1, y: 0 },
        } as const)
      : ({
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.6, delay },
        } as const);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative py-24 sm:py-32 bg-secondary/30 overflow-hidden"
    >
      {/* Soft parchment glow — decorative */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 50% 0%, rgba(197,160,89,0.08), transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-25" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header — no eyebrow (the h2 stands on its own). */}
        <div className="flex flex-col items-center text-center gap-3 mb-10">
          <motion.h2
            {...reveal()}
            id="pricing-heading"
            className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance max-w-3xl"
          >
            Plans
          </motion.h2>
          <motion.p
            {...reveal(0.05)}
            className="max-w-xl text-sm sm:text-base text-muted-foreground text-pretty"
          >
            Three ways to work with us — per edit for individual authors,
            monthly for agencies, and a dedicated team for publishers
            managing multiple imprints. Cancel anytime.
          </motion.p>
        </div>

        {/* Billing cycle toggle — accessible radiogroup. */}
        <div className="flex items-center justify-center mb-12">
          <div
            role="radiogroup"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1"
          >
            {(["monthly", "annual"] as Cycle[]).map((c) => {
              const selected = cycle === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setCycle(c)}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-1 focus-visible:ring-offset-card",
                    selected
                      ? "text-ink"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {selected &&
                    (prefersReducedMotion || !mounted ? (
                      <span
                        className="absolute inset-0 rounded-full bg-gold"
                        aria-hidden
                      />
                    ) : (
                      <motion.span
                        layoutId="cycle-pill"
                        className="absolute inset-0 rounded-full bg-gold"
                        transition={{
                          type: "spring",
                          damping: 28,
                          stiffness: 320,
                        }}
                        aria-hidden
                      />
                    ))}
                  <span className="relative z-10 capitalize">{c}</span>
                  {c === "annual" && (
                    <span
                      className={cn(
                        "relative z-10 ml-1.5 text-[0.65rem] font-medium rounded-full px-1.5 py-0.5 whitespace-nowrap",
                        selected
                          ? "bg-ink/15 text-ink"
                          : "bg-secondary text-muted-foreground",
                      )}
                    >
                      Save 2 months
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tiers grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {TIERS.map((tier, i) => (
            <TierCard
              key={tier.id}
              tier={tier}
              cycle={cycle}
              index={i}
              prefersReducedMotion={prefersReducedMotion}
              mounted={mounted}
            />
          ))}
        </div>

        {/* Honest trust band — replaces the fabricated SOC 2 / 14-day SLA strip. */}
        <motion.div
          {...reveal(0.2)}
          className="mt-12 grid sm:grid-cols-3 gap-4 rounded-2xl border border-border bg-card p-6 sm:p-7"
        >
          {TRUST_ITEMS.map((t) => (
            <div key={t.label} className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-gold">
                <t.icon className="size-4" />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">
                  {t.label}
                </div>
                <div className="text-xs text-muted-foreground">{t.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TierCard({
  tier,
  cycle,
  index,
  prefersReducedMotion,
  mounted,
}: {
  tier: Tier;
  cycle: Cycle;
  index: number;
  prefersReducedMotion: boolean | null;
  mounted: boolean;
}) {
  const a = accentMap[tier.accent];
  const Icon = tier.icon;
  const price = cycle === "monthly" ? tier.monthly : tier.annual;
  const periodLabel = cycle === "monthly" ? "/mo" : "/yr";
  const annualSavings = tier.monthly * 12 - tier.annual;

  const cardMotion =
    prefersReducedMotion || !mounted
      ? ({
          initial: false as const,
          animate: { opacity: 1, y: 0 },
        } as const)
      : ({
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.7, delay: index * 0.1 },
        } as const);

  return (
    <motion.div
      {...cardMotion}
      className={cn(
        "group relative flex flex-col rounded-2xl border bg-card overflow-hidden transition-all duration-500",
        tier.highlight
          ? cn(
              "border-2 shadow-[0_30px_70px_-40px_rgba(197,160,89,0.5)]",
              a.border,
            )
          : "border-border hover:shadow-[0_24px_50px_-30px_rgba(27,27,27,0.25)] hover:border-gold/30",
      )}
    >
      {/* Accent gradient cap */}
      <div
        className={cn("h-1.5 w-full bg-gradient-to-r", a.gradient)}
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
                a.ring,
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
                "inline-flex items-center rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider",
                a.border,
                a.bg,
                a.text,
              )}
            >
              {tier.badge}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty">
          {tier.tagline}
        </p>

        {/* Price */}
        <div className="mt-5 flex items-baseline gap-2">
          <span className="font-display text-4xl sm:text-5xl font-semibold text-foreground tabular-nums">
            {formatPrice(price, cycle)}
          </span>
          {price > 0 && (
            <span className="text-sm text-muted-foreground">{periodLabel}</span>
          )}
        </div>
        {/* Sub-price note — honest, cycle-aware. */}
        {tier.monthly === 0 ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Free to submit · pay per edit
          </p>
        ) : cycle === "annual" ? (
          <p className="mt-1 text-xs text-sage">
            Billed annually · save ${annualSavings.toLocaleString("en-US")} vs. monthly
          </p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Billed monthly · cancel anytime
          </p>
        )}

        {/* CTA */}
        <Link
          href="/submit"
          className={cn(
            "mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
            tier.highlight
              ? "bg-gold text-ink hover:bg-gold/90 shadow-[0_10px_30px_-12px_rgba(197,160,89,0.6)]"
              : "bg-ink text-parchment hover:bg-ink/90",
          )}
        >
          {tier.cta}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {/* Divider */}
        <div className="my-6 h-px bg-border" aria-hidden />

        {/* Features */}
        <ul className="space-y-2.5 flex-1">
          {tier.featuresHeader && (
            <li className="text-sm font-medium italic text-foreground">
              {tier.featuresHeader}
            </li>
          )}
          {tier.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md mt-0.5",
                  tier.highlight ? "bg-gold/15" : "bg-secondary",
                )}
              >
                <Check
                  className={cn(
                    "size-3",
                    tier.highlight ? "text-gold" : "text-sage",
                  )}
                />
              </span>
              <span className="text-pretty">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default Pricing;
