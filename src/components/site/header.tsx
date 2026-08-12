"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { ClaudeLogo } from "@/components/site/claude-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReadingListHeaderButton } from "@/components/site/reading-list";
import { CommandPalette, SearchButton } from "@/components/site/command-palette";

const NAV_LINKS = [
  { href: "#top", label: "Heritage" },
  { href: "#leadership", label: "Leadership" },
  { href: "#process", label: "Process" },
  { href: "#catalogue", label: "Catalogue" },
  { href: "#recommendations", label: "Compass" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#awards", label: "Awards" },
  { href: "#pricing", label: "Tiers" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Header — sticky nav that detects when it overlays the dark hero
 * and switches to light-on-dark text automatically. Scroll-aware
 * blur + border transition. Includes theme toggle and mobile drawer.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Persist theme to localStorage + apply .dark class
  useEffect(() => {
    const stored = localStorage.getItem("cp-theme");
    if (stored === "dark") setDark(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("cp-theme", dark ? "dark" : "light");
  }, [dark]);

  // Hero is now light (parchment). When the header is transparent and
  // NOT scrolled, we still want dark ink text against the parchment hero.
  // Once scrolled, the header gets a backdrop-blur and uses theme tokens.
  const overHero = !scrolled;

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
          href="#top"
          className="flex items-center transition-transform duration-300 hover:scale-[1.02]"
          aria-label="Claude Publishing — home"
        >
          <ClaudeLogo
            variant={dark ? "light" : "dark"}
            size={34}
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "relative px-3.5 py-2 text-sm font-medium transition-colors group",
                dark
                  ? "text-parchment/70 hover:text-parchment"
                  : "text-foreground/75 hover:text-foreground"
              )}
            >
              {l.label}
              <span
                className={cn(
                  "absolute left-3.5 right-3.5 -bottom-0.5 h-px scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300",
                  overHero ? "bg-gold" : "bg-gold"
                )}
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <SearchButton overHero={dark} />
          <ReadingListHeaderButton overHero={dark} />

          <Button
            variant="ghost"
            size="icon"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setDark((d) => !d)}
            className={cn(
              "hidden sm:inline-flex hover:bg-secondary/60",
              dark
                ? "text-parchment/70 hover:text-parchment"
                : "text-foreground/70 hover:text-foreground"
            )}
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>

          <Button
            asChild
            className={cn(
              "hidden sm:inline-flex rounded-full px-5 font-medium tracking-wide",
              dark
                ? "bg-gold text-ink hover:bg-gold/90"
                : "bg-ink text-parchment hover:bg-ink/90"
            )}
          >
            <a href="/dashboard">
              Access the Dashboard
              <span className="ml-1 text-gold">→</span>
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "lg:hidden",
              dark ? "text-parchment" : "text-foreground"
            )}
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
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
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="size-5" />
                </Button>
              </div>
              <div className="flex flex-col p-3">
                {NAV_LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                    className="px-4 py-3.5 rounded-lg text-base font-medium text-foreground/80 hover:text-foreground hover:bg-secondary/60 transition-colors"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto p-5 border-t border-border space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-foreground/70"
                  onClick={() => setDark((d) => !d)}
                >
                  {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
                  {dark ? "Light mode" : "Dark mode"}
                </Button>
                <Button
                  asChild
                  className="w-full bg-ink text-parchment hover:bg-ink/90 rounded-full"
                >
                  <a href="#dashboard" onClick={() => setMobileOpen(false)}>
                    Access the Dashboard →
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Palette — global search modal (Cmd+K) */}
      <CommandPalette />
    </header>
  );
}

export default Header;
