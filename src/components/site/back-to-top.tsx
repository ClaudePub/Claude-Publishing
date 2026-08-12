"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * BackToTop — a floating circular button that appears after the user scrolls
 * past 600px. Shows a gold SVG progress ring indicating scroll percentage,
 * smooth-scrolls to the top on click, and animates in/out with Framer Motion.
 * On mobile the button sits slightly higher to avoid overlapping the footer.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollY > 600);
      setProgress(docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  // SVG circle math for progress ring
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.92 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-8 right-8 z-40 flex size-12 items-center justify-center rounded-full bg-ink/90 text-parchment shadow-[0_8px_30px_-8px_rgba(27,27,27,0.4)] backdrop-blur-sm hover:bg-ink transition-colors duration-300 group sm:bottom-10 sm:right-10 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
        >
          {/* Progress ring */}
          <svg
            className="absolute inset-0 size-12 -rotate-90"
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r={radius}
              stroke="rgba(197, 160, 89, 0.15)"
              strokeWidth="2"
              fill="none"
            />
            <motion.circle
              cx="22"
              cy="22"
              r={radius}
              stroke="#C5A059"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.15, ease: "linear" }}
            />
          </svg>
          <ArrowUp className="size-4 text-gold group-hover:translate-y-[-2px] transition-transform duration-300" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default BackToTop;
