"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Wraps the application in a Framer Motion config that respects the
 * user's `prefers-reduced-motion` setting. When reduced motion is
 * requested, transform and layout animations are disabled while
 * content remains fully visible (no permanent opacity:0 states).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export default MotionProvider;
