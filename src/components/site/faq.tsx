"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, Mail, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface QA {
  q: string;
  a: string;
  category: "Editorial" | "Distribution" | "Partnership" | "Technology";
}

const FAQS: QA[] = [
  {
    category: "Editorial",
    q: "How many editorial passes does each manuscript receive?",
    a: "Every manuscript goes through three signed passes: structural, line, and copy/proof. A lead-writer-grade structural review against the house voice happens before any of them. No manuscript ships without an editorial dossier signed off in writing.",
  },
  {
    category: "Editorial",
    q: "Will AI replace the editor's role in your process?",
    a: "No. AI handles analysis at scale — voice consistency scoring, structural mapping, comparable-title matching, and description engineering. The editorial judgement — what to keep, what to cut, what to defend — remains with Tucker Peterson and his team. That division is the entire point of multi-model routing.",
  },
  {
    category: "Distribution",
    q: "Why exclusive Amazon KDP distribution? Why not multi-platform?",
    a: "Amazon KDP holds 80%+ of the digital book market. We pursue depth over breadth: dominate the dominant channel rather than dilute focus across many. Multi-platform distribution adds operational overhead without proportional reach, and we'd rather engineer one metadata set to perfection than ship a mediocre one everywhere.",
  },
  {
    category: "Distribution",
    q: "Do you ever publish outside Amazon KDP?",
    a: "By exception only, on the Imprint tier, and only when an institution has an existing distribution agreement we're contractually bound to honour. The default pipeline is KDP-exclusive. This is a deliberate strategy, not a constraint.",
  },
  {
    category: "Partnership",
    q: "What's the minimum volume to qualify for the Agency tier?",
    a: "Twenty manuscripts per quarter. Below that, the Author tier's per-manuscript intake is more cost-effective. Above it, the bulk pipeline and dedicated programme manager pay for themselves within the first month.",
  },
  {
    category: "Partnership",
    q: "How quickly can we onboard?",
    a: "Author tier: same business day. Agency tier: 5 business days for the dedicated programme manager and Slack channel setup. Imprint tier: 2-4 weeks depending on custom voice model training and on-prem vault provisioning.",
  },
  {
    category: "Technology",
    q: "Which AI models do you actually use, and why?",
    a: "DeepSeek for structural reasoning (cheap, fast, excellent at large-context analysis). Claude for editorial voice (the most consistent prose ear among frontier models). GPT-4o for metadata at scale. OpenRouter sits above all of them, routing each task to the optimal model. We rotate seven models in active production.",
  },
  {
    category: "Technology",
    q: "How is my manuscript data protected?",
    a: "SOC 2 Type II audited annually. GDPR compliant. End-to-end encryption in transit and at rest. Imprint tier offers on-prem vaults for institutions that require data residency. We never train public models on your manuscripts — your voice model, if you have one, is private to your account.",
  },
];

const CATEGORIES: QA["category"][] = [
  "Editorial",
  "Distribution",
  "Partnership",
  "Technology",
];

const accentByCategory: Record<QA["category"], string> = {
  Editorial: "text-mauve",
  Distribution: "text-gold",
  Partnership: "text-sage",
  Technology: "text-mauve",
};

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [activeCat, setActiveCat] = useState<QA["category"] | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    let items = activeCat === "All" ? FAQS : FAQS.filter((f) => f.category === activeCat);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (f) =>
          f.q.toLowerCase().includes(q) ||
          f.a.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCat, searchQuery]);

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="relative py-24 sm:py-32 parchment-grain overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 90% 10%, rgba(168,154,205,0.07), transparent 60%), radial-gradient(700px 500px at 10% 90%, rgba(197,160,89,0.06), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left — header + categories */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow text-mauve inline-flex items-center gap-2">
                <HelpCircle className="size-3.5" />
                Frequently Asked
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium leading-[1.1] tracking-tight text-foreground text-balance">
                The questions
                <span className="text-gradient-mauve italic"> every author asks.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
                Eight answers to the questions we hear most. If yours isn't
                here, the editorial desk answers email within two business
                days.
              </p>
            </motion.div>

            {/* Search input */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 relative"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setOpenIdx(0);
                }}
                placeholder="Search questions…"
                aria-label="Search frequently asked questions"
                className="w-full rounded-xl border border-border bg-card pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold/40 transition-all duration-200"
              />
            </motion.div>

            {/* Category filter */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 flex flex-wrap gap-2"
            >
              <CatChip
                label="All"
                active={activeCat === "All"}
                onClick={() => {
                  setActiveCat("All");
                  setOpenIdx(0);
                }}
              />
              {CATEGORIES.map((c) => (
                <CatChip
                  key={c}
                  label={c}
                  active={activeCat === c}
                  onClick={() => {
                    setActiveCat(c);
                    setOpenIdx(0);
                  }}
                />
              ))}
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-2 text-foreground">
                <Mail className="size-4 text-gold" />
                <span className="text-sm font-medium">Still have questions?</span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Write to the editorial desk directly. We respond within two
                business days.
              </p>
              <a
                href="mailto:editorial@claudepublishing.com"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-foreground transition-colors"
              >
                editorial@claudepublishing.com
                <span aria-hidden>→</span>
              </a>
            </motion.div>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-8">
            <div className="space-y-3">
              {filtered.map((f, i) => {
                const isOpen = openIdx === i;
                return (
                  <motion.div
                    key={`${activeCat}-${i}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className={cn(
                      "rounded-2xl border bg-card transition-all duration-300",
                      isOpen
                        ? "border-gold/30 shadow-[0_18px_40px_-30px_rgba(27,27,27,0.25)]"
                        : "border-border hover:border-gold/20"
                    )}
                  >
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start gap-4 p-5 sm:p-6 text-left"
                    >
                      <span
                        className={cn(
                          "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                          isOpen
                            ? "border-gold/40 bg-gold/10 text-gold"
                            : "border-border text-muted-foreground"
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider mb-1.5",
                            f.category === "Editorial" && "border-mauve/30 bg-mauve/10 text-mauve",
                            f.category === "Distribution" && "border-gold/30 bg-gold/10 text-gold",
                            f.category === "Partnership" && "border-sage/30 bg-sage/10 text-sage",
                            f.category === "Technology" && "border-mauve/30 bg-mauve/10 text-mauve"
                          )}
                        >
                          {f.category}
                        </span>
                        <h3
                          className={cn(
                            "font-display text-base sm:text-lg font-medium leading-snug transition-colors",
                            isOpen ? "text-foreground" : "text-foreground/90"
                          )}
                        >
                          {f.q}
                        </h3>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 flex size-8 items-center justify-center rounded-full border transition-colors",
                          isOpen
                            ? "border-gold/40 bg-gold/10 text-gold"
                            : "border-border text-muted-foreground"
                        )}
                      >
                        {isOpen ? (
                          <Minus className="size-4" />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 sm:pb-6 pl-16 sm:pl-[4.25rem]">
                            <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                              {f.a}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CatChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
        active
          ? "bg-ink text-parchment"
          : "border border-border text-muted-foreground hover:text-foreground hover:border-gold/30"
      )}
    >
      {label}
    </button>
  );
}

export default FAQ;
