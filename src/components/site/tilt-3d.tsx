"use client";

import { useRef, useCallback, type ReactNode } from "react";

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. Default 8. */
  max?: number;
}

/**
 * Tilt3D — a cursor-aware 3D perspective tilt wrapper.
 *
 * Sets `--tilt-x` and `--tilt-y` CSS custom properties on the inner
 * element based on the cursor position relative to the element's center.
 * Pair with the `.book-tilt-3d` class (defined in globals.css) which
 * consumes those variables inside a `perspective()` transform.
 *
 * Respects `prefers-reduced-motion` by skipping the tilt entirely.
 */
export function Tilt3D({ children, className = "", max = 8 }: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node) return;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const rect = node.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width; // 0..1
      const py = (e.clientY - rect.top) / rect.height; // 0..1
      // Center-relative: -0.5 .. 0.5
      const dx = px - 0.5;
      const dy = py - 0.5;
      // Yaw (rotateY) responds to horizontal cursor; pitch (rotateX) to vertical.
      // Sign chosen so the surface appears to "lean toward" the cursor.
      node.style.setProperty("--tilt-y", `${dx * max}deg`);
      node.style.setProperty("--tilt-x", `${-dy * max}deg`);
    },
    [max]
  );

  const onLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--tilt-x", "0deg");
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`book-tilt-3d ${className}`}
    >
      {children}
    </div>
  );
}

export default Tilt3D;
