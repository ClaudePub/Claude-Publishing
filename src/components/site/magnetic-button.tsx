"use client";

import { useRef, useCallback, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  /** How strongly the button follows the cursor (0–1). Default: 0.25 */
  strength?: number;
  /** Max pixel displacement. Default: 12 */
  maxDistance?: number;
  /** Whether to also apply the ripple effect on click. Default: true */
  ripple?: boolean;
}

const springConfig = {
  type: "spring" as const,
  stiffness: 350,
  damping: 20,
  mass: 0.5,
};

const restVariants: Variants = {
  rest: { x: 0, y: 0 },
};

/**
 * MagneticButton — a reusable button wrapper that adds a subtle
 * magnetic "pull" effect toward the cursor.
 *
 * - Tracks mouse position relative to button center
 * - Translates button slightly toward cursor (within maxDistance)
 * - Returns to origin on mouse leave with spring animation
 * - Optionally adds a gold ripple effect on click
 * - Uses motion.button from Framer Motion
 */
export function MagneticButton({
  children,
  strength = 0.25,
  maxDistance = 12,
  ripple = true,
  className,
  onMouseMove,
  onMouseLeave,
  onClick,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const node = ref.current;
      if (!node) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Distance from cursor to button center
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      // Apply strength and clamp to maxDistance
      let moveX = dx * strength;
      let moveY = dy * strength;

      const dist = Math.sqrt(moveX * moveX + moveY * moveY);
      if (dist > maxDistance) {
        const scale = maxDistance / dist;
        moveX *= scale;
        moveY *= scale;
      }

      setPosition({ x: moveX, y: moveY });
      onMouseMove?.(e);
    },
    [strength, maxDistance, onMouseMove]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      setPosition({ x: 0, y: 0 });
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (ripple) {
        const node = ref.current;
        if (node) {
          const rect = node.getBoundingClientRect();
          const rippleX = e.clientX - rect.left;
          const rippleY = e.clientY - rect.top;

          const span = document.createElement("span");
          span.className = "ripple-child";
          span.style.cssText = `
            position: absolute;
            left: ${rippleX}px;
            top: ${rippleY}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(197, 160, 89, 0.35);
            transform: translate(-50%, -50%);
            pointer-events: none;
            animation: magnetic-ripple 0.6s ease-out forwards;
          `;

          node.appendChild(span);
          span.addEventListener("animationend", () => span.remove());
        }
      }
      onClick?.(e);
    },
    [ripple, onClick]
  );

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      animate={{ x: position.x, y: position.y }}
      transition={springConfig}
      variants={restVariants}
      initial="rest"
      className={cn("relative overflow-hidden", className)}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

export default MagneticButton;
