"use client";

import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, MapPin } from "lucide-react";

/* ─── Region data ──────────────────────────────────────── */

interface Region {
  name: string;
  countries: string[];
  /** Center of the region dot on the map (percentage-based, mapped to 1000×460 viewBox) */
  dot: { x: number; y: number };
  /** Accent hue for the region */
  accent: "gold" | "mauve" | "sage";
  /** Short descriptor for the card */
  blurb: string;
}

const REGIONS: Region[] = [
  {
    name: "North America",
    countries: ["United States", "Canada", "Mexico"],
    dot: { x: 220, y: 165 },
    accent: "gold",
    blurb: "New York · Toronto · Mexico City editorial desks.",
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
    dot: { x: 505, y: 120 },
    accent: "mauve",
    blurb: "London · Berlin · Paris — the firm's editorial heart.",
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
    dot: { x: 770, y: 200 },
    accent: "sage",
    blurb: "Tokyo · Seoul · Mumbai · Sydney fast-growth lanes.",
  },
  {
    name: "South America",
    countries: ["Brazil", "Argentina", "Colombia", "Chile"],
    dot: { x: 320, y: 320 },
    accent: "gold",
    blurb: "São Paulo · Buenos Aires Spanish-language imprint.",
  },
  {
    name: "Africa",
    countries: ["South Africa", "Nigeria", "Kenya", "Egypt"],
    dot: { x: 540, y: 270 },
    accent: "mauve",
    blurb: "Lagos · Nairobi · Cape Town emerging authorship.",
  },
  {
    name: "Middle East",
    countries: ["Israel", "Turkey"],
    dot: { x: 590, y: 185 },
    accent: "sage",
    blurb: "Tel Aviv · Istanbul cross-cultural translation.",
  },
];

/* ─── Country dots — positioned on real geography (1000×460 viewBox) ── */

const COUNTRY_DOTS: { x: number; y: number; pulse: boolean; accent: "gold" | "mauve" | "sage" }[] = [
  // North America
  { x: 200, y: 155, pulse: true, accent: "gold" },  // New York / US East
  { x: 175, y: 130, pulse: false, accent: "gold" }, // Toronto / Canada
  { x: 195, y: 210, pulse: false, accent: "gold" }, // Mexico

  // Europe (clustered around UK/Central Europe)
  { x: 490, y: 115, pulse: true, accent: "mauve" },  // UK
  { x: 510, y: 125, pulse: false, accent: "mauve" }, // France
  { x: 520, y: 115, pulse: false, accent: "mauve" }, // Germany
  { x: 495, y: 135, pulse: false, accent: "mauve" }, // Spain
  { x: 535, y: 135, pulse: false, accent: "mauve" }, // Italy
  { x: 515, y: 110, pulse: false, accent: "mauve" }, // Netherlands
  { x: 540, y: 95,  pulse: false, accent: "mauve" }, // Sweden
  { x: 525, y: 85,  pulse: false, accent: "mauve" }, // Norway
  { x: 530, y: 105, pulse: false, accent: "mauve" }, // Denmark
  { x: 510, y: 130, pulse: false, accent: "mauve" }, // Switzerland
  { x: 535, y: 125, pulse: false, accent: "mauve" }, // Austria
  { x: 555, y: 115, pulse: false, accent: "mauve" }, // Poland
  { x: 480, y: 135, pulse: false, accent: "mauve" }, // Portugal
  { x: 478, y: 118, pulse: false, accent: "mauve" }, // Ireland
  { x: 518, y: 122, pulse: false, accent: "mauve" }, // Belgium
  { x: 545, y: 90,  pulse: false, accent: "mauve" }, // Finland

  // Asia Pacific
  { x: 820, y: 165, pulse: true, accent: "sage" },  // Japan
  { x: 835, y: 155, pulse: false, accent: "sage" }, // South Korea
  { x: 705, y: 205, pulse: true, accent: "sage" },  // India
  { x: 850, y: 320, pulse: false, accent: "sage" }, // Australia
  { x: 760, y: 265, pulse: false, accent: "sage" }, // Singapore
  { x: 905, y: 335, pulse: false, accent: "sage" }, // New Zealand
  { x: 745, y: 225, pulse: false, accent: "sage" }, // Thailand
  { x: 645, y: 205, pulse: false, accent: "sage" }, // UAE
  { x: 620, y: 200, pulse: false, accent: "sage" }, // Saudi Arabia

  // South America
  { x: 335, y: 290, pulse: true, accent: "gold" },  // Brazil
  { x: 330, y: 350, pulse: false, accent: "gold" }, // Argentina
  { x: 305, y: 270, pulse: false, accent: "gold" }, // Colombia
  { x: 315, y: 340, pulse: false, accent: "gold" }, // Chile

  // Africa
  { x: 555, y: 360, pulse: true, accent: "mauve" },  // South Africa
  { x: 515, y: 245, pulse: false, accent: "mauve" }, // Nigeria
  { x: 585, y: 265, pulse: false, accent: "mauve" }, // Kenya
  { x: 565, y: 205, pulse: false, accent: "mauve" }, // Egypt

  // Middle East
  { x: 595, y: 195, pulse: true, accent: "sage" },  // Israel
  { x: 575, y: 180, pulse: false, accent: "sage" }, // Turkey
];

