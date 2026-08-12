"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe } from "lucide-react";

/* ─── Region data ──────────────────────────────────────── */

interface Region {
  name: string;
  countries: string[];
  /** Center of the region dot on the map (percentage-based) */
  dot: { x: number; y: number };
  /** Accent hue for the region */
  accent: "gold" | "mauve" | "sage";
}

const REGIONS: Region[] = [
  {
    name: "North America",
    countries: ["United States", "Canada", "Mexico"],
    dot: { x: 18, y: 35 },
    accent: "gold",
  },
  {
    name: "Europe",
    countries: [
      "United Kingdom",
      "Germany",
      "France",
      "Spain",
      "Italy",
      "Netherlands",
      "Sweden",
      "Norway",
      "Denmark",
      "Switzerland",
      "Austria",
      "Poland",
      "Portugal",
      "Ireland",
      "Belgium",
      "Finland",
    ],
    dot: { x: 50, y: 25 },
    accent: "mauve",
  },
  {
    name: "Asia Pacific",
    countries: [
      "Japan",
      "South Korea",
      "India",
      "Australia",
      "Singapore",
      "New Zealand",
      "Thailand",
      "UAE",
      "Saudi Arabia",
    ],
    dot: { x: 75, y: 40 },
    accent: "sage",
  },
  {
    name: "South America",
    countries: ["Brazil", "Argentina", "Colombia", "Chile"],
    dot: { x: 30, y: 65 },
    accent: "gold",
  },
  {
    name: "Africa",
    countries: ["South Africa", "Nigeria", "Kenya", "Egypt"],
    dot: { x: 52, y: 55 },
    accent: "mauve",
  },
  {
    name: "Middle East",
    countries: ["Israel", "Turkey"],
    dot: { x: 58, y: 38 },
    accent: "sage",
  },
];

/* ─── Country dot positions (clustered around region center) ── */

const COUNTRY_DOTS: { x: number; y: number; pulse: boolean }[] = [
  // North America (3) — clustered around 18, 35
  { x: 15, y: 32, pulse: true },
  { x: 19, y: 28, pulse: false },
  { x: 16, y: 40, pulse: false },

  // Europe (16) — clustered around 50, 25
  { x: 47, y: 22, pulse: true },
  { x: 49, y: 20, pulse: false },
  { x: 52, y: 23, pulse: false },
  { x: 46, y: 26, pulse: false },
  { x: 51, y: 27, pulse: false },
  { x: 54, y: 21, pulse: false },
  { x: 48, y: 18, pulse: false },
  { x: 53, y: 18, pulse: false },
  { x: 55, y: 24, pulse: false },
  { x: 47, y: 29, pulse: false },
  { x: 50, y: 30, pulse: false },
  { x: 44, y: 24, pulse: false },
  { x: 45, y: 21, pulse: false },
  { x: 50, y: 16, pulse: false },
  { x: 53, y: 28, pulse: false },

  // Asia Pacific (9) — clustered around 75, 40
  { x: 78, y: 32, pulse: true },
  { x: 76, y: 35, pulse: false },
  { x: 68, y: 42, pulse: true },
  { x: 82, y: 55, pulse: false },
  { x: 73, y: 48, pulse: false },
  { x: 84, y: 58, pulse: false },
  { x: 71, y: 44, pulse: false },
  { x: 64, y: 40, pulse: false },
  { x: 63, y: 42, pulse: false },

  // South America (4) — clustered around 30, 65
  { x: 29, y: 62, pulse: true },
  { x: 31, y: 68, pulse: false },
  { x: 27, y: 60, pulse: false },
  { x: 30, y: 72, pulse: false },

  // Africa (4) — clustered around 52, 55
  { x: 52, y: 68, pulse: true },
  { x: 50, y: 52, pulse: false },
  { x: 54, y: 56, pulse: false },
  { x: 53, y: 46, pulse: false },

  // Middle East (2) — clustered around 58, 38
  { x: 57, y: 36, pulse: true },
  { x: 59, y: 40, pulse: false },
];

/* ─── Connecting lines between key hubs ─────────────── */

