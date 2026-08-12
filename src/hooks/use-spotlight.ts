"use client";

import { useCallback, useRef } from "react";

/**
 * useSpotlight — tracks mouse position relative to an element
 * and sets CSS custom properties --spot-x and --spot-y for the
 * `.spotlight-hover` CSS utility (radial gold glow follows cursor).
 *
 * Usage:
 *   const ref = useSpotlight<HTMLDivElement>();
 *   return <div ref={ref} className="spotlight-hover ...">...</div>;
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<T>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);

  const callbackRef = useCallback(
    (node: T | null) => {
      ref.current = node;
      if (node) {
        node.addEventListener("mousemove", (e) => {
          const rect = node.getBoundingClientRect();
          node.style.setProperty("--spot-x", `${(e as MouseEvent).clientX - rect.left}px`);
          node.style.setProperty("--spot-y", `${(e as MouseEvent).clientY - rect.top}px`);
        });
      }
    },
    []
  );

  return { ref: callbackRef, onMouseMove };
}
