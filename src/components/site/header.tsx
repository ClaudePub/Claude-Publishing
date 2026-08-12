"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ArrowRight } from "lucide-react";
import { ClaudeLogo } from "@/components/site/claude-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReadingListHeaderButton } from "@/components/site/reading-list";
import { CommandPalette, SearchButton } from "@/components/site/command-palette";
import { useTheme } from "@/components/site/theme-provider";

const NAV_LINKS = [
  { href: "/heritage", label: "Heritage" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/process", label: "Process" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/journal", label: "Journal" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
] as const;

/**
 * Header — sticky site chrome.
 *
 * Uses the central `useTheme` hook from `@/components/site/theme-provider`
 * (no local dark state, no manual `document.documentElement.classList`
 * toggling). Light mode is the brand default; the toggle is visible at
 * every breakpoint, including mobile.
 *
 * The header is transparent over the (always-light) hero and acquires a
 * parchment `bg-background/85 backdrop-blur-xl` once the user scrolls.
 * Text colour is always `text-foreground` — it reacts to the active
 * theme automatically.
 *
 * The mobile drawer is a proper modal: focus is moved to the close
 * button on open, Tab/Shift-Tab is trapped inside, Escape dismisses,
 * and focus is restored to the trigger on close.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // The provider initialises `theme` to "light" on SSR/first paint;
  // wait for mount before reading it so the icon and aria-label match
  // the actual persisted choice (avoids a brief wrong-icon flash).
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const isDark = mounted && theme === "dark";
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-[0_8px_30px_-12px_rgba(27,27,27,0.12)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 h-16 sm:h-20">
        <a
          href="/"
          className="flex items-center transition-transform duration-300 hover:scale-[1.02]"
          aria-label="Claude Publishing — home"
        >
          <ClaudeLogo variant={isDark ? "light" : "dark"} size={34} />
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-3.5 py-2 text-sm font-medium text-foreground/75 hover:text-foreground transition-colors group"
            >
              {l.label}
              <span
                aria-hidden="true"
                className="absolute left-3.5 right-3.5 -bottom-0.5 h-px scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-gold"
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <SearchButton overHero={false} />
          <ReadingListHeaderButton overHero={false} />

          {/* Theme toggle — visible at every breakpoint */}
          <Button
            variant="ghost"
            size="icon"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggleTheme}
            className="text-foreground/70 hover:text-foreground hover:bg-secondary/60"
          >
            {mounted && isDark ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </Button>

          <Button
            asChild
            className="hidden sm:inline-flex rounded-full px-5 font-medium tracking-wide bg-ink text-parchment hover:bg-ink/90"
          >
            <a href="/submit">
              Submit a manuscript
              <ArrowRight className="size-3.5 ml-1 text-gold" aria-hidden="true" />
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-foreground"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            ref={menuButtonRef}
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </nav>

      {/* Mobile drawer — modal with focus trap + Escape handling */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileDrawer
            onClose={() => {
              setMobileOpen(false);
              // Restore focus to the menu trigger after close.
              requestAnimationFrame(() => menuButtonRef.current?.focus());
            }}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}
      </AnimatePresence>

      {/* Command Palette — global search modal (Cmd+K) */}
      <CommandPalette />
    </header>
  );
}

/**
 * MobileDrawer — a right-side sheet that behaves as a proper modal.
 *
 *  - Auto-focuses the close button on open.
 *  - Traps Tab / Shift-Tab within the drawer.
 *  - Closes on Escape, backdrop click, or link selection.
 *  - Restores focus to the menu trigger on close (handled by parent).
 */
function MobileDrawer({
  onClose,
  isDark,
  onToggleTheme,
}: {
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  // Capture the element that had focus before the drawer opened so we
  // can restore it on close (the parent handles the actual restore
  // call; we just remember the target).
  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement | null;
  }, []);

  // Auto-focus the close button on mount.
  useEffect(() => {
    const t = setTimeout(() => closeBtnRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Escape to close + focus trap on Tab.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const root = drawerRef.current;
      if (!root) return;

      // Collect all focusable elements within the drawer.
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      id="mobile-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] lg:hidden"
    >
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={drawerRef}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
        className="absolute right-0 top-0 h-full w-[82%] max-w-sm bg-background border-l border-border shadow-2xl flex flex-col"
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-border">
          <ClaudeLogo variant="dark" size={30} />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close menu"
            ref={closeBtnRef}
            onClick={onClose}
          >
            <X className="size-5" />
          </Button>
        </div>

        <nav className="flex flex-col p-3 overflow-y-auto branded-scroll" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              onClick={onClose}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 }}
              className="px-4 py-3.5 rounded-lg text-base font-medium text-foreground/80 hover:text-foreground hover:bg-secondary/60 transition-colors"
            >
              {l.label}
            </motion.a>
          ))}
        </nav>

        <div className="mt-auto p-5 border-t border-border space-y-3">
          <Button
            variant="ghost"
            className="w-full justify-start text-foreground/70"
            onClick={onToggleTheme}
          >
            {isDark ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
            {isDark ? "Light mode" : "Dark mode"}
          </Button>
          <Button
            asChild
            className="w-full bg-ink text-parchment hover:bg-ink/90 rounded-full"
          >
            <a href="/submit" onClick={onClose}>
              Submit a manuscript
              <ArrowRight className="size-3.5 ml-1.5 text-gold" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Header;