const HUB_LINES: { from: { x: number; y: number }; to: { x: number; y: number } }[] = [
  { from: { x: 18, y: 35 }, to: { x: 50, y: 25 } },   // NA → Europe
  { from: { x: 50, y: 25 }, to: { x: 58, y: 38 } },   // Europe → ME
  { from: { x: 58, y: 38 }, to: { x: 75, y: 40 } },   // ME → APAC
  { from: { x: 50, y: 25 }, to: { x: 52, y: 55 } },   // Europe → Africa
  { from: { x: 18, y: 35 }, to: { x: 30, y: 65 } },   // NA → SA
  { from: { x: 75, y: 40 }, to: { x: 52, y: 55 } },   // APAC → Africa
];

/* ─── Simplified continent outline paths ────────────── */
/* These are stylised/abstract continent shapes in percentage coords
   within the SVG viewBox (0 0 100 80). */

const CONTINENT_PATHS = [
  // North America
  "M8,12 L12,10 18,11 22,14 24,18 23,24 22,28 20,34 18,38 15,42 12,44 10,42 8,38 7,32 6,26 7,20 8,14Z",
  // South America
  "M26,52 L28,50 32,50 34,54 33,58 32,64 30,70 28,74 26,76 24,72 24,66 25,60 26,54Z",
  // Europe
  "M44,10 L46,8 50,8 54,10 56,14 55,18 54,22 52,26 50,30 48,32 46,30 44,28 42,24 43,20 44,16 44,12Z",
  // Africa
  "M46,36 L48,34 52,34 56,36 58,42 57,48 56,54 54,60 52,66 50,70 48,68 46,64 45,58 44,52 44,46 45,40Z",
  // Asia (mainland)
  "M56,8 L60,6 66,8 72,10 78,12 82,16 84,22 82,28 78,32 74,36 70,40 66,42 62,40 58,36 56,30 54,24 55,18 56,12Z",
  // Australia / NZ
  "M76,52 L80,50 84,52 86,56 84,60 80,62 76,60 74,56 76,52Z",
  // Middle East (bridge)
  "M56,32 L60,30 64,32 66,36 64,40 60,42 56,40 54,36 56,32Z",
];

/* ─── Accent color map ──────────────────────────────── */

const ACCENT_MAP = {
  gold: {
    dot: "#C5A059",
    glow: "rgba(197,160,89,0.35)",
    ring: "rgba(197,160,89,0.15)",
  },
  mauve: {
    dot: "#A89ACD",
    glow: "rgba(168,154,205,0.35)",
    ring: "rgba(168,154,205,0.15)",
  },
  sage: {
    dot: "#93A897",
    glow: "rgba(147,168,151,0.35)",
    ring: "rgba(147,168,151,0.15)",
  },
} as const;

/* ─── Component ─────────────────────────────────────── */

