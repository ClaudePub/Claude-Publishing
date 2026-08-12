"use client";

import { useId, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, Minus, Search, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * FAQ — eight honest questions and answers across four categories
 * (Editorial, Distribution, Partnership, Technology).
 *
 * The Q&As are written to match the FAQPage structured-data schema in
 * `src/components/site/structured-data.tsx`. Where that schema and this
 * component drift (the schema is updated by a different task), this
 * component is the source of truth for the rendered page.
 *
 * Accessibility:
 *   - Search field is wrapped in `role="search"`.
 *   - Category filter chips are wrapped in `role="group"` with an
 *     `aria-label`; each chip exposes `aria-pressed`.
 *   - Accordion headers are real `<button>`s with `aria-expanded` and
 *     `aria-controls`. Panels expose `role="region"` and `aria-labelledby`.
 *   - `prefers-reduced-motion: reduce` collapses the height/opacity
 *     animation and the per-item entrance fade.
 */

type Category = "Editorial" | "Distribution" | "Partnership" | "Technology";

interface QA {
  q: string;
  a: string;
  category: Category;
}

const FAQS: QA[] = [
  // ── Editorial ──────────────────────────────────────────────────────
  {
    category: "Editorial",
    q: "How long does the editorial process take?",
    a: "Six to ten weeks for a typical 60,000–100,000 word manuscript, depending on the scope of edits needed.",
  },
  {
    category: "Editorial",
    q: "Will AI replace the editor's role?",
    a: "No. AI handles comp-title research, readability scoring, and metadata generation — the tedious parts. Structural editing, line editing, and voice work are done by our human editors. The AI gives editors more time for the work that requires judgement.",
  },
  // ── Distribution ───────────────────────────────────────────────────
  {
    category: "Distribution",
    q: "Why only Amazon KDP?",
    a: "KDP reaches the largest ebook audience. Focusing on one channel lets us optimize metadata and categories deeply, rather than spreading thin across platforms. If you need wider distribution, we can advise on that separately.",
  },
  {
    category: "Distribution",
    q: "Do I keep my rights?",
    a: "Yes. You retain all rights to your manuscript. We provide editorial and publishing services; you own the book.",
  },
  // ── Partnership ────────────────────────────────────────────────────
  {
    category: "Partnership",
    q: "How does the agency tier work?",
    a: "Agency partners get bulk manuscript intake, a shared dashboard for tracking multiple submissions, and priority editorial scheduling. The monthly fee covers platform access; per-edit costs are billed separately.",
  },
  {
    category: "Partnership",
    q: "Can I cancel anytime?",
    a: "Yes. Monthly plans can be cancelled with 30 days notice. No setup fees, no long-term contracts.",
  },
  // ── Technology ─────────────────────────────────────────────────────
  {
    category: "Technology",
    q: "How is my manuscript data protected?",
    a: "Manuscripts are stored securely and accessible only to assigned editors. We don't share manuscripts with third parties. You can request deletion of your data at any time.",
  },
  {
    category: "Technology",
    q: "What AI models do you use?",
    a: "We route between DeepSeek (structural analysis), Claude (editorial voice), and GPT-4o (metadata) via OpenRouter. The AI output is always reviewed by a human editor before any decisions are made.",
  },
];

const CATEGORIES: Category[] = [
  "Editorial",
  "Distribution",
  "Partnership",
  "Technology",
];

const CATEGORY_BADGE: Record<Category, string> = {
  Editorial: "border-mauve/30 bg-mauve/10 text-mauve",
  Distribution: "border-gold/30 bg-gold/10 text-gold",
  Partnership: "border-sage/30 bg-sage/10 text-sage",
  Technology: "border-mauve/30 bg-mauve/10 text-mauve",
};

type FilterValue = Category | "All";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [activeCat, setActiveCat] = useState<FilterValue>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const prefersReducedMotion = useReducedMotion();
  const headingId = useId();
  const descriptionId = useId();

  const filtered = useMemo(() => {
    let items =
      activeCat === "All" ? FAQS : FAQS.filter((f) => f.category === activeCat);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (f) =>
          f.q.toLowerCase().includes(q) ||
          f.a.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q),
      );
    }
    return items;
  }, [activeCat, searchQuery]);

  const resetOpen = () => setOpenIdx(0);

  return (
    <section
      id="faq"
      aria-labelledby={headingId}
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
          {/* Left — header + search + filter + contact */}
          <div className="lg:col-span-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow text-mauve">FAQ</span>
              <h2
                id={headingId}
                className="mt-4 font-display text-3xl sm:text-4xl font-medium leading-[1.1] tracking-tight text-foreground text-balance"
              >
                Frequently asked questions
              </h2>
              <p
                id={descriptionId}
                className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty"
              >
                Eight honest answers about editorial process, distribution,
                pricing, and technology. If yours isn&apos;t here, write to the
                editorial desk — we reply within two business days.
              </p>
            </motion.div>

            {/* Search */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6"
              role="search"
            >
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none"
                  aria-hidden
                />
                <input
                  id="faq-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    resetOpen();
                  }}
                  placeholder="Search questions…"
                  aria-label="Search frequently asked questions"
                  className="w-full rounded-xl border border-border bg-card pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold/40 transition-colors duration-200 min-h-[44px]"
                />
              </div>
            </motion.div>

            {/* Category filter */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter questions by category"
            >
              <FilterChip
                label="All"
                active={activeCat === "All"}
                onClick={() => {
                  setActiveCat("All");
                  resetOpen();
                }}
              />
              {CATEGORIES.map((c) => (
                <FilterChip
                  key={c}
                  label={c}
                  active={activeCat === c}
                  onClick={() => {
                    setActiveCat(c);
                    resetOpen();
                  }}
                />
              ))}
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-2 text-foreground">
                <Mail className="size-4 text-gold" aria-hidden />
                <span className="text-sm font-medium">
                  Still have questions?
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Write to the editorial desk directly. We respond within two
                business days.
              </p>
              <a
                href="mailto:editorial@claudepublishing.com"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-foreground transition-colors min-h-[44px]"
              >
                editorial@claudepublishing.com
                <span aria-hidden>→</span>
              </a>
            </motion.div>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-8">
            {filtered.length === 0 ? (
              <p
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground"
              >
                No questions match &ldquo;{searchQuery}&rdquo;. Try a different
                search or category.
              </p>
            ) : (
              <ul className="space-y-3 list-none p-0">
                {filtered.map((f, i) => {
                  const isOpen = openIdx === i;
                  const buttonId = `faq-button-${i}`;
                  const panelId = `faq-panel-${i}`;
                  return (
                    <motion.li
                      key={`${activeCat}-${i}-${f.q}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={
                        prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className={cn(
                        "rounded-2xl border bg-card transition-colors duration-300",
                        isOpen
                          ? "border-gold/30 shadow-[0_18px_40px_-30px_rgba(27,27,27,0.25)]"
                          : "border-border hover:border-gold/20",
                      )}
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => setOpenIdx(isOpen ? null : i)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full items-start gap-4 p-5 sm:p-6 text-left min-h-[44px]"
                        >
                          <span
                            className={cn(
                              "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                              isOpen
                                ? "border-gold/40 bg-gold/10 text-gold"
                                : "border-border text-muted-foreground",
                            )}
                            aria-hidden
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider mb-1.5",
                                CATEGORY_BADGE[f.category],
                              )}
                            >
                              {f.category}
                            </span>
                            <span
                              className={cn(
                                "block font-display text-base sm:text-lg font-medium leading-snug transition-colors",
                                isOpen
                                  ? "text-foreground"
                                  : "text-foreground/90",
                              )}
                            >
                              {f.q}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "shrink-0 flex size-8 items-center justify-center rounded-full border transition-colors",
                              isOpen
                                ? "border-gold/40 bg-gold/10 text-gold"
                                : "border-border text-muted-foreground",
                            )}
                            aria-hidden
                          >
                            {isOpen ? (
                              <Minus className="size-4" />
                            ) : (
                              <Plus className="size-4" />
                            )}
                          </span>
                        </button>
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : { height: "auto", opacity: 1 }
                            }
                            exit={
                              prefersReducedMotion
                                ? undefined
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1],
                            }}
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
                    </motion.li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterChip({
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
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors min-h-[36px]",
        active
          ? "bg-ink text-parchment"
          : "border border-border text-muted-foreground hover:text-foreground hover:border-gold/30",
      )}
    >
      {label}
    </button>
  );
}

export default FAQ;
