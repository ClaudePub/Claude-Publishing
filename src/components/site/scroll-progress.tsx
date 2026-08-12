"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgress — an enhanced thin progress bar fixed to the top of the viewport
 * that fills as the user scrolls down the page.
 *
 * Enhancements over the original:
 * - Three-stop gradient: gold → mauve → sage that reveals as you scroll
 * - Subtle glow/shadow underneath the bar that intensifies with progress
 * - Uses Framer Motion's useScroll + useSpring for a smooth, eased motion
 * - Hidden when at the very top
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Glow layer — a soft diffused light underneath the bar */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[6px] origin-left z-[59] pointer-events-none bg-gradient-to-r from-gold/30 via-mauve/25 to-sage/20 blur-[3px]"
      />

      {/* Main progress bar — sits above the sticky header (z-60) */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-gold via-mauve to-sage"
      />
    </>
  );
}

export default ScrollProgress;
