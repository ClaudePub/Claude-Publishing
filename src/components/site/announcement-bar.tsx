"use client";

import { useState, useSyncExternalStore, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const STORAGE_KEY = "claude-announcement-dismissed";

const ANNOUNCEMENTS = [
  "New: The Vitality Protocol debuts at #1 Amazon Wellness",
  "Open: Agency portal applications for Q3 2025",
  "Event: Editorial Intelligence Summit — September 14, New York",
  "Report: 81% of 2024 launches achieved Top-3 placement",
];

const DIAMOND = "◆";

/**
 * Read localStorage dismissal state via useSyncExternalStore
 * to avoid SSR hydration mismatch and the lint rule against
 * calling setState inside useEffect.
 */
function useIsDismissed() {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const handler = (e: StorageEvent) => {
        if (e.key === STORAGE_KEY) onStoreChange();
      };
      window.addEventListener("storage", handler);
      return () => window.removeEventListener("storage", handler);
    },
    []
  );

  const getSnapshot = useCallback(() => {
    return localStorage.getItem(STORAGE_KEY) === "true";
  }, []);

  const getServerSnapshot = useCallback(() => true, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Announcement / Ticker Bar — a slim notification bar that sits
 * just below the header, showing rotating announcements in a
 * marquee-style scroll with gold diamond dividers.
 */
export function AnnouncementBar() {
  const isDismissed = useIsDismissed();
  const [dismissed, setDismissed] = useState(isDismissed);

  // Sync local state when the external snapshot changes (e.g. another tab)
  if (isDismissed !== dismissed && isDismissed) {
    setDismissed(true);
  }

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem(STORAGE_KEY, "true");
  };

  // Build the marquee content — repeat announcements 3× for seamless scroll
  const marqueeText = Array.from({ length: 3 })
    .map(() =>
      ANNOUNCEMENTS.map((a) => a).join(` ${DIAMOND} `)
    )
    .join(` ${DIAMOND} `);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          key="announcement-bar"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-16 sm:top-20 z-[45] overflow-hidden border-b border-gold/15 bg-gold/[0.06]"
        >
          <div className="relative flex items-center py-1.5">
            {/* Marquee container */}
            <div className="flex-1 overflow-hidden">
              <div className="animate-marquee-fast flex whitespace-nowrap">
                <span className="mr-8 inline-block text-[0.7rem] font-medium tracking-wide text-gold/80">
                  {marqueeText}
                </span>
                {/* Duplicate for seamless loop */}
                <span className="mr-8 inline-block text-[0.7rem] font-medium tracking-wide text-gold/80">
                  {marqueeText}
                </span>
              </div>
            </div>

            {/* Dismiss button */}
            <button
              onClick={handleDismiss}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full p-0.5 text-gold/50 transition-colors hover:text-gold hover:bg-gold/10"
              aria-label="Dismiss announcement"
            >
              <X className="size-3" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AnnouncementBar;
