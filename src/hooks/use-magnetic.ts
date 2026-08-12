"use client";

import { useCallback, useRef } from "react";

/**
 * useMagnetic — creates a subtle cursor-following "magnetic" effect
 * on a button/CTA element. Sets CSS vars --mx / --my for `.magnetic-btn`.
 *
 * The element gently shifts toward the cursor within a threshold radius,
 * creating a premium "pull" feel. Returns to origin on mouse leave.
 *
 * Usage:
 *   const magnetic = useMagnetic<HTMLButtonElement>({ strength: 0.3 });
 *   return <button ref={magnetic.ref} className="magnetic-btn ...">CTA</button>;
 */
interface MagneticOptions {
  /** How strongly the element follows the cursor (0–1). Default: 0.25 */
  strength?: number;
  /** Max pixel displacement. Default: 12 */
  maxDistance?: number;
}

export function useMagnetic<T extends HTMLElement = HTMLButtonElement>(
  options: MagneticOptions = {}
) {
  const { strength = 0.25, maxDistance = 12 } = options;
  const ref = useRef<T | null>(null);

  const callbackRef = useCallback(
    (node: T | null) => {
      ref.current = node;
      if (!node) return;

      const onMove = (e: MouseEvent) => {
        const rect = node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const mx = Math.max(-maxDistance, Math.min(maxDistance, dx * strength));
        const my = Math.max(-maxDistance, Math.min(maxDistance, dy * strength));
        node.style.setProperty("--mx", `${mx}px`);
        node.style.setProperty("--my", `${my}px`);
      };

      const onLeave = () => {
        node.style.setProperty("--mx", "0px");
        node.style.setProperty("--my", "0px");
      };

      node.addEventListener("mousemove", onMove);
      node.addEventListener("mouseleave", onLeave);
    },
    [strength, maxDistance]
  );

  return { ref: callbackRef };
}
