"use client";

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

export function Technology() {
  return (
    <section id="technology" className="relative py-24 sm:py-32 overflow-hidden">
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
                        42 manuscripts received this hour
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
                        <li key={i} className="flex items-start gap-2.5">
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
                  </div>
                </div>

                {/* Model router strip */}
                <div className="rounded-xl border border-border bg-background/40 p-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <div className="flex items-center gap-2 text-foreground">
                    <Cpu className="size-4 text-mauve" />
                    <span className="text-sm font-medium">Active Model Router</span>
                  </div>
                  {[
                    { m: "DeepSeek", t: "structural", c: "mauve" },
                    { m: "Claude", t: "editorial voice", c: "gold" },
                    { m: "GPT-4o", t: "metadata", c: "sage" },
                    { m: "OpenRouter", t: "routing", c: "mauve" },
                  ].map((m) => (
                    <div key={m.m} className="flex items-center gap-2 text-xs">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          m.c === "gold" && "bg-gold",
                          m.c === "mauve" && "bg-mauve",
                          m.c === "sage" && "bg-sage"
                        )}
                      />
                      <span className="font-medium text-foreground">{m.m}</span>
                      <span className="text-muted-foreground">· {m.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Capabilities grid */}
        <div className="mt-14 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((cap, i) => {
            const Icon = ICONS[cap.icon];
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-[0_24px_50px_-30px_rgba(27,27,27,0.3)] hover:-translate-y-1"
              >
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Technology;
