"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, BookOpen, Mail, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Role = "author" | "agency" | "";

/** Social proof counter — ticks up to a target with easing, triggered by IntersectionObserver on a wrapper */
function useSocialProofCounter(target: number, durationMs = 2000) {
  const [value, setValue] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const t0 = performance.now();
            const ease = (t: number) => 1 - Math.pow(1 - t, 3);
            const tick = (now: number) => {
              const p = Math.min(1, (now - t0) / durationMs);
              setValue(Math.round(target * ease(p)));
              if (p < 1) requestAnimationFrame(tick);
              else setValue(target);
            };
            requestAnimationFrame(tick);
            io.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [target, durationMs]);

  return [containerRef, value] as const;
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("");
  const [submitted, setSubmitted] = useState(false);
  const [socialProofRef, socialProofValue] = useSocialProofCounter(2400, 2200);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !role) return;
    setSubmitted(true);
    // Persist to unified submissions store
    try {
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          name: email.split("@")[0],
          email,
          role,
          message: "Newsletter signup",
        }),
      });
    } catch {
      // Non-blocking
    }
  };

  return (
    <section
      id="newsletter"
      aria-label="Newsletter & contact"
      className="relative py-24 sm:py-32 bg-ink text-parchment overflow-hidden"
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(800px 400px at 30% 20%, rgba(197,160,89,0.12), transparent 60%), radial-gradient(600px 400px at 70% 80%, rgba(168,154,205,0.08), transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold/20"
            style={{
              width: `${3 + (i % 3)}px`,
              height: `${3 + (i % 3)}px`,
              left: `${15 + i * 14}%`,
              top: `${30 + (i * 17) % 60}%`,
              animation: `float-particle ${6 + i * 1.5}s ease-in-out infinite`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left — narrative */}
          <div className="lg:col-span-5">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-gold"
            >
              Stay Connected
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-balance"
            >
              Join the imprint.
              <span className="text-gradient-gold italic"> Before your next manuscript.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-parchment/70 text-pretty"
            >
              Authors receive quarterly editorial insights and early access
              to dashboard features. Agencies get priority intake, bulk
              reporting, and a dedicated programme manager.
            </motion.p>

            {/* Social proof counter */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.12 }}
              ref={socialProofRef}
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-2"
            >
              <span className="flex size-2 rounded-full bg-gold animate-pulse-glow" />
              <span className="text-sm text-parchment/80">
                Join{" "}
                <span className="font-display font-semibold text-gold tabular-nums">
                  {socialProofValue.toLocaleString()}
                </span>
                + authors and agencies
              </span>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 space-y-3"
            >
              {[
                {
                  icon: BookOpen,
                  text: "12,400 titles published through our pipeline",
                },
                {
                  icon: Mail,
                  text: "Editorial insights delivered quarterly",
                },
                {
                  icon: Building2,
                  text: "200+ agency partners with dedicated intake",
                },
              ].map((s) => (
                <div
                  key={s.text}
                  className="flex items-center gap-3 text-sm text-parchment/70"
                >
                  <s.icon className="size-4 text-gold shrink-0" />
                  {s.text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — form card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative animate-border-glow-pulse rounded-2xl border border-parchment/12 bg-parchment/[0.04] backdrop-blur-xl p-7 sm:p-10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
              {/* Glow accent */}
              <div
                className="absolute -top-12 -right-12 size-40 rounded-full bg-gold/10 blur-3xl pointer-events-none"
                aria-hidden
              />

              {submitted ? (
                <div className="flex flex-col items-center text-center py-8 gap-4">
                  <div className="flex size-16 items-center justify-center rounded-full bg-sage/20 text-sage">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-parchment">
                    Welcome to the imprint.
                  </h3>
                  <p className="text-sm text-parchment/70 max-w-sm">
                    We&apos;ll be in touch within two business days with your
                    dashboard access and onboarding materials.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-parchment">
                      Request access
                    </h3>
                    <p className="mt-2 text-sm text-parchment/60">
                      Choose your path and enter your email. We respond within
                      two business days.
                    </p>
                  </div>

                  {/* Role selector */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-parchment/50 font-medium">
                      I am an…
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {
                          value: "author" as Role,
                          label: "Author",
                          desc: "Individual manuscript submission",
                        },
                        {
                          value: "agency" as Role,
                          label: "Agency",
                          desc: "Multi-title programme intake",
                        },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setRole(opt.value)}
                          className={cn(
                            "relative rounded-xl border p-4 text-left transition-all duration-300",
                            role === opt.value
                              ? "border-gold/50 bg-gold/[0.08]"
                              : "border-parchment/10 bg-parchment/[0.02] hover:border-parchment/20"
                          )}
                        >
                          <div
                            className={cn(
                              "font-display text-base font-medium",
                              role === opt.value ? "text-gold" : "text-parchment/80"
                            )}
                          >
                            {opt.label}
                          </div>
                          <div className="mt-0.5 text-xs text-parchment/50">
                            {opt.desc}
                          </div>
                          {role === opt.value && (
                            <div className="absolute top-3 right-3 size-2 rounded-full bg-gold" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label
                      htmlFor="newsletter-email"
                      className="text-xs uppercase tracking-wider text-parchment/50 font-medium"
                    >
                      Email address
                    </label>
                    <div className="flex gap-3">
                      <Input
                        id="newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@institution.com"
                        className="flex-1 rounded-xl border-parchment/15 bg-parchment/[0.04] text-parchment placeholder:text-parchment/30 focus:border-gold/50 focus:ring-gold/20"
                      />
                      <Button
                        type="submit"
                        disabled={!email || !role}
                        className="rounded-xl bg-gold text-ink hover:bg-gold/90 font-medium px-6 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Send className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-[0.7rem] text-parchment/40">
                    By submitting, you agree to our Privacy Policy. Unsubscribe
                    at any time.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
