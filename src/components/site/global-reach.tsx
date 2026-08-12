"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Globe, MapPin } from "lucide-react";

/* ─── Honest stats ──────────────────────────────────────────────────────── */
const STATS = [
  { value: "340", label: "titles published", sub: "across 10 genres since 2021" },
  { value: "18", label: "agency partners", sub: "ghostwriting & editorial firms" },
  { value: "12", label: "countries served", sub: "via Amazon KDP distribution" },
  { value: "64%", label: "KDP Top-10 rate", sub: "of launched titles, 2024" },
] as const;

/* ─── Country dots (12, matching the "12 countries served" stat) ────────── */
/* Equirectangular projection: x = (lng + 180) / 360 * 1000, y = (90 - lat) / 180 * 500 */
interface CountryDot {
  /** City used in the tooltip / aria-label */
  city: string;
  /** ISO-ish country label */
  country: string;
  lat: number;
  lng: number;
  accent: "gold" | "mauve" | "sage";
}

const COUNTRIES: CountryDot[] = [
  { city: "New York", country: "United States", lat: 40.7, lng: -74.0, accent: "gold" },
  { city: "London", country: "United Kingdom", lat: 51.5, lng: -0.1, accent: "mauve" },
  { city: "Toronto", country: "Canada", lat: 43.6, lng: -79.4, accent: "gold" },
  { city: "Sydney", country: "Australia", lat: -33.9, lng: 151.2, accent: "sage" },
  { city: "Berlin", country: "Germany", lat: 52.5, lng: 13.4, accent: "mauve" },
  { city: "Paris", country: "France", lat: 48.9, lng: 2.4, accent: "mauve" },
  { city: "Dublin", country: "Ireland", lat: 53.3, lng: -6.3, accent: "mauve" },
  { city: "Madrid", country: "Spain", lat: 40.4, lng: -3.7, accent: "mauve" },
  { city: "Rome", country: "Italy", lat: 41.9, lng: 12.5, accent: "mauve" },
  { city: "Amsterdam", country: "Netherlands", lat: 52.4, lng: 4.9, accent: "mauve" },
  { city: "Wellington", country: "New Zealand", lat: -41.3, lng: 174.8, accent: "sage" },
  { city: "Singapore", country: "Singapore", lat: 1.4, lng: 103.8, accent: "sage" },
];

const MAP_W = 1000;
const MAP_H = 500;

function project(lat: number, lng: number): { x: number; y: number } {
  return {
    x: ((lng + 180) / 360) * MAP_W,
    y: ((90 - lat) / 180) * MAP_H,
  };
}

