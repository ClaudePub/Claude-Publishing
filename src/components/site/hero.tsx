"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Phrases for the rotating typewriter effect */
const PHRASES = [
  "Precision Editing.",
  "Algorithmic Dominance.",
  "Institutional Trust.",
  "Voice Integrity.",
];

/** Floating gold particles — positioned decoratively around the hero */
const GOLD_PARTICLES = [
  { size: 3, opacity: "bg-gold/40", top: "18%", left: "12%", delay: 0 },
  { size: 5, opacity: "bg-gold/30", top: "35%", left: "85%", delay: 1.5 },
  { size: 2, opacity: "bg-gold/50", top: "55%", left: "8%", delay: 3 },
  { size: 4, opacity: "bg-gold/35", top: "70%", left: "78%", delay: 2 },
  { size: 3, opacity: "bg-gold/45", top: "25%", left: "92%", delay: 4 },
  { size: 6, opacity: "bg-gold/25", top: "80%", left: "18%", delay: 0.8 },
  { size: 2, opacity: "bg-gold/60", top: "48%", left: "95%", delay: 2.5 },
];

/**
 * Heritage Hero — a commanding, full-screen dark section.
 * Minimalist serif typography against a deep ink background with a
 * slow-moving particle field representing data / manuscripts.
 */