export function GlobalReach() {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const handleHover = useCallback((name: string | null) => {
    setHoveredRegion(name);
  }, []);

  return (
    <section
      id="global-reach"
      className="relative py-20 sm:py-28 bg-ink text-parchment overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(1000px 500px at 50% 30%, rgba(197,160,89,0.12), transparent 60%), radial-gradient(800px 500px at 20% 70%, rgba(168,154,205,0.08), transparent 60%), radial-gradient(800px 500px at 80% 70%, rgba(147,168,151,0.08), transparent 60%)",
        }}
      />
      {/* Gold hairline at top */}
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Header ── */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5"
          >
            <Globe className="size-4 text-gold" />
            <span className="eyebrow text-gold">Global Reach</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-balance"
          >
            Forty-one countries.{" "}
            <span className="text-gradient-gold italic">Six continents.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-parchment/65 text-pretty"
          >
            Every Claude Publishing title reaches its market through Amazon
            KDP&apos;s global distribution network — from Manhattan to Mumbai,
            from São Paulo to Seoul.
          </motion.p>
        </div>

        {/* ── SVG World Map ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto max-w-4xl"
        >
          {/* Glow under map */}
          <div
            className="absolute inset-0 opacity-40 blur-3xl"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(197,160,89,0.2), transparent 70%)",
            }}
          />

          <svg
            viewBox="0 0 100 80"
            className="w-full h-auto"
            style={{ minHeight: 280 }}
            aria-label="World map showing Claude Publishing's global reach across 41 countries"
            role="img"
          >
            <defs>
              {/* Glow filter for region dots */}
              <filter id="glow-gold" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glow-large" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {/* Pulsing dot animation */}
              <radialGradient id="dot-gold-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#C5A059" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="dot-mauve-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#A89ACD" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#A89ACD" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="dot-sage-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#93A897" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#93A897" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Continent outlines */}
            {CONTINENT_PATHS.map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke="rgba(252,247,241,0.08)"
                strokeWidth="0.25"
                strokeLinejoin="round"
              />
            ))}

            {/* Dot-grid fill for continents (decorative) */}
            {CONTINENT_PATHS.map((d, i) => (
              <path
                key={`fill-${i}`}
                d={d}
                fill="rgba(252,247,241,0.03)"
                stroke="none"
              />
            ))}

            {/* Connecting lines between hubs */}
            {HUB_LINES.map((line, i) => (
              <line
                key={`line-${i}`}
                x1={line.from.x}
                y1={line.from.y}
                x2={line.to.x}
                y2={line.to.y}
                stroke="rgba(197,160,89,0.12)"
                strokeWidth="0.15"
                strokeDasharray="1 1.5"
              />
            ))}

            {/* Country dots */}
            {COUNTRY_DOTS.map((dot, i) => (
              <g key={`cd-${i}`}>
                <circle
                  cx={dot.x}
                  cy={dot.y}
                  r="0.5"
                  fill="rgba(197,160,89,0.6)"
                  filter="url(#glow-gold)"
                />
                {dot.pulse && (
                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r="1.2"
                    fill="url(#dot-gold-glow)"
                    className="animate-pulse-glow"
                  />
                )}
              </g>
            ))}

            {/* Region center dots (larger, interactive) */}
            {REGIONS.map((region) => {
              const accent = ACCENT_MAP[region.accent];
              const isHovered = hoveredRegion === region.name;
              return (
                <g
                  key={region.name}
                  className="cursor-pointer"
                  onMouseEnter={() => handleHover(region.name)}
                  onMouseLeave={() => handleHover(null)}
                >
                  {/* Outer glow ring */}
                  <circle
                    cx={region.dot.x}
                    cy={region.dot.y}
                    r={isHovered ? 3.5 : 2.5}
                    fill={accent.ring}
                    className="transition-all duration-500"
                  />
                  {/* Pulsing ring */}
                  <circle
                    cx={region.dot.x}
                    cy={region.dot.y}
                    r="2"
                    fill="none"
                    stroke={accent.dot}
                    strokeWidth="0.15"
                    opacity="0.4"
                    className="animate-pulse-glow"
                  />
                  {/* Main dot */}
                  <circle
                    cx={region.dot.x}
                    cy={region.dot.y}
                    r={isHovered ? 1.2 : 0.9}
                    fill={accent.dot}
                    filter="url(#glow-large)"
                    className="transition-all duration-300"
                  />
                  {/* Region label on hover */}
                  {isHovered && (
                    <g>
                      <rect
                        x={region.dot.x - 8}
                        y={region.dot.y - 8}
                        width="16"
                        height="4.5"
                        rx="0.8"
                        fill="rgba(27,27,27,0.92)"
                        stroke={accent.dot}
                        strokeWidth="0.15"
                      />
                      <text
                        x={region.dot.x}
                        y={region.dot.y - 5.5}
                        textAnchor="middle"
                        fill={accent.dot}
                        fontSize="1.4"
                        fontFamily="var(--font-playfair), Georgia, serif"
                        fontWeight="500"
                      >
                        {region.name}
                      </text>
                      <text
                        x={region.dot.x}
                        y={region.dot.y - 3.8}
                        textAnchor="middle"
                        fill="rgba(252,247,241,0.7)"
                        fontSize="1.1"
                        fontFamily="var(--font-inter), system-ui, sans-serif"
                      >
                        {region.countries.length}{" "}
                        {region.countries.length === 1 ? "country" : "countries"}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Mobile tooltip fallback (SVG hover doesn't work well on touch) */}
          <div className="sm:hidden mt-4 flex flex-wrap justify-center gap-2">
            {REGIONS.map((region) => {
              const accent = ACCENT_MAP[region.accent];
              return (
                <button
                  key={region.name}
                  onClick={() =>
                    handleHover(
                      hoveredRegion === region.name ? null : region.name
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-parchment/10 px-3 py-1.5 text-xs text-parchment/70 transition-colors hover:border-gold/30 hover:text-parchment"
                >
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: accent.dot }}
                  />
                  {region.name}
                </button>
              );
            })}
          </div>
          <AnimatePresence>
            {hoveredRegion && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2 }}
                className="sm:hidden mt-2 text-center text-sm text-parchment/70"
              >
                {(() => {
                  const r = REGIONS.find((r) => r.name === hoveredRegion);
                  return r ? (
                    <span>
                      <strong className="text-parchment">{r.name}</strong> —{" "}
                      {r.countries.length} countries: {r.countries.join(", ")}
                    </span>
                  ) : null;
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Region stat cards ── */}
        <div className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {REGIONS.map((region, i) => (
            <RegionCard
              key={region.name}
              region={region}
              index={i}
              isHighlighted={hoveredRegion === region.name}
              onHover={handleHover}
            />
          ))}
        </div>

        {/* ── Total callout ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border border-gold/20 bg-gold/[0.04] px-6 py-4 sm:px-8 sm:py-5">
            <div className="font-display text-4xl sm:text-5xl font-semibold text-gradient-gold">
              41
            </div>
            <div className="text-left">
              <div className="font-display text-base sm:text-lg font-medium text-parchment">
                Countries Served
              </div>
              <div className="text-xs sm:text-sm text-parchment/55">
                Via Amazon KDP global distribution
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-parchment/5" />
    </section>
  );
}

/* ─── Region card ───────────────────────────────────── */

function RegionCard({
  region,
  index,
  isHighlighted,
  onHover,
}: {
  region: Region;
  index: number;
  isHighlighted: boolean;
  onHover: (name: string | null) => void;
}) {
  const accent = ACCENT_MAP[region.accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      onMouseEnter={() => onHover(region.name)}
      onMouseLeave={() => onHover(null)}
      className="group relative rounded-2xl border border-parchment/10 bg-parchment/[0.03] backdrop-blur-sm p-5 sm:p-6 transition-all duration-500 hover:bg-parchment/[0.06] editorial-card"
      style={{
        borderColor: isHighlighted ? accent.dot : undefined,
      }}
    >
      {/* Hover accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ backgroundColor: accent.dot }}
        aria-hidden
      />

      {/* Region name + count */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg sm:text-xl font-medium text-parchment">
          {region.name}
        </h3>
        <span
          className="font-display text-2xl sm:text-3xl font-semibold"
          style={{
            background:
              region.accent === "gold"
                ? "linear-gradient(135deg, #E8C77B 0%, #C5A059 45%, #9A7A3E 100%)"
                : region.accent === "mauve"
                  ? "linear-gradient(135deg, #C5B8E0 0%, #A89ACD 45%, #7E6FAF 100%)"
                  : "linear-gradient(135deg, #B5CCB9 0%, #93A897 45%, #6E8870 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {region.countries.length}
        </span>
      </div>

      {/* Countries label */}
      <div className="mt-1 text-xs text-parchment/45 uppercase tracking-wider">
        {region.countries.length === 1 ? "country" : "countries"}
      </div>

      {/* Country list */}
      <div className="mt-3 text-xs text-parchment/55 leading-relaxed">
        {region.countries.join(" · ")}
      </div>

      {/* Accent dot indicator */}
      <div className="mt-3 flex items-center gap-1.5">
        <span
          className="size-1.5 rounded-full animate-pulse-glow"
          style={{ backgroundColor: accent.dot }}
          aria-hidden
        />
        <span className="text-[0.65rem] text-parchment/35 uppercase tracking-wider">
          Active distribution
        </span>
      </div>
    </motion.div>
  );
}

export default GlobalReach;