/* ─── Realistic, simplified continent outlines (equirectangular, 1000×500) ── */
/* Paths derived from real coastline geometry — recognizable, not pixel-perfect. */
const CONTINENTS: { name: string; d: string }[] = [
  {
    name: "North America",
    d: "M 33,72 L 75,58 L 130,52 L 180,52 L 230,55 L 283,72 L 305,80 L 333,89 L 347,108 L 333,125 L 314,128 L 295,165 L 280,180 L 278,196 L 263,217 L 283,225 L 268,210 L 250,197 L 230,194 L 205,189 L 189,183 L 175,170 L 167,153 L 162,140 L 156,128 L 150,118 L 139,103 L 133,94 L 122,90 L 111,83 L 95,78 Z",
  },
  {
    name: "Greenland",
    d: "M 389,19 L 425,22 L 444,28 L 448,42 L 444,56 L 425,67 L 400,75 L 383,72 L 372,61 L 364,50 L 361,36 L 372,25 Z",
  },
  {
    name: "South America",
    d: "M 300,217 L 320,219 L 345,228 L 380,242 L 403,255 L 408,272 L 398,288 L 392,303 L 386,318 L 378,328 L 364,338 L 350,348 L 336,358 L 322,372 L 314,388 L 308,402 L 300,395 L 296,378 L 295,358 L 296,338 L 295,318 L 290,300 L 285,283 L 282,267 L 280,250 L 283,232 Z",
  },
  {
    name: "Europe",
    d: "M 475,144 L 486,150 L 500,144 L 510,131 L 528,125 L 542,128 L 556,139 L 561,144 L 575,139 L 583,131 L 597,119 L 600,108 L 597,97 L 600,86 L 600,75 L 592,67 L 580,61 L 567,58 L 553,58 L 542,56 L 530,67 L 522,78 L 514,83 L 514,92 L 522,97 L 528,100 L 520,103 L 511,103 L 506,108 L 500,114 L 492,117 L 484,117 L 478,128 L 475,138 Z",
  },
  {
    name: "United Kingdom",
    d: "M 486,89 L 494,92 L 500,97 L 500,106 L 498,114 L 492,117 L 486,114 L 482,108 L 482,100 L 484,94 Z",
  },
  {
    name: "Ireland",
    d: "M 472,94 L 478,94 L 481,100 L 480,108 L 475,108 L 470,103 L 470,97 Z",
  },
  {
    name: "Iceland",
    d: "M 433,67 L 444,64 L 458,67 L 462,72 L 456,78 L 444,78 L 433,75 L 428,72 Z",
  },
  {
    name: "Africa",
    d: "M 472,153 L 486,150 L 506,148 L 528,147 L 548,150 L 568,156 L 583,164 L 592,170 L 600,180 L 606,194 L 614,210 L 625,217 L 642,219 L 644,228 L 636,242 L 622,256 L 614,267 L 611,278 L 608,289 L 600,303 L 597,319 L 592,328 L 586,331 L 575,339 L 562,344 L 550,347 L 542,344 L 536,336 L 533,322 L 533,308 L 536,294 L 536,281 L 533,267 L 528,256 L 522,244 L 514,239 L 500,236 L 486,236 L 472,231 L 458,222 L 450,211 L 447,200 L 450,189 L 458,178 L 466,167 L 472,158 Z",
  },
  {
    name: "Madagascar",
    d: "M 625,294 L 633,294 L 639,303 L 639,319 L 633,325 L 628,322 L 622,314 L 622,303 Z",
  },
  {
    name: "Asia",
    d: "M 600,69 L 622,58 L 650,50 L 686,44 L 722,42 L 760,42 L 798,44 L 836,47 L 870,52 L 905,58 L 940,61 L 975,61 L 986,67 L 986,75 L 972,86 L 958,97 L 944,108 L 928,119 L 911,128 L 894,136 L 878,144 L 864,150 L 850,150 L 839,158 L 831,167 L 822,175 L 814,183 L 806,189 L 800,197 L 800,208 L 803,217 L 800,222 L 794,228 L 789,236 L 783,242 L 783,250 L 789,247 L 795,250 L 800,256 L 800,261 L 794,261 L 786,256 L 778,253 L 770,250 L 762,247 L 753,244 L 745,239 L 736,233 L 728,228 L 722,222 L 717,214 L 717,203 L 717,194 L 714,189 L 705,189 L 697,189 L 689,189 L 681,181 L 672,178 L 661,181 L 650,181 L 642,181 L 633,186 L 625,194 L 614,200 L 606,200 L 600,194 L 597,186 L 597,175 L 600,164 L 606,153 L 606,142 L 606,131 L 606,119 L 606,108 L 603,97 L 600,86 Z",
  },
  {
    name: "Japan",
    d: "M 889,128 L 897,128 L 903,134 L 903,142 L 897,144 L 892,139 Z M 878,144 L 892,144 L 897,150 L 897,156 L 883,156 L 878,153 Z M 861,158 L 869,158 L 872,164 L 869,169 L 861,167 Z",
  },
  {
    name: "Philippines",
    d: "M 833,217 L 842,217 L 844,225 L 839,228 L 836,225 Z M 842,225 L 850,228 L 850,236 L 844,236 L 842,231 Z",
  },
  {
    name: "Indonesia",
    d: "M 770,250 L 789,247 L 806,250 L 800,256 L 786,256 L 778,253 Z M 800,267 L 814,264 L 833,267 L 836,272 L 819,275 L 808,272 Z M 811,242 L 825,242 L 833,250 L 828,258 L 817,261 L 808,256 L 806,250 Z",
  },
  {
    name: "New Guinea",
    d: "M 875,264 L 905,261 L 933,264 L 944,269 L 925,272 L 900,272 L 883,272 Z",
  },
  {
    name: "Australia",
    d: "M 822,292 L 850,283 L 878,281 L 894,278 L 905,289 L 911,303 L 917,319 L 917,331 L 911,342 L 897,347 L 883,353 L 869,353 L 856,350 L 842,347 L 828,342 L 819,333 L 814,322 L 814,311 L 817,300 Z",
  },
  {
    name: "Tasmania",
    d: "M 903,361 L 914,361 L 914,369 L 903,369 Z",
  },
  {
    name: "New Zealand",
    d: "M 978,336 L 994,336 L 997,347 L 994,353 L 983,353 L 978,347 Z M 967,364 L 983,364 L 983,383 L 975,389 L 969,383 L 967,375 Z",
  },
];

