"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * LoadingScreen — a brief, elegant intro animation shown on first load.
 *
 * The Claude Publishing mark draws itself with a sweeping gold stroke
 * (evoking a quill signing a manuscript), the wordmark fades in beneath,
 * and a thin gold rule "writes" across the width — similar in spirit to
 * the Claude (Anthropic) fable/loading aesthetic: calm, deliberate,
 * ink-on-paper.
 *
 * Persists ~2.4s then fades. Dismissed early if the user presses a key
 * or clicks. After the first session display, a sessionStorage flag
 * suppresses it for subsequent in-app navigations within the same tab.
 */
const STORAGE_KEY = "cp-loaded-once";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Only show on the first load of a session
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(STORAGE_KEY, "1");
    }, 2600);

    const onKey = () => {
      setVisible(false);
      sessionStorage.setItem(STORAGE_KEY, "1");
      clearTimeout(timer);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onKey);

    // Prevent body scroll while loading
    if (visible) document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onKey);
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          role="status"
          aria-live="polite"
          aria-label="Loading Claude Publishing"
        >
          {/* Ambient gradient */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden
            style={{
              background:
                "radial-gradient(700px 400px at 50% 45%, rgba(197,160,89,0.12), transparent 70%)",
            }}
          />

          <div className="relative flex flex-col items-center gap-6">
            {/* Animated mark — quill draws the book */}
            <svg
              width="84"
              height="84"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Outer ring — draws first */}
              <motion.circle
                cx="24"
                cy="24"
                r="22.5"
                stroke="#1B1B1B"
                strokeOpacity="0.18"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeInOut" }}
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
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
              />

              {/* Left book page — drawn with quill motion */}
              <motion.path
                d="M24 16C20.5 14 16 13.5 12 14.5C11.8 19 12.5 23 15 26C18 25 21.5 24 24 22.5V16Z"
                stroke="#1B1B1B"
                strokeWidth="1.4"
                strokeLinejoin="round"
                strokeOpacity="0.85"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
              />
              {/* Right book page */}
              <motion.path
                d="M24 16C27.5 14 32 13.5 36 14.5C36.2 19 35.5 23 33 26C30 25 26.5 24 24 22.5V16Z"
                stroke="#1B1B1B"
                strokeWidth="1.4"
                strokeLinejoin="round"
                strokeOpacity="0.85"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.7, ease: "easeInOut" }}
              />

              {/* Spine */}
              <motion.path
                d="M24 15.5V30"
                stroke="#1B1B1B"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 1.1, ease: "easeInOut" }}
              />

              {/* Gold quill feather — the "writing" element */}
              <motion.path
                d="M24 12C22 14 20.5 16.5 20 19.5C21.5 18.5 23 17.5 24 16C25 17.5 26.5 18.5 28 19.5C27.5 16.5 26 14 24 12Z"
                fill="#C5A059"
                fillOpacity="0.9"
                stroke="#C5A059"
                strokeWidth="0.5"
                strokeLinejoin="round"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "24px 16px" }}
              />

              {/* Convergence node */}
              <motion.circle
                cx="24"
                cy="24"
                r="1.8"
                fill="#C5A059"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1.7 }}
              />
            </svg>

            {/* Wordmark — fades in letter by letter */}
            <div className="flex flex-col items-center gap-1">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="font-display text-2xl font-semibold tracking-tight text-foreground"
              >
                Claude{" "}
                <span className="text-gradient-gold italic">Publishing</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="eyebrow text-[0.6rem] text-muted-foreground"
                style={{ letterSpacing: "0.34em" }}
              >
                Est. 1923 · Heritage · Intelligence
              </motion.div>
            </div>

            {/* Writing rule — gold line that "writes" across */}
            <div className="relative h-px w-48 bg-border/60 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold via-gold to-transparent"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, delay: 0.4, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingScreen;