/* ─── Connecting arcs between key hubs (great-circle style) ─── */

const HUB_ARCS: { from: { x: number; y: number }; to: { x: number; y: number } }[] = [
  { from: { x: 200, y: 155 }, to: { x: 490, y: 115 } }, // NY → London
  { from: { x: 490, y: 115 }, to: { x: 590, y: 185 } }, // London → ME
  { from: { x: 590, y: 185 }, to: { x: 770, y: 200 } }, // ME → APAC
  { from: { x: 490, y: 115 }, to: { x: 540, y: 270 } }, // London → Africa
  { from: { x: 200, y: 155 }, to: { x: 320, y: 320 } }, // NY → SA
  { from: { x: 770, y: 200 }, to: { x: 540, y: 270 } }, // APAC → Africa
  { from: { x: 705, y: 205 }, to: { x: 590, y: 185 } }, // India → ME
];

/* ─── Realistic continent paths (simplified world map, 1000×460 viewBox) ─── */
/* These are stylised but recognizable continent silhouettes derived from
   standard world-map geometry (Robinson-ish projection). */

const CONTINENT_PATHS: { name: string; d: string }[] = [
  // North America (incl. Canada, USA, Mexico, Central America)
  {
    name: "North America",
    d: "M120,80 L150,65 L195,60 L230,70 L255,85 L265,105 L260,125 L270,145 L255,165 L240,175 L230,195 L240,215 L225,235 L205,245 L180,240 L160,225 L145,205 L130,180 L118,155 L110,130 L112,105 Z M180,250 L200,255 L210,275 L195,285 L175,275 Z",
  },
  // South America
  {
    name: "South America",
    d: "M295,265 L320,255 L345,265 L355,285 L350,310 L360,335 L355,365 L340,395 L320,410 L300,400 L290,375 L285,345 L290,315 L285,290 Z",
  },
  // Europe (detailed — Iberia, Italy boot, Scandinavia, UK, Ireland)
  {
    name: "Europe",
    d: "M465,95 L490,85 L520,88 L545,95 L560,105 L565,120 L555,135 L540,148 L520,152 L500,148 L485,140 L475,128 L468,112 Z M478,118 L470,125 L472,135 L478,138 L482,130 Z M525,135 L540,145 L545,160 L535,168 L528,160 L525,148 Z M545,80 L560,75 L575,82 L570,95 L555,92 Z",
  },
  // Africa
  {
    name: "Africa",
    d: "M490,180 L530,175 L565,180 L590,195 L605,220 L610,250 L600,285 L585,315 L565,345 L545,370 L520,375 L500,360 L490,335 L485,305 L490,275 L495,245 L495,215 L490,195 Z",
  },
  // Asia (mainland — huge landmass from Middle East to China to Siberia)
  {
    name: "Asia",
    d: "M565,95 L610,80 L670,75 L730,80 L790,90 L840,105 L870,125 L885,150 L880,175 L860,195 L830,205 L800,215 L770,220 L740,225 L710,230 L680,225 L650,215 L620,205 L595,190 L580,170 L570,145 L565,120 Z M640,195 L665,200 L680,215 L675,230 L655,228 L642,215 Z",
  },
  // India subcontinent (peninsula extending south from Asia)
  {
    name: "India",
    d: "M695,205 L720,210 L725,235 L715,260 L700,265 L688,245 L690,220 Z",
  },
  // Southeast Asia / Indonesia (island chain)
  {
    name: "Southeast Asia",
    d: "M755,235 L780,240 L790,255 L775,265 L758,260 Z M800,265 L825,270 L835,285 L820,295 L805,285 Z M770,275 L790,280 L795,290 L778,292 Z",
  },
  // Australia
  {
    name: "Australia",
    d: "M815,310 L850,305 L880,315 L890,335 L880,355 L855,365 L825,360 L810,345 L808,325 Z",
  },
  // New Zealand
  {
    name: "New Zealand",
    d: "M905,335 L920,340 L925,355 L912,360 L900,350 Z M925,365 L935,370 L938,380 L928,382 Z",
  },
  // Middle East (Arabian peninsula + bridge between Africa/Asia)
  {
    name: "Middle East",
    d: "M590,180 L620,178 L645,185 L655,200 L650,220 L635,230 L610,228 L595,215 L588,200 Z",
  },
  // Japan (island arc)
  {
    name: "Japan",
    d: "M820,150 L830,148 L838,160 L832,175 L822,170 L818,158 Z M838,175 L845,178 L848,188 L840,190 Z",
  },
  // Greenland
  {
    name: "Greenland",
    d: "M335,55 L370,50 L390,60 L385,80 L365,90 L340,85 L325,70 Z",
  },
  // Madagascar
  {
    name: "Madagascar",
    d: "M620,325 L632,330 L635,355 L625,360 L615,345 Z",
  },
  // United Kingdom & Ireland (already in Europe path, but separate for clarity)
  // Iceland
  {
    name: "Iceland",
    d: "M445,70 L460,68 L468,78 L460,85 L445,82 Z",
  },
];

