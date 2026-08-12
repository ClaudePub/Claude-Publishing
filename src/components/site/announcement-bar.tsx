"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "cp-announcement-dismissed";

/**
 * AnnouncementBar — a slim, normal-flow banner showing a single honest
 * message. Sits below the fixed header (cleared via `mt-16 sm:mt-20`)
 * and scrolls away with the page content, so it never permanently
 * overlaps the hero the way the previous fixed variant did.
 *
 *  - One honest line. No fabricated "#1 Amazon" claims, no fake awards.
 *  - Diamond separators are aria-hidden (decorative).
 *  - Container carries an `aria-label` so screen readers announce it
 *    as a distinct region.
 *  - Dismissible via the small ✕ on the right; the choice persists to
 *    localStorage so it stays dismissed for returning visitors.
 *  - No marquee, so there's nothing to disable for prefers-reduced-motion.
 */
export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Read the persisted dismissal after mount to avoid SSR mismatch.
  useEffect(() => {
    setMounted(true);
    setDismissed(localStorage.getItem(STORAGE_KEY) === "true");
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* storage may be unavailable (private mode) — fail quietly */
    }
  };

  if (mounted && dismissed) return null;

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          key="announcement-bar"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20 overflow-hidden border-b border-gold/15 bg-gold/[0.06]"
          role="region"
          aria-label="Site announcement"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-5 sm:px-8 py-2">
            <span aria-hidden="true" className="text-gold text-[0.6rem]">
              ◆
            </span>
            <p className="text-xs sm:text-[0.8rem] font-medium tracking-wide text-foreground/80 text-center">
              Now accepting manuscripts for our Spring 2025 catalogue.
            </p>
            <span aria-hidden="true" className="text-gold text-[0.6rem]">
              ◆
            </span>
            <button
              type="button"
              onClick={handleDismiss}
              className="ml-2 inline-flex size-5 items-center justify-center rounded-full text-foreground/40 transition-colors hover:text-foreground hover:bg-foreground/5"
              aria-label="Dismiss announcement"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1l8 8M9 1l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AnnouncementBar;
