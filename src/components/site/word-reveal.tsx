"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordRevealProps {
  /** The text to reveal word-by-word */
  text: string;
  /** Base class applied to the wrapper */
  className?: string;
  /** Class applied to each word span */
  wordClassName?: string;
  /** Delay between each word (seconds). Default: 0.08 */
  stagger?: number;
  /** Initial delay before first word appears (seconds). Default: 0 */
  delay?: number;
  /** Whether to split by characters instead of words. Default: false */
  byChar?: boolean;
  /** Whether to highlight certain words with gold gradient. Pass word indices. */
  highlightIndices?: number[];
  /** Tag to render as. Default: "p" */
  as?: "p" | "h1" | "h2" | "h3" | "span" | "div";
}

/**
 * WordReveal — animates text word-by-word (or char-by-char) with a
 * staggered fade-up effect. Triggered when the element scrolls into view.
 *
 * Usage:
 *   <WordReveal text="A Century of Literary Excellence" as="h2" className="font-display text-4xl" highlightIndices={[3, 4]} />
 */
export function WordReveal({
  text,
  className,
  wordClassName,
  stagger = 0.08,
  delay = 0,
  byChar = false,
  highlightIndices,
  as: Tag = "p",
}: WordRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const units = byChar ? text.split("") : text.split(" ");

  return (
    <Tag ref={ref as React.Ref<never>} className={cn("flex flex-wrap", className)}>
      {units.map((unit, i) => {
        const isHighlighted = highlightIndices?.includes(i);
        return (
          <motion.span
            key={`${unit}-${i}`}
            initial={{ opacity: 0, y: "0.35em" }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: "0.35em" }}
            transition={{
              duration: 0.55,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className={cn(
              "inline-block",
              !byChar && i < units.length - 1 && "mr-[0.3em]",
              isHighlighted && "text-gradient-gold italic",
              wordClassName
            )}
          >
            {unit}
          </motion.span>
        );
      })}
    </Tag>
  );
}

export default WordReveal;
