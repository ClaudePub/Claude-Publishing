import { cn } from "@/lib/utils";

type LogoVariant = "dark" | "light" | "gold";

interface ClaudeLogoProps {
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
 * The mark combines an open book (human authorship & heritage) with a
 * radiating quill-nib sunburst (intelligence & illumination). The book's
 * pages form a subtle "C" — the firm's initial — while the gold quill
 * stroke rising from the spine evokes both a writing instrument and a
 * data signal. Framed by a quiet serif wordmark.
 *
 * Brand palette:
 *  - ink      #1B1B1B  primary mark
 *  - parchment #FCF7F1 background/wordmark on dark
 *  - gold     #C5A059  quill / illumination
 *  - mauve    #A89ACD  page edge
 *  - sage     #93A897  spine / grounding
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

        {/* Open book — two pages forming a subtle "C" curve */}
        {/* Left page (mauve edge) */}
        <path
          d="M24 16C20.5 14 16 13.5 12 14.5C11.8 19 12.5 23 15 26C18 25 21.5 24 24 22.5V16Z"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
        {/* Right page (sage edge) */}
        <path
          d="M24 16C27.5 14 32 13.5 36 14.5C36.2 19 35.5 23 33 26C30 25 26.5 24 24 22.5V16Z"
          fill="none"
          stroke={ink}
          strokeWidth="1.4"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
        {/* Page edge accents */}
        <path
          d="M13 16.5C16 16 19 16.5 21 18"
          stroke={mauve}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
        <path
          d="M35 16.5C32 16 29 16.5 27 18"
          stroke={sage}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />

        {/* Spine — center vertical */}
        <path
          d="M24 15.5V30"
          stroke={ink}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Gold quill / nib rising from the book — illumination + intelligence */}
        <path
          d="M24 30C24 26 24 22 24 18"
          stroke={gold}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
        {/* Quill feather — sweeping gold stroke */}
        <path
          d="M24 12C22 14 20.5 16.5 20 19.5C21.5 18.5 23 17.5 24 16C25 17.5 26.5 18.5 28 19.5C27.5 16.5 26 14 24 12Z"
          fill={gold}
          fillOpacity="0.85"
          stroke={gold}
          strokeWidth="0.5"
          strokeLinejoin="round"
        />
        {/* Quill central vein */}
        <path
          d="M24 12.5V18.5"
          stroke={ink}
          strokeWidth="0.5"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />

        {/* Convergence node — where book meets quill */}
        <circle cx="24" cy="24" r="1.8" fill={gold} />
        <circle cx="24" cy="24" r="0.7" fill={ink} />

        {/* Small orbiting intelligence nodes */}
        <circle cx="14" cy="30" r="1.1" fill={sage} />
        <circle cx="34" cy="30" r="1.1" fill={mauve} />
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
          {/* Heritage micro-line — evokes the Kendall lineage */}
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
