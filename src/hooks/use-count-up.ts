"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Count-up animation that triggers when the element enters the viewport.
 * Supports numeric values with optional prefix/suffix and thousand separators.
 *
 * @example
 * const ref = useCountUp({ end: 12400, duration: 1800 });
 * <span ref={ref}>0</span>
 */
export function useCountUp<T extends HTMLElement = HTMLSpanElement>(
  options: {
    end: number;
    duration?: number;
    start?: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    separator?: boolean;
    once?: boolean;
  }
) {
  const {
    end,
    duration = 1600,
    start = 0,
    decimals = 0,
    prefix = "",
    suffix = "",
    separator = true,
    once = true,
  } = options;

  const ref = useRef<T | null>(null);
  const [display, setDisplay] = useState(start);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const fmt = (n: number) => {
      const fixed = n.toFixed(decimals);
      const [intPart, decPart] = fixed.split(".");
      const withSep = separator
        ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : intPart;
      return `${prefix}${decPart ? `${withSep}.${decPart}` : withSep}${suffix}`;
    };

    const run = () => {
      if (once && startedRef.current) return;
      startedRef.current = true;
      const t0 = performance.now();
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const v = start + (end - start) * ease(p);
        setDisplay(v);
        if (p < 1) requestAnimationFrame(tick);
        else setDisplay(end);
      };
      requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            run();
            if (once) io.disconnect();
          } else if (!once) {
            startedRef.current = false;
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [end, duration, start, decimals, prefix, suffix, separator, once]);

  return { ref, display: Math.round(display * 10 ** decimals) / 10 ** decimals, formatted: formatValue(display, decimals, prefix, suffix, separator) };
}

function formatValue(
  v: number,
  decimals: number,
  prefix: string,
  suffix: string,
  separator: boolean
) {
  const fixed = v.toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");
  const withSep = separator
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    : intPart;
  return `${prefix}${decPart ? `${withSep}.${decPart}` : withSep}${suffix}`;
}
