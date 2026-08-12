"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * ScrollProgress — a thin gold progress bar fixed to the top of the viewport
 * that fills as the user scrolls down the page. Uses Framer Motion's useScroll
 * + useSpring for a smooth, eased motion. Hidden when at the very top.
 *
 * Also renders a "Back to top" floating button that fades in once the user
 * has scrolled past the hero (~720px). Button is keyboard accessible,
 * respects reduced-motion, and uses smooth scroll.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show button after the user has scrolled past ~1.2 viewports
      setShowTop(window.scrollY > 720);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Progress bar — sits above the sticky header (z-60) */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-gold via-mauve to-sage"
      />

      {/* Back-to-top floating button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="back-to-top"
            onClick={scrollTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.92 }}
            className="fixed bottom-6 right-6 z-50 flex size-11 items-center justify-center rounded-full border border-gold/40 bg-ink/90 text-gold backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(27,27,27,0.5)] hover:border-gold hover:bg-ink hover:shadow-[0_14px_40px_-10px_rgba(197,160,89,0.4)] transition-colors"
          >
            <ArrowUp className="size-4" />
            <span className="sr-only">Scroll back to top</span>
            {/* Subtle ring pulse */}
            <span
              aria-hidden
              className="absolute inset-0 rounded-full ring-1 ring-gold/20 animate-pulse-glow pointer-events-none"
            />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export default ScrollProgress;
