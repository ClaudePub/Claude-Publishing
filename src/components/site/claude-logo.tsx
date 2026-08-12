import { cn } from "@/lib/utils";

type LogoVariant = "dark" | "light" | "gold";

interface ClaudeLogoProps {
  /**
   * `dark`  — ink mark on light backgrounds (default nav, light hero).
   * `light` — parchment mark on dark backgrounds (footer, dark sections).
   * `gold`  — single-colour gold premium variation.
   */
  variant?: LogoVariant;
  className?: string;
  showWordmark?: boolean;
  /** Size of the mark in px (height). Wordmark scales relative to it. */
  size?: number;
  /** Optional className for the wordmark stack */
  wordmarkClassName?: string;
}

/**
 * Claude Publishing logo mark.
 *
 * A small open book framed by two quiet institutional rings, with a
 * gold quill feather resting on the spine — a literal nod to the
 * house's literary heritage (Claude Kendall & Co., est. 1923). The
 * mark is intentionally minimal: no decorative nodes, no sunbursts.
 * Just a book, a quill, and a frame.
 *
 * Brand palette:
 *  - ink       #1B1B1B  primary mark, word
 *  - parchment #FCF7F1  mark/word on dark backgrounds
 *  - gold      #C5A059  quill, micro-line
 *  - mauve     #A89ACD  left page edge
 *  - sage      #93A897  right page edge
 *
 * Variants:
 *  - dark  : ink mark on light backgrounds (default nav)
 *  - light : parchment mark on dark backgrounds (footer)
 *  - gold  : single-colour gold premium variation
 */
export function ClaudeLogo({
  variant = "dark",
  className,
  showWordmark = true,
  size = 36,
  wordmarkClassName,
}: ClaudeLogoProps) {
  const isGold = variant === "gold";
  const isLight = variant === "light";

  const ink = isLight ? "#FCF7F1" : isGold ? "#C5A059" : "#1B1B1B";
  const gold = "#C5A059";
  const mauve = isGold ? "#C5A059" : "#A89ACD";
  const sage = isGold ? "#C5A059" : "#93A897";
  const word = isLight ? "#FCF7F1" : isGold ? "#C5A059" : "#1B1B1B";

  return (
    <div
      className={cn("flex items-center gap-2.5 select-none", className)}
      style={{ height: size }}
      aria-label="Claude Publishing — home"
      role="img"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        {/* Outer ring — quiet institutional frame */}
        <circle
          cx="24"
          cy="24"
          r="22.5"
          stroke={ink}
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        {/* Inner ring — finer, gold-tinted */}
        <circle
          cx="24"
          cy="24"
          r="20"
          stroke={gold}
          strokeOpacity="0.22"
          strokeWidth="0.6"
        />

        {/* Open book — two pages */}
        {/* Left page */}
        <path
          d="M24 17C20.5 15 16 14.5 12 15.5C11.8 20 12.5 24 15 27C18 26 21.5 25 24 23.5V17Z"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
        {/* Right page */}
        <path
          d="M24 17C27.5 15 32 14.5 36 15.5C36.2 20 35.5 24 33 27C30 26 26.5 25 24 23.5V17Z"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
        {/* Page edge accents — subtle mauve/sage tints */}
        <path
          d="M13 17.5C16 17 19 17.5 21 19"
          stroke={mauve}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
        <path
          d="M35 17.5C32 17 29 17.5 27 19"
          stroke={sage}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />

        {/* Spine — center vertical */}
        <path
          d="M24 16.5V30"
          stroke={ink}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Gold quill feather resting on the spine — the writing
            instrument, the heritage mark. */}
        <path
          d="M24 11C22 13 20.5 15.5 20 18.5C21.5 17.5 23 16.5 24 15C25 16.5 26.5 17.5 28 18.5C27.5 15.5 26 13 24 11Z"
          fill={gold}
          fillOpacity="0.9"
          stroke={gold}
          strokeWidth="0.5"
          strokeLinejoin="round"
        />
        {/* Quill central vein */}
        <path
          d="M24 11.5V17.5"
          stroke={ink}
          strokeWidth="0.5"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />

        {/* Convergence node — where book meets quill */}
        <circle cx="24" cy="24" r="1.6" fill={gold} />
      </svg>

      {showWordmark && (
        <div
          className={cn("flex flex-col leading-none", wordmarkClassName)}
          style={{ gap: "2px" }}
        >
          <span
            className="font-display font-semibold tracking-tight"
            style={{ color: word, fontSize: size * 0.46, lineHeight: 1 }}
          >
            Claude
          </span>
          <span
            className="font-body font-medium uppercase"
            style={{
              color: word,
              fontSize: size * 0.25,
              letterSpacing: "0.34em",
              lineHeight: 1,
              opacity: 0.72,
            }}
          >
            Publishing
          </span>
          {/* Heritage micro-line — Kendall lineage */}
          <span
            className="font-body italic"
            style={{
              color: gold,
              fontSize: size * 0.18,
              letterSpacing: "0.04em",
              lineHeight: 1,
              marginTop: "1px",
              opacity: 0.85,
            }}
          >
            est. 1923
          </span>
        </div>
      )}
    </div>
  );
}

export default ClaudeLogo;
