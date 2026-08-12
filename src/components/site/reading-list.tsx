"use client";

/**
 * Reading List — a bookmark/drawer system for the Claude Publishing catalogue.
 *
 * Visitors can bookmark any book from the showcase; bookmarks persist via
 * localStorage and surface as a count badge in the header. A slide-in drawer
 * (right side) shows the saved list with an "Email me this list" form and a
 * clear-list action.
 *
 * Exports:
 *   - ReadingListProvider  — wraps the app, owns state + drawer
 *   - useReadingList()     — hook returning { isSaved, toggle, count, open }
 *   - BookmarkButton       — small icon button for use inside BookCard
 *   - ReadingListHeaderButton — counter-badge button for the site header
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bookmark,
  BookmarkCheck,
  X,
  Trash2,
  Mail,
  ArrowUpRight,
  BookMarked,
  Check,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import type { ShowcaseBook } from "@/lib/books";

/* ──────────────────────────────────────────
   Types
   ────────────────────────────────────────── */

interface ReadingListState {
  /** Saved book IDs, in insertion order. */
  ids: number[];
  /** Books metadata cache (so the drawer can render without re-fetching). */
  books: Record<number, ShowcaseBook>;
  isSaved: (id: number) => boolean;
  toggle: (book: ShowcaseBook) => void;
  remove: (id: number) => void;
  clear: () => void;
  count: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const ReadingListContext = createContext<ReadingListState | null>(null);

const STORAGE_KEY = "cp-reading-list:v1";

/* ──────────────────────────────────────────
   Provider
   ────────────────────────────────────────── */

export function ReadingListProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<number[]>([]);
  const [books, setBooks] = useState<Record<number, ShowcaseBook>>({});
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const { toast } = useToast();