/* ─── Accent color map ──────────────────────────────── */

const ACCENT_MAP = {
  gold: {
    dot: "#C5A059",
    glow: "rgba(197,160,89,0.45)",
    ring: "rgba(197,160,89,0.18)",
    light: "#E8C77B",
  },
  mauve: {
    dot: "#A89ACD",
    glow: "rgba(168,154,205,0.45)",
    ring: "rgba(168,154,205,0.18)",
    light: "#C5B8E0",
  },
  sage: {
    dot: "#93A897",
    glow: "rgba(147,168,151,0.45)",
    ring: "rgba(147,168,151,0.18)",
    light: "#B5CCB9",
  },
} as const;

/* ─── Component ─────────────────────────────────────── */

export function GlobalReach() {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [activeRegion, setActiveRegion] = useState<string | null>("North America");

  const handleHover = useCallback((name: string | null) => {
    setHoveredRegion(name);
    if (name) setActiveRegion(name);
  }, []);

  const activeData = useMemo(
    () => REGIONS.find((r) => r.name === (hoveredRegion ?? activeRegion)) ?? REGIONS[0],
    [hoveredRegion, activeRegion]
  );

  return (
    <section
      id="global-reach"
      aria-labelledby="global-reach-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-background overflow-hidden"
    >
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 480px at 50% 30%, rgba(197,160,89,0.07), transparent 65%), radial-gradient(700px 420px at 15% 75%, rgba(168,154,205,0.05), transparent 60%), radial-gradient(700px 420px at 85% 75%, rgba(147,168,151,0.05), transparent 60%)",
        }}
      />
      {/* Top hairline */}
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Header ── */}
        <div className="text-center mb-12 sm:mb-14">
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
            id="global-reach-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-foreground text-balance"
          >
            Forty-one countries.{" "}
            <span className="text-gradient-gold italic">Six continents.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Every Claude Publishing title reaches its market through Amazon
            KDP&apos;s global distribution network — from Manhattan to Mumbai,
            from São Paulo to Seoul.
          </motion.p>
        </div>

        {/* ── Map + side panel ── */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-8 lg:gap-10 items-start">
          {/* SVG World Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative"
          >
            {/* Glow under map */}
            <div
              className="absolute inset-0 opacity-50 blur-3xl pointer-events-none"
              aria-hidden
              style={{
                background:
                  "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(197,160,89,0.18), transparent 70%)",
              }}
            />

            <svg
              viewBox="0 0 1000 460"
              className="w-full h-auto"
              style={{ minHeight: 240 }}
              role="img"
              aria-label={`Interactive world map showing Claude Publishing's distribution across ${REGIONS.reduce((n, r) => n + r.countries.length, 0)} countries in ${REGIONS.length} regions.`}
            >
              <defs>
                {/* Dot-grid pattern for continent fill */}
                <pattern id="dot-fill" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.7" fill="rgba(197,160,89,0.22)" />
                </pattern>
                <pattern id="dot-fill-hover" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.9" fill="rgba(197,160,89,0.45)" />
                </pattern>

                {/* Glow filter */}
                <filter id="dot-glow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="dot-glow-strong" x="-150%" y="-150%" width="400%" height="400%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Radial gradients for pulse glows */}
                <radialGradient id="glow-gold" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#C5A059" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="glow-mauve" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#A89ACD" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#A89ACD" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="glow-sage" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#93A897" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#93A897" stopOpacity="0" />
                </radialGradient>

                {/* Gradient for arc lines */}
                <linearGradient id="arc-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(197,160,89,0.05)" />
                  <stop offset="50%" stopColor="rgba(197,160,89,0.55)" />
                  <stop offset="100%" stopColor="rgba(197,160,89,0.05)" />
                </linearGradient>
              </defs>

              {/* Subtle lat/long grid */}
              <g opacity="0.08" aria-hidden>
                {[80, 150, 220, 290, 360].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="1000" y2={y} stroke="#1B1B1B" strokeWidth="0.5" strokeDasharray="2 4" />
                ))}
                {[150, 300, 450, 600, 750, 900].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="40" x2={x} y2="420" stroke="#1B1B1B" strokeWidth="0.5" strokeDasharray="2 4" />
                ))}
              </g>

              {/* Continent outlines with dot-grid fill */}
              {CONTINENT_PATHS.map((c) => {
                const isActive = activeData.name === "North America" && c.name === "North America"
                  || activeData.name === "Europe" && c.name === "Europe"
                  || activeData.name === "Asia Pacific" && (c.name === "Asia" || c.name === "India" || c.name === "Southeast Asia" || c.name === "Japan")
                  || activeData.name === "South America" && c.name === "South America"
                  || activeData.name === "Africa" && (c.name === "Africa" || c.name === "Madagascar")
                  || activeData.name === "Middle East" && c.name === "Middle East";
                return (
                  <g key={c.name}>
                    <path
                      d={c.d}
                      fill={isActive ? "url(#dot-fill-hover)" : "url(#dot-fill)"}
                      stroke="rgba(27,27,27,0.28)"
                      strokeWidth="0.8"
                      strokeLinejoin="round"
                      className="transition-all duration-500"
                    />
                  </g>
                );
              })}

              {/* Hub connection arcs (curved bezier paths) */}
              {HUB_ARCS.map((arc, i) => {
                const mx = (arc.from.x + arc.to.x) / 2;
                const my = (arc.from.y + arc.to.y) / 2 - Math.abs(arc.to.x - arc.from.x) * 0.18;
                return (
                  <path
                    key={`arc-${i}`}
                    d={`M ${arc.from.x} ${arc.from.y} Q ${mx} ${my} ${arc.to.x} ${arc.to.y}`}
                    fill="none"
                    stroke="url(#arc-gradient)"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                    className="animate-dash-flow"
                  />
                );
              })}

              {/* Country dots */}
              {COUNTRY_DOTS.map((dot, i) => {
                const accent = ACCENT_MAP[dot.accent];
                return (
                  <g key={`cd-${i}`}>
                    {dot.pulse && (
                      <circle
                        cx={dot.x}
                        cy={dot.y}
                        r="8"
                        fill={`url(#glow-${dot.accent})`}
                        className="animate-ping-slow"
                      />
                    )}
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r="2.6"
                      fill={accent.dot}
                      filter="url(#dot-glow)"
                      className="transition-all duration-300"
                    />
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r="1.2"
                      fill={accent.light}
                    />
                  </g>
                );
              })}

              {/* Region center markers (larger, interactive) */}
              {REGIONS.map((region) => {
                const accent = ACCENT_MAP[region.accent];
                const isActive = (hoveredRegion ?? activeRegion) === region.name;
                return (
                  <g
                    key={region.name}
                    className="cursor-pointer"
                    onMouseEnter={() => handleHover(region.name)}
                    onMouseLeave={() => handleHover(null)}
                    onClick={() => setActiveRegion(region.name)}
                  >
                    {/* Outer pulsing ring */}
                    <circle
                      cx={region.dot.x}
                      cy={region.dot.y}
                      r={isActive ? 18 : 12}
                      fill="none"
                      stroke={accent.dot}
                      strokeWidth="1.2"
                      opacity={isActive ? 0.55 : 0.3}
                      className="transition-all duration-500 animate-ping-slow"
                    />
                    {/* Glow */}
                    <circle
                      cx={region.dot.x}
                      cy={region.dot.y}
                      r="14"
                      fill={`url(#glow-${region.accent})`}
                    />
                    {/* Solid center dot */}
                    <circle
                      cx={region.dot.x}
                      cy={region.dot.y}
                      r={isActive ? 5 : 4}
                      fill={accent.dot}
                      stroke="#FCF7F1"
                      strokeWidth="1.5"
                      filter="url(#dot-glow-strong)"
                      className="transition-all duration-300"
                    />
                    {/* Pin label always visible */}
                    <g className="pointer-events-none">
                      <rect
                        x={region.dot.x - (region.name.length * 3.2) / 2 - 6}
                        y={region.dot.y + 10}
                        width={region.name.length * 3.2 + 12}
                        height="14"
                        rx="3"
                        fill={isActive ? accent.dot : "rgba(252,247,241,0.92)"}
                        stroke={accent.dot}
                        strokeWidth="0.6"
                        className="transition-all duration-300"
                      />
                      <text
                        x={region.dot.x}
                        y={region.dot.y + 19.5}
                        textAnchor="middle"
                        fill={isActive ? "#FCF7F1" : "#1B1B1B"}
                        fontSize="8"
                        fontFamily="var(--font-inter), system-ui, sans-serif"
                        fontWeight="600"
                        letterSpacing="0.05em"
                      >
                        {region.name.toUpperCase()}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Map legend */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[0.7rem] text-muted-foreground">
              {(["gold", "mauve", "sage"] as const).map((k) => (
                <div key={k} className="flex items-center gap-1.5">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: ACCENT_MAP[k].dot }}
                  />
                  <span className="uppercase tracking-wider">
                    {k === "gold" ? "Americas" : k === "mauve" ? "Europe · Africa" : "Asia · ME"}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Side detail panel */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:sticky lg:top-24"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-[0_20px_50px_-30px_rgba(27,27,27,0.4)]"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="size-2.5 rounded-full animate-pulse-glow"
                    style={{ backgroundColor: ACCENT_MAP[activeData.accent].dot }}
                  />
                  <span className="eyebrow text-muted-foreground">Active Region</span>
                </div>
                <h3 className="font-display text-2xl font-medium text-foreground">
                  {activeData.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {activeData.blurb}
                </p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span
                    className="font-display text-4xl font-semibold"
                    style={{
                      background: `linear-gradient(135deg, ${ACCENT_MAP[activeData.accent].light} 0%, ${ACCENT_MAP[activeData.accent].dot} 60%)`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {activeData.countries.length}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {activeData.countries.length === 1 ? "country" : "countries"}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeData.countries.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/40 px-2.5 py-0.5 text-[0.7rem] text-foreground/80"
                    >
                      <MapPin className="size-2.5" style={{ color: ACCENT_MAP[activeData.accent].dot }} />
                      {c}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile region selector */}
            <div className="mt-4 lg:hidden flex flex-wrap gap-1.5">
              {REGIONS.map((r) => (
                <button
                  key={r.name}
                  onClick={() => setActiveRegion(r.name)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all ${
                    (hoveredRegion ?? activeRegion) === r.name
                      ? "border-gold/50 bg-gold/10 text-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: ACCENT_MAP[r.accent].dot }}
                  />
                  {r.name}
                </button>
              ))}
            </div>
          </motion.aside>
        </div>

        {/* ── Total callout ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 sm:mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border border-gold/20 bg-gold/[0.04] px-6 py-4 sm:px-8 sm:py-5">
            <div className="font-display text-4xl sm:text-5xl font-semibold text-gradient-gold">
              41
            </div>
            <div className="text-left">
              <div className="font-display text-base sm:text-lg font-medium text-foreground">
                Countries Served
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                Via Amazon KDP global distribution
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-border/40" />
    </section>
  );
}

export default GlobalReach;
