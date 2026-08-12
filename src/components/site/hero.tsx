"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen, Sparkles, ShieldCheck, Feather } from "lucide-react";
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
 * Heritage Hero — a light, parchment-background opening section.
 *
 * Lineage: Claude Publishing is the direct digital descendant of
 * Claude Kendall & Co., the literary house founded in 1923. The hero
 * therefore leads with heritage — a century of editorial craft — and
 * immediately positions the firm as the modern continuation of that
 * tradition, now powered by proprietary AI and distributed via Amazon
 * KDP across 41 countries.
 *
 * The section is intentionally compact (min-h ~85svh on desktop) so
 * the catalogue and proof sections are reachable without excessive
 * scrolling — the previous full-screen dark hero pushed too much
 * content below the fold.
 */
export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phraseIdx, setPhraseIdx] = useState(0);

  // Parallax depth offsets derived from scroll position
  const { scrollY } = useScroll();
  const particleY = useTransform(scrollY, [0, 800], [0, 200]);
  const gradientY = useTransform(scrollY, [0, 800], [0, 320]);

  // Rotate phrases every 2.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((i) => (i + 1) % PHRASES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  // Particle canvas — soft gold motes drifting on parchment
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
      const count = Math.min(70, Math.floor((w * h) / 20000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.4 + 0.1,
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

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 110 * 110) {
            const o = (1 - Math.sqrt(d2) / 110) * 0.08;
            ctx.strokeStyle = `rgba(168, 154, 205, ${o})`;
            ctx.lineWidth = 0.5;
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

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-background text-foreground section-morph-bottom section-morph-parchment-out"
    >
      {/* Particle canvas */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: particleY }}
        aria-hidden="true"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-60"
        />
      </motion.div>

      {/* Atmospheric gradients on parchment */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          y: gradientY,
          background:
            "radial-gradient(900px 500px at 50% -5%, rgba(197,160,89,0.16), transparent 65%), radial-gradient(700px 460px at 88% 110%, rgba(168,154,205,0.12), transparent 60%), radial-gradient(600px 420px at 8% 90%, rgba(147,168,151,0.10), transparent 60%)",
        }}
        aria-hidden="true"
      />
      {/* Soft vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at center, transparent 45%, rgba(27,27,27,0.04) 100%)",
        }}
      />

      {/* Top hairline */}
      <div className="absolute top-16 sm:top-20 inset-x-0 h-px hairline-gold opacity-30" />

      {/* Floating gold particles — decorative depth (desktop only) */}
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

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center px-5 sm:px-8 pt-28 sm:pt-32 pb-14 sm:pb-16 text-center min-h-[88svh]">
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-center w-full">
          {/* Heritage lineage badge — Claude Kendall & Co. → Claude Publishing */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-3.5 py-1.5 text-xs text-foreground/80 backdrop-blur-sm"
          >
            <Feather className="size-3.5 text-gold" />
            <span className="font-medium tracking-wide">
              Continuation of <span className="italic font-display">Claude Kendall &amp; Co.</span> · Est. 1923
            </span>
          </motion.div>

          {/* Eyebrow */}
          <motion.div
            variants={item}
            className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-secondary/40 px-4 py-1.5 eyebrow text-ink/70 backdrop-blur-sm"
            style={{ letterSpacing: "0.32em" }}
          >
            <Sparkles className="size-3.5 text-gold" />
            Est. Heritage · Powered by Intelligence
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            variants={item}
            className="mt-6 font-display font-medium leading-[1.05] tracking-tight text-balance letterpress"
            style={{ fontSize: "clamp(2.1rem, 5.5vw, 4.6rem)", fontOpticalSizing: "auto" }}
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
                transition={{ delay: 1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </motion.h1>

          {/* Rotating typewriter phrases */}
          <motion.div
            variants={item}
            className="mt-4 h-[1.9rem] sm:h-[2.8rem] flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={phraseIdx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-xl sm:text-3xl font-medium text-gradient-gold italic"
              >
                {PHRASES[phraseIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Animated gold horizontal line divider */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 72, opacity: 1 }}
            transition={{ delay: 1.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="h-px bg-gradient-to-r from-gold via-gold to-transparent mx-auto mt-4"
          />

          {/* Subhead */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Claude Publishing is the modern continuation of a century-old
            editorial house — now powered by proprietary AI, distributed
            exclusively through Amazon KDP, and trusted by 200+ institutional
            partners across 41 countries.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-col sm:flex-row items-center gap-3"
          >
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden rounded-full bg-ink px-7 text-parchment hover:bg-ink/90 font-medium shadow-[0_10px_40px_-12px_rgba(27,27,27,0.5)]"
            >
              <a href="/dashboard">
                {/* Shimmer */}
                <span className="pointer-events-none absolute inset-0 overflow-hidden">
                  <motion.span
                    className="absolute inset-y-0 -inset-x-full bg-gradient-to-r from-transparent via-gold/30 to-transparent"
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
              className="rounded-full border-ink/20 bg-secondary/40 text-foreground hover:bg-secondary hover:border-gold/40 font-medium"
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
            className="mt-5 inline-flex items-center gap-1.5 text-xs text-gold font-medium"
          >
            <ShieldCheck className="size-3.5" />
            Trusted by 200+ institutions
          </motion.div>

          {/* Authority strip */}
          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs eyebrow text-foreground/50"
          >
            <span className="transition-all duration-300 hover:text-gold cursor-default">Exclusive Amazon KDP</span>
            <span className="h-3 w-px bg-ink/15" />
            <span className="transition-all duration-300 hover:text-gold cursor-default">200+ Institutional Partners</span>
            <span className="h-3 w-px bg-ink/15" />
            <span className="transition-all duration-300 hover:text-gold cursor-default">OpenRouter · DeepSeek · Claude</span>
            <span className="h-3 w-px bg-ink/15" />
            <span className="transition-all duration-300 hover:text-gold cursor-default">12,400 Titles Published</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-foreground/45"
      >
        <span className="eyebrow text-[0.6rem]">Scroll</span>
        <div className="relative h-8 w-px overflow-hidden bg-ink/15">
          <motion.div
            className="absolute inset-0 bg-gold"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