export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const distantCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);

  // Parallax depth offsets derived from scroll position
  const { scrollY } = useScroll();
  const particleY = useTransform(scrollY, [0, 1000], [0, 300]); // slow — rate 0.3
  const gradientY = useTransform(scrollY, [0, 1000], [0, 500]); // medium — rate 0.5
  const distantY = useTransform(scrollY, [0, 1000], [0, 150]); // very slow — rate 0.15

  // Scroll progress for hero section (0 → 1 as user scrolls past hero)
  const heroProgress = useTransform(scrollY, [0, 800], [0, 1]);

  // Rotate phrases every 2.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % PHRASES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number };
    let particles: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.floor((w * h) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.6 + 0.4,
        a: Math.random() * 0.6 + 0.15,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // Links between nearby particles — the "manuscript / data" web
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 160, 89, ${p.a})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 130 * 130) {
            const o = (1 - Math.sqrt(d2) / 130) * 0.12;
            ctx.strokeStyle = `rgba(168, 154, 205, ${o})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Distant particles — very faint, very small dots for far-field depth
  useEffect(() => {
    const canvas = distantCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number };
    let particles: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Only ~20 very faint distant dots
      const count = Math.min(20, Math.floor((w * h) / 60000));
      particles = Array.from({ length: Math.max(count, 8) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
        r: Math.random() * 0.8 + 0.2,
        a: Math.random() * 0.18 + 0.05,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 160, 89, ${p.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="dark relative min-h-[100svh] w-full overflow-hidden bg-ink text-parchment"
    >
      {/* Distant particles — very faint far-field depth layer (rate 0.15) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: distantY }}
        aria-hidden="true"
      >
        <canvas
          ref={distantCanvasRef}
          className="absolute inset-0 h-full w-full opacity-40"
        />
      </motion.div>

      {/* Particle canvas (rate 0.3) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: particleY }}
        aria-hidden="true"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-70"
        />
      </motion.div>

      {/* Atmospheric gradients (rate 0.5) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          y: gradientY,
          background:
            "radial-gradient(1200px 600px at 50% -10%, rgba(197,160,89,0.18), transparent 60%), radial-gradient(900px 500px at 85% 110%, rgba(168,154,205,0.14), transparent 60%), radial-gradient(700px 500px at 10% 90%, rgba(147,168,151,0.10), transparent 60%)",
        }}
        aria-hidden="true"
      />
      {/* Gold-foil shimmer — slow moving highlight evoking gilt-edged pages */}
      <div
        aria-hidden="true"
        className="gold-foil-shimmer absolute inset-0 pointer-events-none"
      />
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Top hairline */}
      <div className="absolute top-16 sm:top-20 inset-x-0 h-px hairline-gold opacity-30" />

      {/* Floating gold particles — decorative depth elements (desktop only) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {GOLD_PARTICLES.map((p, i) => (
          <span
            key={i}
            className={`absolute rounded-full ${p.opacity} animate-float-slow hidden sm:block`}
            style={{
              width: p.size,
              height: p.size,
              top: p.top,
              left: p.left,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center min-h-[100svh] px-5 sm:px-8 pt-28 pb-20 text-center">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-center">
          {/* Eyebrow */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-gold eyebrow backdrop-blur-sm"
            style={{ letterSpacing: "0.32em" }}
          >
            <Sparkles className="size-3.5" />
            Est. Heritage · Powered by Intelligence
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="mt-7 font-display font-medium leading-[1.04] tracking-tight text-balance letterpress-dark"
            style={{ fontSize: "clamp(2.4rem, 6.5vw, 5.5rem)", fontOpticalSizing: "auto" }}
          >
            A Century of Literary
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient-gold italic">Excellence.</span>
            <br />
            Powered by Tomorrow&apos;s{" "}
            <span className="relative inline-block overflow-x-clip pb-2">
              Intelligence.
              <motion.span
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-gold via-mauve to-sage"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </motion.h1>

          {/* Rotating typewriter phrases */}
          <motion.div
            variants={item}
            className="mt-5 h-[2.2rem] sm:h-[3.2rem] flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={phraseIndex}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-2xl sm:text-4xl font-medium text-gradient-gold italic"
              >
                {PHRASES[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Animated gold horizontal line divider */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 80, opacity: 1 }}
            transition={{ delay: 1.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-px bg-gradient-to-r from-gold via-gold to-transparent mx-auto mt-5"
          />

          {/* Subhead */}
          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-parchment/70 text-pretty"
          >
            Claude Publishing is an elite digital publishing house — a
            century-old editorial ethos, executed with proprietary AI. We
            publish exclusively through Amazon KDP and partner with 200+
            international institutions to place every title where it belongs.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-10 flex flex-col sm:flex-row items-center gap-3.5"
          >
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden rounded-full bg-gold px-7 text-ink hover:bg-gold/90 font-medium shadow-[0_10px_40px_-12px_rgba(197,160,89,0.6)]"
            >
              <a href="#dashboard">
                {/* Shimmer / glow overlay */}
                <span className="pointer-events-none absolute inset-0 overflow-hidden">
                  <motion.span
                    className="absolute inset-y-0 -inset-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                  />
                </span>
                Access the Dashboard
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-parchment/25 bg-parchment/5 text-parchment hover:bg-parchment/10 hover:text-parchment backdrop-blur-sm font-medium"
            >
              <a href="#catalogue">
                <motion.span
                  className="inline-flex"
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <BookOpen className="size-4" />
                </motion.span>
                View the Catalogue
              </a>
            </Button>
          </motion.div>

          {/* Trusted by micro-badge */}
          <motion.div
            variants={item}
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-gold/80 font-medium"
          >
            <ShieldCheck className="size-3.5" />
            Trusted by 200+ institutions
          </motion.div>

          {/* Authority strip */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs eyebrow text-parchment/45"
          >
            <span className="transition-all duration-300 hover:text-gold hover:drop-shadow-[0_0_6px_rgba(197,160,89,0.4)] cursor-default">Exclusive Amazon KDP</span>
            <span className="h-3 w-px bg-parchment/15" />
            <span className="transition-all duration-300 hover:text-gold hover:drop-shadow-[0_0_6px_rgba(197,160,89,0.4)] cursor-default">200+ Institutional Partners</span>
            <span className="h-3 w-px bg-parchment/15" />
            <span className="transition-all duration-300 hover:text-gold hover:drop-shadow-[0_0_6px_rgba(197,160,89,0.4)] cursor-default">OpenRouter · DeepSeek · Claude</span>
            <span className="h-3 w-px bg-parchment/15" />
            <span className="transition-all duration-300 hover:text-gold hover:drop-shadow-[0_0_6px_rgba(197,160,89,0.4)] cursor-default">12,400 Titles Published</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue + circular progress indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-parchment/50"
      >
        <span className="eyebrow text-[0.6rem]">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden bg-parchment/15">
          <motion.div
            className="absolute inset-0 bg-gold"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        {/* Circular scroll progress indicator */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          className="-mt-0.5"
          aria-hidden="true"
        >
          <circle
            cx="9"
            cy="9"
            r="7"
            fill="none"
            stroke="rgba(252,247,241,0.15)"
            strokeWidth="1.5"
          />
          <motion.circle
            cx="9"
            cy="9"
            r="7"
            fill="none"
            stroke="rgba(197,160,89,0.7)"
            strokeWidth="1.5"
            strokeLinecap="round"
            pathLength={1}
            style={{
              rotate: -90,
              x: 0,
              y: 0,
            }}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: heroProgress }}
            transition={{ duration: 0.15, ease: "linear" }}
          />
        </svg>
      </motion.div>
    </section>
  );
}

export default Hero;
