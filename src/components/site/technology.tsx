"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  ScanSearch,
  Network,
  Search,
  LayoutDashboard,
  Activity,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { CAPABILITIES } from "@/lib/books";
import { cn } from "@/lib/utils";

const ICONS = {
  upload: Upload,
  report: FileText,
  analysis: ScanSearch,
  routing: Network,
  seo: Search,
  dashboard: LayoutDashboard,
} as const;

/* Usage percentages for the decorative progress bars on capability cards */
const CAPABILITY_USAGE = [87, 72, 94, 68, 81, 95];

/** Live counter hook — ticks up slowly from a start value */
function useLiveCounter(start: number, intervalMs = 8000) {
  const [count, setCount] = useState(start);
  const ref = useRef(start);
  useEffect(() => {
    const id = setInterval(() => {
      ref.current += 1;
      setCount(ref.current);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return count;
}

/** Rotating highlight index — cycles through 0-3 every 3s */
function useRotatingHighlight(count: number, intervalMs = 3000) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
  }, [count, intervalMs]);
  return active;
}

export function Technology() {
  const liveCount = useLiveCounter(42, 7000);
  const activeModel = useRotatingHighlight(4, 3000);

  return (
    <section id="technology" className="relative py-24 sm:py-32 overflow-hidden section-reveal-top">
      {/* Soft parchment glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(900px 500px at 90% 10%, rgba(168,154,205,0.08), transparent 60%), radial-gradient(700px 500px at 5% 90%, rgba(197,160,89,0.08), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-mauve"
            >
              The AI Editorial Engine
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-foreground text-balance"
            >
              An author-first dashboard,
              <span className="text-mauve italic"> engineered in the back room.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              Our proprietary backend is where heritage meets compute — bulk
              uploads, automated editorial dossiers, and manuscript analysis
              powered by OpenRouter and DeepSeek.
            </motion.p>
          </div>
        </div>

        {/* Dashboard mock — glassmorphism */}
        <motion.div
          id="dashboard"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Glow under glass */}
          <div
            className="absolute -inset-4 rounded-[2rem] opacity-50 blur-2xl"
            aria-hidden
            style={{
              background:
                "linear-gradient(120deg, rgba(197,160,89,0.18), rgba(168,154,205,0.16), rgba(147,168,151,0.12))",
            }}
          />

          <div className="relative rounded-[1.75rem] border border-border bg-card/80 backdrop-blur-xl shadow-[0_40px_120px_-40px_rgba(27,27,27,0.35)] overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5 bg-background/60">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#B23A2E]/70" />
                <span className="size-2.5 rounded-full bg-gold/70" />
                <span className="size-2.5 rounded-full bg-sage/70" />
              </div>
              <div className="hidden sm:flex items-center gap-2 text-[0.7rem] text-muted-foreground font-mono">
                <span className="size-1.5 rounded-full bg-sage animate-pulse-glow" />
                claude-publishing.app / dashboard
              </div>
              <div className="text-[0.7rem] eyebrow text-muted-foreground hidden sm:block">
                Author Console
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-0">
              {/* Sidebar */}
              <aside className="lg:col-span-3 border-r border-border p-5 hidden lg:flex flex-col gap-1 bg-background/40">
                <div className="px-2 py-2 text-[0.65rem] eyebrow text-muted-foreground">
                  Pipeline
                </div>
                {[
                  { label: "Overview", active: true },
                  { label: "Manuscripts", active: false },
                  { label: "Editorial Reports", active: false },
                  { label: "KDP Launches", active: false },
                  { label: "Royalties", active: false },
                ].map((n) => (
                  <div
                    key={n.label}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm",
                      n.active
                        ? "bg-secondary text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        n.active ? "bg-gold" : "bg-border"
                      )}
                    />
                    {n.label}
                  </div>
                ))}
                <div className="mt-auto pt-4 border-t border-border">
                  <div className="flex items-center gap-2.5 px-2">
                    <div className="flex size-8 items-center justify-center rounded-full bg-mauve/15 text-mauve text-xs font-semibold">
                      AM
                    </div>
                    <div className="text-xs">
                      <div className="font-medium text-foreground">Agency</div>
                      <div className="text-muted-foreground">Pacific Ghostwriting</div>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main */}
              <div className="lg:col-span-9 p-5 sm:p-7 space-y-6">
                {/* Top metric row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { l: "In Pipeline", v: "42", d: "+6 today", c: "gold" },
                    { l: "Reports Today", v: "118", d: "12s avg", c: "mauve" },
                    { l: "KDP Live", v: "1,204", d: "+24 wk", c: "sage" },
                    { l: "Top-3 Placements", v: "81%", d: "QTD", c: "gold" },
                  ].map((m) => (
                    <div
                      key={m.l}
                      className="rounded-xl border border-border bg-background/50 p-3.5"
                    >
                      <div className="text-[0.65rem] eyebrow text-muted-foreground">
                        {m.l}
                      </div>
                      <div
                        className={cn(
                          "mt-1.5 font-display text-xl sm:text-2xl font-semibold",
                          m.c === "gold" && "text-gold",
                          m.c === "mauve" && "text-mauve",
                          m.c === "sage" && "text-sage"
                        )}
                      >
                        {m.v}
                      </div>
                      <div className="mt-0.5 text-[0.65rem] text-muted-foreground">
                        {m.d}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Activity + upload zone */}
                <div className="grid sm:grid-cols-5 gap-4">
                  {/* Upload zone */}
                  <div className="sm:col-span-3 rounded-xl border border-dashed border-border bg-background/40 p-5 flex flex-col">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-foreground">
                        <Upload className="size-4 text-mauve" />
                        <span className="text-sm font-medium">Bulk Manuscript Intake</span>
                      </div>
                      <span className="text-[0.65rem] eyebrow text-muted-foreground">
                        Agency Tier
                      </span>
                    </div>
                    <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-lg border border-border bg-background/50 py-7 text-center">
                      <div className="flex size-10 items-center justify-center rounded-full bg-mauve/10 text-mauve">
                        <Upload className="size-4" />
                      </div>
                      <div className="mt-2 text-sm font-medium text-foreground">
                        Drop 500+ files here
                      </div>
                      <div className="text-xs text-muted-foreground">
                        .docx · .pdf · .epub · auto-versioned
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-sage">
                        <CheckCircle2 className="size-3.5" />
                        <span>
                          <span className="font-semibold tabular-nums">{liveCount}</span> manuscripts received this hour
                        </span>
                      </span>
                      <span className="text-muted-foreground">End-to-end encrypted</span>
                    </div>
                  </div>

                  {/* Activity feed */}
                  <div className="sm:col-span-2 rounded-xl border border-border bg-background/40 p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-foreground">
                        <Activity className="size-4 text-gold" />
                        <span className="text-sm font-medium">Editorial Feed</span>
                      </div>
                      <span className="size-1.5 rounded-full bg-sage animate-pulse-glow" />
                    </div>
                    <ul className="mt-4 space-y-3 text-xs">
                      {[
                        { t: "Report generated", b: "The Aether Protocol · 12s", c: "gold" },
                        { t: "Voice analysis", b: "Echoes of a Life · 94.2%", c: "mauve" },
                        { t: "KDP launch", b: "The Midnight Verdict · #1", c: "sage" },
                        { t: "SEO draft", b: "The Vitality Protocol · A/B", c: "gold" },
                      ].map((r, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 animate-slide-in-left"
                          style={{ animationDelay: `${i * 120}ms` }}
                        >
                          <span
                            className={cn(
                              "mt-1 size-1.5 rounded-full",
                              r.c === "gold" && "bg-gold",
                              r.c === "mauve" && "bg-mauve",
                              r.c === "sage" && "bg-sage"
                            )}
                          />
                          <div>
                            <div className="font-medium text-foreground">{r.t}</div>
                            <div className="text-muted-foreground">{r.b}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    {/* Typing indicator */}
                    <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <span className="typing-dot-1 inline-block size-1.5 rounded-full bg-gold" />
                        <span className="typing-dot-2 inline-block size-1.5 rounded-full bg-gold" />
                        <span className="typing-dot-3 inline-block size-1.5 rounded-full bg-gold" />
                      </div>
                      <span>Editorial engine processing…</span>
                    </div>
                  </div>
                </div>

                {/* Animated Model Router */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6 }}
                  className="relative rounded-xl border border-border bg-background/40 p-6 overflow-hidden"
                >
                  <div className="flex items-center gap-2 text-foreground mb-5">
                    <Cpu className="size-4 text-mauve" />
                    <span className="text-sm font-medium">Active Model Router</span>
                    <span className="ml-auto text-[0.65rem] eyebrow text-muted-foreground">7 models in rotation</span>
                  </div>

                  {/* Network visualization */}
                  <div className="relative h-28 flex items-center justify-around">
                    {/* SVG connections */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 112" preserveAspectRatio="none" aria-hidden="true">
                      {/* Main horizontal connections */}
                      <line x1="50" y1="40" x2="150" y2="40" stroke="rgba(197,160,89,0.2)" strokeWidth="1" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" values="0;8" dur="2s" repeatCount="indefinite" />
                      </line>
                      <line x1="150" y1="40" x2="250" y2="40" stroke="rgba(168,154,205,0.2)" strokeWidth="1" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" values="0;8" dur="2s" repeatCount="indefinite" />
                      </line>
                      <line x1="250" y1="40" x2="350" y2="40" stroke="rgba(147,168,151,0.2)" strokeWidth="1" strokeDasharray="4 4">
                        <animate attributeName="stroke-dashoffset" values="0;8" dur="2s" repeatCount="indefinite" />
                      </line>
                      {/* Cross connections */}
                      <line x1="50" y1="40" x2="250" y2="40" stroke="rgba(197,160,89,0.08)" strokeWidth="0.5" strokeDasharray="2 6">
                        <animate attributeName="stroke-dashoffset" values="0;8" dur="3s" repeatCount="indefinite" />
                      </line>
                      <line x1="150" y1="40" x2="350" y2="40" stroke="rgba(168,154,205,0.08)" strokeWidth="0.5" strokeDasharray="2 6">
                        <animate attributeName="stroke-dashoffset" values="0;8" dur="3s" repeatCount="indefinite" />
                      </line>
                      {/* Diagonal connections for visual depth */}
                      <line x1="50" y1="40" x2="150" y2="60" stroke="rgba(147,168,151,0.06)" strokeWidth="0.5" strokeDasharray="3 5">
                        <animate attributeName="stroke-dashoffset" values="0;8" dur="4s" repeatCount="indefinite" />
                      </line>
                      <line x1="250" y1="40" x2="350" y2="60" stroke="rgba(197,160,89,0.06)" strokeWidth="0.5" strokeDasharray="3 5">
                        <animate attributeName="stroke-dashoffset" values="0;8" dur="4s" repeatCount="indefinite" />
                      </line>
                    </svg>

                    {/* Model nodes */}
                    {[
                      { name: "DeepSeek", role: "structural", accent: "mauve" as const },
                      { name: "Claude", role: "editorial voice", accent: "gold" as const },
                      { name: "GPT-4o", role: "metadata", accent: "sage" as const },
                      { name: "OpenRouter", role: "routing", accent: "mauve" as const },
                    ].map((model, idx) => (
                      <div
                        key={model.name}
                        className="relative flex flex-col items-center gap-2 z-10"
                      >
                        <div className="relative flex size-12 items-center justify-center rounded-full border-2 transition-all duration-500"
                          style={{
                            borderColor: activeModel === idx
                              ? (model.accent === "gold" ? "rgba(197,160,89,0.6)" : model.accent === "mauve" ? "rgba(168,154,205,0.6)" : "rgba(147,168,151,0.6)")
                              : (model.accent === "gold" ? "rgba(197,160,89,0.25)" : model.accent === "mauve" ? "rgba(168,154,205,0.25)" : "rgba(147,168,151,0.25)"),
                            backgroundColor: activeModel === idx
                              ? (model.accent === "gold" ? "rgba(197,160,89,0.12)" : model.accent === "mauve" ? "rgba(168,154,205,0.12)" : "rgba(147,168,151,0.12)")
                              : (model.accent === "gold" ? "rgba(197,160,89,0.05)" : model.accent === "mauve" ? "rgba(168,154,205,0.05)" : "rgba(147,168,151,0.05)"),
                          }}
                        >
                          <Cpu className={cn(
                            "size-5 transition-opacity duration-500",
                            model.accent === "gold" && "text-gold",
                            model.accent === "mauve" && "text-mauve",
                            model.accent === "sage" && "text-sage",
                            activeModel !== idx && "opacity-50",
                          )} />
                          {/* Pulse ring */}
                          <div
                            className={cn(
                              "absolute inset-0 rounded-full animate-model-pulse",
                              model.accent === "gold" && "bg-gold/20",
                              model.accent === "mauve" && "bg-mauve/20",
                              model.accent === "sage" && "bg-sage/20",
                            )}
                            style={{ animationDelay: `${idx * 0.75}s` }}
                          />
                        </div>
                        <span className={cn(
                          "text-xs font-medium transition-opacity duration-500",
                          activeModel === idx ? "text-foreground" : "text-foreground/60",
                        )}>
                          {model.name}
                        </span>
                        <span className="text-[0.6rem] text-muted-foreground">{model.role}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Capabilities grid */}
        <div className="mt-14 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((cap, i) => {
            const Icon = ICONS[cap.icon];
            const usage = CAPABILITY_USAGE[i] ?? 70;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-[0_24px_50px_-30px_rgba(27,27,27,0.3)] hover:-translate-y-1"
              >
                {/* Gradient border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"
                  aria-hidden
                  style={{
                    background: "linear-gradient(135deg, rgba(197,160,89,0.3), rgba(168,154,205,0.2), rgba(197,160,89,0.3))",
                    padding: "1px",
                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    maskComposite: "exclude",
                    WebkitMaskComposite: "xor",
                  }}
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-foreground group-hover:bg-gold group-hover:text-ink transition-colors duration-300">
                    <Icon className="size-5" />
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-semibold text-foreground">
                      {cap.metric}
                    </div>
                    <div className="text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                      {cap.metricLabel}
                    </div>
                  </div>
                </div>
                <h3 className="mt-5 font-display text-lg font-medium text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {cap.description}
                </p>

                {/* Decorative usage progress bar */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-[0.6rem] text-muted-foreground mb-1.5">
                    <span>Utilisation</span>
                    <span className="font-semibold tabular-nums">{usage}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${usage}%` }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 1.2, delay: 0.3 + (i % 3) * 0.1, ease: "easeOut" }}
                      className={cn(
                        "h-full rounded-full",
                        i % 3 === 0 && "bg-gold/60",
                        i % 3 === 1 && "bg-mauve/60",
                        i % 3 === 2 && "bg-sage/60",
                      )}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Technology;
