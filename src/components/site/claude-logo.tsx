import { cn } from "@/lib/utils";

type LogoVariant = "dark" | "light" | "gold";

interface ClaudeLogoProps {
  variant?: LogoVariant;
  className?: string;
  showWordmark?: boolean;
  /** Size of the mark in px (height). Wordmark scales relative to it. */
  size?: number;
}

/**
 * Claude Publishing logo mark.
 *
 * The mark symbolises the convergence of human authorship (an open book)
 * and machine intelligence (connected data pathways) — two converging
 * curves framed by a quiet serif wordmark.
 *
 * Variants:
 *  - dark  : ink mark on light backgrounds (default nav)
 *  - light : parchment mark on dark backgrounds (hero / footer)
 *  - gold  : single-colour gold premium variation
 */
export function ClaudeLogo({
  variant = "dark",
  className,
  showWordmark = true,
  size = 36,
}: ClaudeLogoProps) {
  const markColor =
    variant === "light"
      ? "#FCF7F1"
      : variant === "gold"
      ? "#C5A059"
      : "#1B1B1B";

  const accentMauve = variant === "gold" ? "#C5A059" : "#A89ACD";
  const accentSage = variant === "gold" ? "#C5A059" : "#93A897";

  const wordColor =
    variant === "light"
      ? "#FCF7F1"
      : variant === "gold"
      ? "#C5A059"
      : "#1B1B1B";

  return (
    <div
      className={cn("flex items-center gap-2.5 select-none", className)}
      style={{ height: size }}
      aria-label="Claude Publishing"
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
          stroke={markColor}
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        {/* Converging curves: human authorship (book) + machine intelligence (pathways) */}
        {/* Sage curve — the page */}
        <path
          d="M13 31C13 22 19 16 27 15"
          stroke={accentSage}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Mauve curve — the data pathway */}
        <path
          d="M35 17C35 26 29 32 21 33"
          stroke={accentMauve}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Spine of the open book */}
        <path
          d="M24 14V34"
          stroke={markColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Convergence node */}
        <circle cx="24" cy="24" r="2.4" fill={markColor} />
        {/* Small orbiting nodes — connected intelligence */}
        <circle cx="13" cy="31" r="1.4" fill={accentSage} />
        <circle cx="35" cy="17" r="1.4" fill={accentMauve} />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none" style={{ gap: "1px" }}>
          <span
            className="font-display font-semibold tracking-tight"
            style={{ color: wordColor, fontSize: size * 0.46, lineHeight: 1 }}
          >
            Claude
          </span>
          <span
            className="font-body font-medium uppercase"
            style={{
              color: wordColor,
              fontSize: size * 0.27,
              letterSpacing: "0.32em",
              lineHeight: 1,
              opacity: 0.78,
            }}
          >
            Publishing
          </span>
        </div>
      )}
    </div>
  );
}

export default ClaudeLogo;
