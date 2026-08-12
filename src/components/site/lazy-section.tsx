"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const hasIntersectionObserver =
  typeof IntersectionObserver !== "undefined";

interface LazySectionProps {
  children: ReactNode;
  /** Distance from viewport to trigger loading. Default: "400px" */
  rootMargin?: string;
  /** Minimum height placeholder to prevent layout shift. Default: "200px" */
  minHeight?: string;
  /** Optional className for the wrapper */
  className?: string;
}

export function LazySection({
  children,
  rootMargin = "400px",
  minHeight = "200px",
  className,
}: LazySectionProps) {
  const [visible, setVisible] = useState(!hasIntersectionObserver);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visible) return;

    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { rootMargin }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [rootMargin, visible]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ minHeight: visible ? undefined : minHeight }}
    >
      {visible ? children : null}
    </div>
  );
}

export default LazySection;
