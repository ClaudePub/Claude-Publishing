"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, BookOpen, ArrowRight, Hash } from "lucide-react";
import { SHOWCASE_BOOKS } from "@/lib/books";
import { cn } from "@/lib/utils";

// Define navigable sections
const SECTIONS = [
  { id: "top", label: "Heritage", icon: Hash },
  { id: "leadership", label: "Leadership", icon: Hash },
  { id: "process", label: "Process", icon: Hash },
  { id: "catalogue", label: "Catalogue", icon: BookOpen },
  { id: "technology", label: "Technology", icon: Hash },
  { id: "case-studies", label: "Case Studies", icon: Hash },
  { id: "awards", label: "Awards & Press", icon: Hash },
  { id: "pricing", label: "Partnership Tiers", icon: Hash },
  { id: "faq", label: "FAQ", icon: Hash },
  { id: "contact", label: "Contact", icon: Hash },
];

interface Result {
  type: "book" | "section";
  id: string;
  label: string;
  sublabel: string;
  accent?: "gold" | "mauve" | "sage";
}

// Global open handler — lets SearchButton trigger the palette
// without prop-drilling or shared state.
let _openPalette: (() => void) | null = null;

export function openPalette() {
  _openPalette?.();
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Open palette with reset state
  const doOpen = useCallback(() => {
    // Store the currently focused element so we can restore focus on close
    triggerRef.current = document.activeElement as HTMLElement;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const doClose = useCallback(() => {
    setOpen(false);
    // Return focus to the element that triggered the palette
    setTimeout(() => triggerRef.current?.focus(), 50);
  }, []);

  // Register global open function
  useEffect(() => {
    _openPalette = doOpen;
    return () => {
      _openPalette = null;
    };
  }, [doOpen]);

  // Keyboard shortcut — Cmd+K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (open) doClose();
        else doOpen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, doOpen, doClose]);

  // Build results
  const results = useMemo<Result[]>(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const bookResults: Result[] = SHOWCASE_BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q)
    ).map((b) => ({
      type: "book",
      id: `book-${b.id}`,
      label: b.title,
      sublabel: `${b.author} · ${b.genre}`,
      accent: b.accent,
    }));
    const sectionResults: Result[] = SECTIONS.filter((s) =>
      s.label.toLowerCase().includes(q)
    ).map((s) => ({
      type: "section",
      id: s.id,
      label: s.label,
      sublabel: "Navigate to section",
    }));
    return [...bookResults, ...sectionResults];
  }, [query]);

  const selectResult = useCallback(
    (result: Result) => {
      if (result.type === "section") {
        const el = document.getElementById(result.id);
        el?.scrollIntoView({ behavior: "smooth" });
      } else if (result.type === "book") {
        const el = document.getElementById("catalogue");
        el?.scrollIntoView({ behavior: "smooth" });
      }
      doClose();
    },
    [doClose]
  );

  // Keyboard nav
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        selectResult(results[activeIndex]);
      } else if (e.key === "Escape") {
        doClose();
      }
    },
    [results, activeIndex, selectResult, doClose]
  );

  // Lock body scroll when open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Focus trap — Tab / Shift+Tab cycles through interactive elements within the panel
  useEffect(() => {
    if (!open) return;

    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleTabTrap);
    return () => window.removeEventListener("keydown", handleTabTrap);
  }, [open]);

  const accentText: Record<string, string> = {
    gold: "text-gold",
    mauve: "text-mauve",
    sage: "text-sage",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-start justify-center pt-[20vh] px-4"
          onClick={doClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search palette"
            className="relative w-full max-w-lg rounded-2xl border border-border bg-card shadow-[0_40px_120px_-40px_rgba(27,27,27,0.5)] overflow-hidden"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Search className="size-5 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search books, authors, sections…"
                className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center gap-1 rounded-md border border-border px-2 py-0.5 text-[0.65rem] text-muted-foreground font-mono">
                esc
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[50vh] overflow-y-auto cp-scroll-soft p-2">
              {!query.trim() && (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  Start typing to search the imprint…
                </div>
              )}

              {query.trim() && results.length === 0 && (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  No results for &ldquo;{query}&rdquo;
                </div>
              )}

              {/* Book group */}
              {results.filter((r) => r.type === "book").length > 0 && (
                <div className="px-3 pt-3 pb-1">
                  <span className="eyebrow text-muted-foreground">Books</span>
                </div>
              )}
              {results
                .filter((r) => r.type === "book")
                .map((r) => {
                  const globalIndex = results.indexOf(r);
                  return (
                    <button
                      key={r.id}
                      onClick={() => selectResult(r)}
                      onMouseEnter={() => setActiveIndex(globalIndex)}
                      className={cn(
                        "flex items-center gap-3 w-full rounded-lg px-4 py-3 text-left transition-colors duration-150",
                        globalIndex === activeIndex
                          ? "bg-secondary text-foreground"
                          : "text-foreground/80 hover:bg-secondary/50"
                      )}
                    >
                      <BookOpen
                        className={cn(
                          "size-4 shrink-0",
                          r.accent ? accentText[r.accent] : "text-muted-foreground"
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-display text-sm font-medium truncate">
                          {r.label}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {r.sublabel}
                        </div>
                      </div>
                      <ArrowRight className="size-3 text-muted-foreground shrink-0" />
                    </button>
                  );
                })}

              {/* Section group */}
              {results.filter((r) => r.type === "section").length > 0 && (
                <div className="px-3 pt-4 pb-1">
                  <span className="eyebrow text-muted-foreground">Navigate</span>
                </div>
              )}
              {results
                .filter((r) => r.type === "section")
                .map((r) => {
                  const globalIndex = results.indexOf(r);
                  return (
                    <button
                      key={r.id}
                      onClick={() => selectResult(r)}
                      onMouseEnter={() => setActiveIndex(globalIndex)}
                      className={cn(
                        "flex items-center gap-3 w-full rounded-lg px-4 py-3 text-left transition-colors duration-150",
                        globalIndex === activeIndex
                          ? "bg-secondary text-foreground"
                          : "text-foreground/80 hover:bg-secondary/50"
                      )}
                    >
                      <Hash className="size-4 text-gold shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium">{r.label}</div>
                        <div className="text-xs text-muted-foreground">
                          {r.sublabel}
                        </div>
                      </div>
                      <ArrowRight className="size-3 text-muted-foreground shrink-0" />
                    </button>
                  );
                })}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-border px-5 py-2.5 text-[0.65rem] text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-border px-1 font-mono">
                    ↑↓
                  </kbd>{" "}
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-border px-1 font-mono">
                    ↵
                  </kbd>{" "}
                  select
                </span>
              </div>
              <span className="hidden sm:flex items-center gap-1">
                <kbd className="rounded border border-border px-1 font-mono">
                  ⌘K
                </kbd>{" "}
                toggle
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Export a trigger button for use in the header
export function SearchButton({ overHero }: { overHero?: boolean }) {
  return (
    <button
      onClick={openPalette}
      aria-label="Search"
      className={cn(
        "hidden sm:inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-300",
        overHero
          ? "border-parchment/15 text-parchment/60 hover:text-parchment hover:border-parchment/30"
          : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
      )}
    >
      <Search className="size-3.5" />
      <span className="hidden md:inline">Search</span>
      <kbd className="hidden lg:inline-flex items-center gap-0.5 rounded border border-current/20 px-1 py-px font-mono text-[0.6rem] opacity-60">
        ⌘K
      </kbd>
    </button>
  );
}

export default CommandPalette;
