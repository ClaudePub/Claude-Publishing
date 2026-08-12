"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    damping: 30,
    stiffness: 200,
    mass: 0.5,
  });
  const springY = useSpring(mouseY, {
    damping: 30,
    stiffness: 200,
    mass: 0.5,
  });

  useEffect(() => {
    // Only active on desktop (fine pointer)
    if (!window.matchMedia("(pointer: fine)").matches) return;
    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed pointer-events-none z-0 rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        width: 300,
        height: 300,
        background:
          "radial-gradient(circle, rgba(197,160,89,0.06) 0%, transparent 70%)",
      }}
      aria-hidden="true"
    />
  );
}

export default CursorGlow;