  // Hydrate from localStorage on mount
  useEffect(() => {
    let cancelled = false;
    const hydrate = () => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            ids: number[];
            books: Record<number, ShowcaseBook>;
          };
          if (Array.isArray(parsed.ids)) setIds(parsed.ids);
          if (parsed.books && typeof parsed.books === "object")
            setBooks(parsed.books);
        }
      } catch {
        // ignore malformed storage
      }
      setHydrated(true);
    };
    // Defer to a microtask so setState is not called synchronously in the
    // effect body (avoids react-hooks/set-state-in-effect lint rule).
    queueMicrotask(hydrate);
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist on change (only after hydration to avoid clobbering)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ids, books }),
      );
    } catch {
      // storage full / blocked — silently ignore
    }
  }, [ids, books, hydrated]);

  const isSaved = useCallback((id: number) => ids.includes(id), [ids]);

  const toggle = useCallback(
    (book: ShowcaseBook) => {
      setIds((prev) => {
        const exists = prev.includes(book.id);
        if (exists) return prev.filter((x) => x !== book.id);
        return [...prev, book.id];
      });
      setBooks((prev) => {
        if (prev[book.id]) {
          // remove metadata when un-saving
          const next = { ...prev };
          delete next[book.id];
          return next;
        }
        return { ...prev, [book.id]: book };
      });
    },
    [],
  );

  const remove = useCallback((id: number) => {
    setIds((prev) => prev.filter((x) => x !== id));
    setBooks((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setIds([]);
    setBooks({});
    toast({
      title: "Reading list cleared",
      description: "All saved titles have been removed.",
    });
  }, [toast]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const value = useMemo<ReadingListState>(
    () => ({
      ids,
      books,
      isSaved,
      toggle,
      remove,
      clear,
      count: ids.length,
      isOpen,
      open,
      close,
    }),
    [ids, books, isSaved, toggle, remove, clear, open, close, isOpen],
  );

  return (
    <ReadingListContext.Provider value={value}>
      {children}
      <ReadingListDrawer />
    </ReadingListContext.Provider>
  );
}

/* ──────────────────────────────────────────
   Hook
   ────────────────────────────────────────── */

export function useReadingList(): ReadingListState {
  const ctx = useContext(ReadingListContext);
  if (!ctx) {
    throw new Error("useReadingList must be used within ReadingListProvider");
  }
  return ctx;
}

/* ──────────────────────────────────────────
   Bookmark Button (used in BookCard)
   ────────────────────────────────────────── */

export function BookmarkButton({
  book,
  className,
  variant = "default",
}: {
  book: ShowcaseBook;
  className?: string;
  variant?: "default" | "overlay";
}) {
  const { isSaved, toggle } = useReadingList();
  const saved = isSaved(book.id);
  const { toast } = useToast();
  const [justToggled, setJustToggled] = useState(false);

  const handle = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggle(book);
    setJustToggled(true);
    setTimeout(() => setJustToggled(false), 400);
    toast({
      title: saved ? "Removed from reading list" : "Saved to reading list",
      description: saved
        ? `"${book.title}" removed.`
        : `"${book.title}" added — open the list from the header.`,
    });
  };

  if (variant === "overlay") {
    // Translucent overlay button — sits on top of book cover
    return (
      <motion.button
        type="button"
        onClick={handle}
        animate={justToggled ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        aria-label={
          saved ? `Remove ${book.title} from reading list` : `Save ${book.title} to reading list`
        }
        aria-pressed={saved}
        className={cn(
          "absolute top-2.5 right-2.5 z-30 flex size-8 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300",
          saved
            ? "border-gold/60 bg-gold text-ink shadow-[0_4px_14px_-2px_rgba(197,160,89,0.5)]"
            : "border-parchment/30 bg-ink/50 text-parchment hover:bg-ink/70 hover:border-gold/50 hover:text-gold",
          className,
        )}
      >
        {saved ? (
          <BookmarkCheck className="size-3.5" />
        ) : (
          <Bookmark className="size-3.5" />
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handle}
      animate={justToggled ? { scale: [1, 1.25, 1] } : { scale: 1 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      aria-label={
        saved ? `Remove ${book.title} from reading list` : `Save ${book.title} to reading list`
      }
      aria-pressed={saved}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-full border transition-all duration-300",
        saved
          ? "border-gold/60 bg-gold/10 text-gold"
          : "border-border bg-background text-muted-foreground hover:text-gold hover:border-gold/40",
        className,
      )}
    >
      {saved ? (
        <BookmarkCheck className="size-4" />
      ) : (
        <Bookmark className="size-4" />
      )}
    </motion.button>
  );
}

/* ──────────────────────────────────────────
   Header Button (counter badge)
   ────────────────────────────────────────── */

export function ReadingListHeaderButton({
  overHero = false,
}: {
  overHero?: boolean;
}) {
  const { count, open } = useReadingList();
  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Open reading list${count ? ` (${count} saved)` : ""}`}
      className={cn(
        "relative inline-flex size-10 items-center justify-center rounded-full transition-colors",
        overHero
          ? "text-parchment/80 hover:text-parchment hover:bg-parchment/10"
          : "text-foreground/75 hover:text-foreground hover:bg-secondary/60",
      )}
    >
      <BookMarked className="size-[18px]" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 24 }}
            className="absolute -top-0.5 -right-0.5 flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-gold text-ink text-[0.6rem] font-bold tabular-nums ring-2 ring-background"
          >
            {count > 99 ? "99+" : count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/* ──────────────────────────────────────────
   Drawer
   ────────────────────────────────────────── */

function ReadingListDrawer() {
  const { ids, books, isOpen, close, remove, clear, count } = useReadingList();
  const [emailState, setEmailState] = useState<"idle" | "sending" | "done">(
    "idle",
  );
  const [email, setEmail] = useState("");
  const firstCloseRef = useRef<HTMLButtonElement>(null);

  // Focus the close button when drawer opens
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => firstCloseRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return;
    setEmailState("sending");
    // Simulated send — no backend
    setTimeout(() => {
      setEmailState("done");
    }, 1100);
  };

  const resetEmail = () => {
    setEmailState("idle");
    setEmail("");
  };

  const savedBooks = ids.map((id) => books[id]).filter(Boolean) as ShowcaseBook[];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-label="Reading list"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={close}
          />

          {/* Panel — glassmorphism */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="absolute right-0 top-0 h-full w-full max-w-md flex flex-col border-l border-parchment/10 bg-parchment/80 backdrop-blur-2xl shadow-[0_0_80px_-20px_rgba(27,27,27,0.3)]"
          >
            {/* Header — glassmorphism */}
            <div className="flex items-center justify-between px-5 sm:px-6 h-16 border-b border-parchment/10">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/20">
                  <BookMarked className="size-4" />
                </div>
                <div>
                  <div className="font-display text-base font-semibold text-ink leading-none">
                    Reading List
                  </div>
                  <div className="mt-0.5 text-[0.7rem] text-ink/50">
                    {count === 0
                      ? "No titles saved yet"
                      : `${count} ${count === 1 ? "title" : "titles"} saved`}
                  </div>
                </div>
              </div>
              <button
                ref={firstCloseRef}
                type="button"
                onClick={close}
                aria-label="Close reading list"
                className="flex size-9 items-center justify-center rounded-full text-ink/40 hover:text-ink hover:bg-ink/10 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto cp-scroll-soft">
              {savedBooks.length === 0 ? (
                <EmptyState onClose={close} />
              ) : emailState === "done" ? (
                <EmailSuccess
                  email={email}
                  count={count}
                  onReset={resetEmail}
                />
              ) : (
                <div className="p-5 sm:p-6 space-y-3">
                  <AnimatePresence initial={false}>
                    {savedBooks.map((book) => (
                      <motion.div
                        key={book.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="group flex gap-3.5 rounded-xl border border-ink/6 bg-white/60 backdrop-blur-md p-3.5 hover:border-gold/30 hover:bg-white/80 transition-all duration-300"
                      >
                        {/* Cover thumb */}
                        <div className="relative size-[4.5rem] flex-shrink-0 overflow-hidden rounded-lg bg-secondary shadow-sm ring-1 ring-ink/6">
                          <Image
                            src={book.cover}
                            alt={`Cover of ${book.title} by ${book.author}`}
                            fill
                            sizes="72px"
                            loading="lazy"
                            className="object-cover"
                          />
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-r from-black/40 via-black/5 to-transparent" />
                        </div>
                        {/* Meta */}
                        <div className="flex-1 min-w-0">
                          {/* Genre badge */}
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.14em] font-medium",
                              book.accent === "gold" && "bg-gold/12 text-gold ring-1 ring-gold/20",
                              book.accent === "mauve" && "bg-mauve/12 text-mauve ring-1 ring-mauve/20",
                              book.accent === "sage" && "bg-sage/12 text-sage ring-1 ring-sage/20",
                            )}
                          >
                            {book.genre}
                          </span>
                          <h4 className="mt-1 font-display text-sm font-medium leading-snug text-ink line-clamp-1">
                            {book.title}
                          </h4>
                          <p className="text-xs italic text-ink/50 line-clamp-1">
                            {book.author}
                          </p>
                          <div className="mt-1.5 text-[0.65rem] text-ink/40">
                            {book.highlight}
                          </div>
                        </div>
                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => remove(book.id)}
                          aria-label={`Remove ${book.title} from reading list`}
                          className="self-start flex size-7 items-center justify-center rounded-full text-ink/25 hover:text-red-700 hover:bg-red-50/80 transition-colors"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Email-me-this-list form — glassmorphism */}
                  <form
                    onSubmit={handleEmailSubmit}
                    className="mt-5 rounded-xl border border-gold/25 bg-gold/[0.06] backdrop-blur-md p-4"
                  >
                    <div className="flex items-center gap-2 text-foreground">
                      <Mail className="size-4 text-gold" />
                      <span className="text-sm font-medium">
                        Email me this list
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      We&apos;ll send a formatted digest of these{" "}
                      {savedBooks.length}{" "}
                      {savedBooks.length === 1 ? "title" : "titles"} to your
                      inbox — no spam, ever.
                    </p>
                    <div className="mt-3 flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@institution.com"
                        aria-label="Your email address"
                        disabled={emailState === "sending"}
                        className="flex-1 min-w-0 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition disabled:opacity-60"
                      />
                      <button
                        type="submit"
                        disabled={emailState === "sending" || !email}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {emailState === "sending" ? (
                          <>
                            <Loader2 className="size-3.5 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send list
                            <ArrowUpRight className="size-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>

                  {/* Clear-all */}
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={clear}
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="size-3" />
                      Clear entire list
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer — glassmorphism */}
            <div className="border-t border-parchment/10 px-5 sm:px-6 py-4 bg-white/30 backdrop-blur-md">
              <div className="flex items-center justify-between text-[0.7rem] text-ink/40">
                <span className="eyebrow">Saved locally on this device</span>
                <span className="font-mono">CP · RL · v1</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ──────────────────────────────────────────
   Empty State
   ────────────────────────────────────────── */

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-8 py-20">
      <div className="relative flex size-20 items-center justify-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/25 backdrop-blur-sm">
        <BookMarked className="size-8" />
        <div className="absolute inset-0 rounded-full ring-1 ring-gold/15 animate-pulse-glow" />
      </div>
      <h3 className="mt-6 font-display text-xl font-medium text-ink">
        Your shelf is empty.
      </h3>
      <p className="mt-2 text-sm text-ink/50 text-pretty max-w-xs">
        Browse the catalogue and tap the bookmark icon on any title to save it
        here. Your list stays on this device for next time.
      </p>
      <a
        href="#catalogue"
        onClick={onClose}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-parchment hover:bg-ink/90 transition-colors shadow-[0_6px_20px_-4px_rgba(27,27,27,0.3)]"
      >
        Browse the catalogue
        <ArrowUpRight className="size-3.5" />
      </a>
    </div>
  );
}

/* ──────────────────────────────────────────
   Email Success
   ────────────────────────────────────────── */

function EmailSuccess({
  email,
  count,
  onReset,
}: {
  email: string;
  count: number;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-8 py-16">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
        className="flex size-20 items-center justify-center rounded-full bg-gold/15 text-gold ring-2 ring-gold/40 shadow-[0_10px_40px_-10px_rgba(197,160,89,0.4)] backdrop-blur-sm"
      >
        <Check className="size-9" strokeWidth={2.5} />
      </motion.div>
      <h3 className="mt-6 font-display text-2xl font-medium text-ink">
        List saved.
      </h3>
      <p className="mt-2 text-sm text-ink/50 text-pretty max-w-sm">
        This is a portfolio demo, so no email has actually been sent to{" "}
        <span className="font-mono text-ink">{email}</span>. Your selection of{" "}
        <span className="font-medium text-ink">{count}</span>{" "}
        {count === 1 ? "title" : "titles"} is saved locally on this device
        and stays in the reading list above.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 text-sm font-medium text-gold hover:text-gold/80 transition-colors inline-flex items-center gap-1"
      >
        Send to another address
        <ArrowUpRight className="size-3.5" />
      </button>
    </div>
  );
}

export default ReadingListProvider;
