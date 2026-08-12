"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "cp-loading-shown";

/**
 * LoadingScreen — a brief, elegant intro shown on first load of a
 * browser session.
 *
 * The Claude Publishing mark "writes" itself in ~450ms via SVG path
 * stroke animation, the wordmark fades in beneath it, and the whole
 * overlay fades out by 600ms. A small "Skip" button in the bottom
 * right lets impatient users dismiss it immediately. Body scroll is
 * locked only for the duration of the visible animation.
 *
 * Honours `prefers-reduced-motion`: when set, the mark renders
 * statically and the overlay fades after 200ms.
 *
 * Persists a sessionStorage flag so the intro plays at most once per
 * session — subsequent in-app navigations within the same tab skip it.
 */
export function LoadingScreen() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Skip entirely if already shown this session.
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setVisible(false);
      return;
    }

    const totalMs = reduceMotion ? 220 : 620;
    const fadeMs = reduceMotion ? 200 : 420;

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(STORAGE_KEY, "1");
    }, totalMs);

    const dismiss = () => {
      setVisible(false);
      sessionStorage.setItem(STORAGE_KEY, "1");
      clearTimeout(timer);
    };

    window.addEventListener("keydown", dismiss);

    // Lock body scroll only while the overlay is visible. We unlock
    // immediately after the dismiss timer fires (the AnimatePresence
    // exit handles the visual fade).
    document.body.style.overflow = "hidden";
    const unlock = setTimeout(
      () => {
        document.body.style.overflow = "";
      },
      Math.min(totalMs, 600)
    );

    return () => {
      clearTimeout(timer);
      clearTimeout(unlock);
      window.removeEventListener("keydown", dismiss);
      document.body.style.overflow = "";
    };
  }, [reduceMotion]);

  const handleSkip = () => {
    setVisible(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          role="status"
          aria-live="polite"
          aria-label="Loading Claude Publishing"
        >
          {/* Soft ambient gradient — static */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(560px 320px at 50% 45%, rgba(197,160,89,0.10), transparent 70%)",
            }}
          />

          <div className="relative flex flex-col items-center gap-5">
            {/* Logo mark — quill writes the open book */}
            <svg
              width="72"
              height="72"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Outer ring — institutional frame */}
              <motion.circle
                cx="24"
                cy="24"
                r="22.5"
                stroke="#1B1B1B"
                strokeOpacity="0.18"
                strokeWidth="1"
                fill="none"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.32, ease: "easeInOut" }}
              />
              {/* Inner gold ring */}
              <motion.circle
                cx="24"
                cy="24"
                r="20"
                stroke="#C5A059"
                strokeOpacity="0.25"
                strokeWidth="0.6"
                fill="none"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.32, delay: 0.08, ease: "easeInOut" }}
              />

              {/* Left book page */}
              <motion.path
                d="M24 16C20.5 14 16 13.5 12 14.5C11.8 19 12.5 23 15 26C18 25 21.5 24 24 22.5V16Z"
                stroke="#1B1B1B"
                strokeWidth="1.4"
                strokeLinejoin="round"
                strokeOpacity="0.85"
                fill="none"
                initial={reduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.28, delay: 0.12, ease: "easeInOut" }}
              />
              {/* Right book page */}
              <motion.path
                d="M24 16C27.5 14 32 13.5 36 14.5C36.2 19 35.5 23 33 26C30 25 26.5 24 24 22.5V16Z"
                stroke="#1B1B1B"
                strokeWidth="1.4"
                strokeLinejoin="round"
                strokeOpacity="0.85"
                fill="none"
                initial={reduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.28, delay: 0.2, ease: "easeInOut" }}
              />

              {/* Spine */}
              <motion.path
                d="M24 15.5V30"
                stroke="#1B1B1B"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={reduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.14, delay: 0.3, ease: "easeInOut" }}
              />

              {/* Gold quill feather */}
              <motion.path
                d="M24 12C22 14 20.5 16.5 20 19.5C21.5 18.5 23 17.5 24 16C25 17.5 26.5 18.5 28 19.5C27.5 16.5 26 14 24 12Z"
                fill="#C5A059"
                fillOpacity="0.9"
                stroke="#C5A059"
                strokeWidth="0.5"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.18, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "24px 16px" }}
              />

              {/* Convergence node */}
              <motion.circle
                cx="24"
                cy="24"
                r="1.8"
                fill="#C5A059"
                initial={reduceMotion ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.12, delay: 0.42 }}
              />
            </svg>

            {/* Wordmark — left-to-right mask reveal */}
            <div className="relative overflow-hidden">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.18 }}
                className="font-display text-xl font-semibold tracking-tight text-foreground"
              >
                Claude{" "}
                <span className="text-gradient-gold italic">Publishing</span>
              </motion.div>
              {/* Left-to-right reveal sweep — moves across the wordmark */}
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-0 bg-background"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 0.42, delay: 0.12, ease: "easeInOut" }}
                />
              )}
            </div>

            {/* Hairline rule — writes across quickly */}
            <div className="relative h-px w-32 bg-border/60 overflow-hidden" aria-hidden="true">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold via-gold to-transparent"
                initial={reduceMotion ? false : { width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.36, delay: 0.16, ease: "easeInOut" }}
                style={reduceMotion ? { width: "100%" } : undefined}
              />
            </div>
          </div>

          {/* Skip button — small, bottom-right */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-xs font-medium text-foreground/70 hover:text-foreground hover:bg-secondary hover:border-gold/40 transition-colors"
            aria-label="Skip intro animation"
          >
            Skip
            <span aria-hidden="true">→</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingScreen;
