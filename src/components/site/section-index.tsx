import { cn } from "@/lib/utils";

interface SectionIndexProps {
  /** 1-based index of this section in the page order. */
  index: number;
  /** Total number of sections on the page. */
  total?: number;
  /** Optional label shown next to the number, e.g. "HERITAGE". */
  label?: string;
  className?: string;
}

/**
 * SectionIndex — a small editorial "01 / 27 · HERITAGE" marker.
 *
 * Renders as a flex row with the numeric index in gold tabular-nums,
 * a thin gold rule, and an optional uppercase label. Designed to sit
 * at the top-right of a section header to reinforce the editorial
 * newspaper feel of the page.
 */
export function SectionIndex({
  index,
  total = 27,
  label,
  className,
}: SectionIndexProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-end gap-0.5 select-none",
        className
      )}
      aria-hidden
    >
      <div className="flex items-baseline gap-1.5">
        <span className="section-index">
          {String(index).padStart(2, "0")}
        </span>
        <span className="text-[0.55rem] text-gold/40 tabular-nums">
          / {String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="section-index-rule" />
      {label && (
        <span className="mt-1 text-[0.55rem] uppercase tracking-[0.22em] text-muted-foreground/70 font-medium">
          {label}
        </span>
      )}
    </div>
  );
}

export default SectionIndex;