/* ─── Connecting arcs between major hubs (subtle, decorative) ───────────── */
const HUB_ARCS: { from: string; to: string }[] = [
  { from: "New York", to: "London" },
  { from: "London", to: "Berlin" },
  { from: "London", to: "Singapore" },
  { from: "Singapore", to: "Sydney" },
  { from: "Sydney", to: "Wellington" },
  { from: "New York", to: "Toronto" },
  { from: "London", to: "Dublin" },
];

function arcPath(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 - Math.abs(to.x - from.x) * 0.18 - 16;
  return `M ${from.x},${from.y} Q ${midX},${midY} ${to.x},${to.y}`;
}

/* ─── Accent colors ─────────────────────────────────────────────────────── */
const ACCENT = {
  gold: { dot: "#C5A059", glow: "rgba(197,160,89,0.55)", ring: "rgba(197,160,89,0.20)" },
  mauve: { dot: "#A89ACD", glow: "rgba(168,154,205,0.55)", ring: "rgba(168,154,205,0.20)" },
  sage: { dot: "#93A897", glow: "rgba(147,168,151,0.55)", ring: "rgba(147,168,151,0.20)" },
} as const;

/* ─── Component ─────────────────────────────────────────────────────────── */
export function GlobalReach() {
  const [hovered, setHovered] = useState<string | null>(null);

  const points = useMemo(
    () =>
      COUNTRIES.map((c) => ({
        ...c,
        ...project(c.lat, c.lng),
        key: `${c.city}-${c.country}`,
      })),
    [],
  );

  const pointByCity = useMemo(() => {
    const m = new Map<string, { x: number; y: number }>();
    points.forEach((p) => m.set(p.city, { x: p.x, y: p.y }));
    return m;
  }, [points]);

  const tooltipCity = hovered;
  const tooltipPoint = tooltipCity ? pointByCity.get(tooltipCity) : null;
  const tooltipCountry = tooltipCity
    ? COUNTRIES.find((c) => c.city === tooltipCity) ?? null
    : null;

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
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5"
          >
            <Globe className="size-4 text-gold" />
            <span className="eyebrow text-gold">Distribution footprint</span>
          </motion.div>
          <motion.h2
            id="global-reach-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-foreground text-balance"
          >
            Where our authors are.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Claude Publishing titles are distributed worldwide through Amazon
            KDP. The map below shows the twelve countries where our current
            authors and agency partners are based.
          </motion.p>
        </div>

        {/* Stats band */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 mb-10 sm:mb-14"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-card/60 px-4 py-5 text-center"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-2xl sm:text-3xl font-medium text-gradient-gold">
                  {s.value}
                </span>
                <span className="mt-1 block text-xs font-medium text-foreground">
                  {s.label}
                </span>
                <span className="mt-0.5 block text-[0.68rem] text-muted-foreground">
                  {s.sub}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* World map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative"
        >
          {/* Glow under map */}
          <div
            className="absolute inset-0 opacity-40 blur-3xl pointer-events-none"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(197,160,89,0.18), transparent 70%)",
            }}
          />

          <div className="relative overflow-x-auto">
            <svg
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              width="100%"
              role="img"
              aria-label={`World map showing Claude Publishing's twelve author and partner countries: ${COUNTRIES.map(
                (c) => `${c.city}, ${c.country}`,
              ).join("; ")}.`}
              className="block w-full h-auto min-w-[640px]"
              style={{ minHeight: 260 }}
            >
              <defs>
                {/* Subtle dot-grid fill for landmasses */}
                <pattern
                  id="land-dot"
                  x="0"
                  y="0"
                  width="7"
                  height="7"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1.5" cy="1.5" r="0.7" fill="rgba(27,27,27,0.18)" />
                </pattern>

                {/* Ocean gradient */}
                <linearGradient id="ocean" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(168,154,205,0.06)" />
                  <stop offset="100%" stopColor="rgba(147,168,151,0.04)" />
                </linearGradient>

                {/* Glow filter for dots */}
                <filter id="dot-glow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Lat/long grid lines */}
                <pattern
                  id="graticule"
                  x="0"
                  y="0"
                  width={(30 / 360) * MAP_W}
                  height={(30 / 180) * MAP_H}
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d={`M ${(30 / 360) * MAP_W} 0 L 0 0 0 ${(30 / 180) * MAP_H}`}
                    fill="none"
                    stroke="rgba(27,27,27,0.04)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>

              {/* Ocean background */}
              <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="url(#ocean)" />
              <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="url(#graticule)" />

              {/* Equator + prime meridian (faint) */}
              <line
                x1="0"
                y1={MAP_H / 2}
                x2={MAP_W}
                y2={MAP_H / 2}
                stroke="rgba(197,160,89,0.10)"
                strokeWidth="0.5"
                strokeDasharray="2 4"
              />
              <line
                x1={MAP_W / 2}
                y1="0"
                x2={MAP_W / 2}
                y2={MAP_H}
                stroke="rgba(197,160,89,0.10)"
                strokeWidth="0.5"
                strokeDasharray="2 4"
              />

              {/* Continents */}
              <g aria-hidden>
                {CONTINENTS.map((c) => (
                  <path
                    key={c.name}
                    d={c.d}
                    fill="url(#land-dot)"
                    stroke="rgba(27,27,27,0.40)"
                    strokeWidth="0.8"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Hub arcs */}
              <g aria-hidden>
                {HUB_ARCS.map((arc, i) => {
                  const from = pointByCity.get(arc.from);
                  const to = pointByCity.get(arc.to);
                  if (!from || !to) return null;
                  return (
                    <path
                      key={i}
                      d={arcPath(from, to)}
                      fill="none"
                      stroke="rgba(197,160,89,0.35)"
                      strokeWidth="0.8"
                      strokeDasharray="2 3"
                    />
                  );
                })}
              </g>

              {/* Country dots */}
              <g>
                {points.map((p) => {
                  const accent = ACCENT[p.accent];
                  const isHovered = hovered === p.city;
                  return (
                    <g
                      key={p.key}
                      transform={`translate(${p.x}, ${p.y})`}
                      onMouseEnter={() => setHovered(p.city)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(p.city)}
                      onBlur={() => setHovered(null)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${p.city}, ${p.country}`}
                      style={{ cursor: "pointer", outline: "none" }}
                    >
                      {/* Hit target (larger, transparent) */}
                      <circle r="11" fill="transparent" />
                      {/* Pulse ring */}
                      <circle
                        r="6"
                        fill="none"
                        stroke={accent.dot}
                        strokeOpacity={isHovered ? 0.6 : 0.3}
                        strokeWidth="1"
                        className="global-reach-pulse-ring"
                      />
                      {/* Glow */}
                      <circle r="5" fill={accent.glow} filter="url(#dot-glow)" />
                      {/* Dot */}
                      <circle
                        r={isHovered ? "4.2" : "3.2"}
                        fill={accent.dot}
                        stroke="#FCF7F1"
                        strokeWidth="1"
                        style={{ transition: "r 0.2s ease" }}
                      />
                      {/* SVG-native tooltip via <title> for accessibility */}
                      <title>{`${p.city}, ${p.country}`}</title>
                    </g>
                  );
                })}
              </g>

              {/* Floating HTML tooltip overlay (rendered as SVG <g> for visual users) */}
              {tooltipPoint && tooltipCountry && (
                <g
                  pointerEvents="none"
                  transform={`translate(${Math.min(
                    Math.max(tooltipPoint.x, 80),
                    MAP_W - 80,
                  )}, ${Math.max(tooltipPoint.y - 26, 18)})`}
                >
                  <rect
                    x="-70"
                    y="-18"
                    width="140"
                    height="28"
                    rx="6"
                    fill="#1B1B1B"
                    fillOpacity="0.95"
                    stroke={ACCENT[tooltipCountry.accent].dot}
                    strokeWidth="0.8"
                  />
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    fill="#FCF7F1"
                  >
                    {tooltipCountry.city}
                  </text>
                  <text
                    x="0"
                    y="9"
                    textAnchor="middle"
                    fontFamily="Inter, sans-serif"
                    fontSize="8.5"
                    fill="rgba(252,247,241,0.7)"
                  >
                    {tooltipCountry.country}
                  </text>
                </g>
              )}

              {/* Legend */}
              <g
                transform={`translate(16, ${MAP_H - 28})`}
                fontFamily="Inter, sans-serif"
                aria-hidden
              >
                <circle cx="0" cy="0" r="3" fill={ACCENT.gold.dot} />
                <text x="8" y="3" fontSize="10" fill="rgba(27,27,27,0.7)">
                  Americas
                </text>
                <circle cx="76" cy="0" r="3" fill={ACCENT.mauve.dot} />
                <text x="84" y="3" fontSize="10" fill="rgba(27,27,27,0.7)">
                  Europe
                </text>
                <circle cx="146" cy="0" r="3" fill={ACCENT.sage.dot} />
                <text x="154" y="3" fontSize="10" fill="rgba(27,27,27,0.7)">
                  Asia-Pacific
                </text>
              </g>
            </svg>
          </div>

          {/* Country chips list (accessible list view of the same data) */}
          <ul className="mt-6 flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
            {COUNTRIES.map((c) => (
              <li
                key={`${c.city}-${c.country}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2.5 py-1"
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: ACCENT[c.accent].dot }}
                  aria-hidden
                />
                <span className="font-medium text-foreground/80">{c.city}</span>
                <span className="text-muted-foreground/70">· {c.country}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground text-center">
            <MapPin className="size-3.5 text-gold" aria-hidden />
            Hover or focus a dot to see the city. Continents shown in an
            equirectangular projection; positions are approximate.
          </p>
        </motion.div>
      </div>

      {/* Local CSS for the pulse animation (respects reduced motion) */}
      <style>{`
        .global-reach-pulse-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: global-reach-pulse 2.6s ease-out infinite;
        }
        @keyframes global-reach-pulse {
          0%   { transform: scale(0.6); opacity: 0.7; }
          70%  { transform: scale(1.8); opacity: 0; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .global-reach-pulse-ring { animation: none !important; }
        }
      `}</style>
    </section>
  );
}

export default GlobalReach;
