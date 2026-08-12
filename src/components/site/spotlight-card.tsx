"use client";

import { useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Spotlight intensity (0–1). Default: 0.08 */
  intensity?: number;
  /** Spotlight color in rgba format. Default: "197, 160, 89" (gold) */
  colorRgb?: string;
}

/**
 * SpotlightCard — a reusable card wrapper that adds a cursor-following
 * gold spotlight effect.
 *
 * - Tracks cursor position relative to the card via onMouseMove
 * - Sets `--spot-x` and `--spot-y` CSS custom properties
 * - Renders a radial-gradient overlay that follows the cursor
 * - Overlay is invisible by default, fades in on hover
 * - Uses motion.div from Framer Motion for smooth transitions
 * - Accepts all standard div props (className, onClick, etc.)
 */
export function SpotlightCard({
  children,
  intensity = 0.08,
  colorRgb = "197, 160, 89",
  className,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      node.style.setProperty("--spot-x", `${x}px`);
      node.style.setProperty("--spot-y", `${y}px`);

      // Call consumer's onMouseMove if provided
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setHovered(true);
      onMouseEnter?.(e);
    },
    [onMouseEnter]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setHovered(false);
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn("relative overflow-hidden", className)}
      {...rest}
    >
      {/* Spotlight overlay — radial-gradient that follows cursor */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(${colorRgb}, ${intensity}) 0%, transparent 70%)`,
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        aria-hidden="true"
      />
      {/* Content */}
      {children}
    </motion.div>
  );
}

export default SpotlightCard;
