"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Role = "author" | "agency" | "";

export function Newsletter() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !role) return;
    setSubmitted(true);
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

  const init = reduce ? false : { opacity: 0, y: 14 };
  const whileInView = { opacity: 1, y: 0 };
  const viewport = { once: true, margin: "-60px" as const };

  return (
    <section
      id="newsletter"
      aria-label="Newsletter signup"
      className="relative py-20 sm:py-24 bg-ink text-parchment overflow-hidden"
    >
      {/* Subtle radial wash — no animation */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(700px 350px at 30% 20%, rgba(197,160,89,0.10), transparent 60%), radial-gradient(500px 350px at 70% 80%, rgba(168,154,205,0.06), transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px hairline-gold opacity-30" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — narrative */}
          <div>
            <motion.h2
              initial={init}
              whileInView={whileInView}
              viewport={viewport}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl sm:text-4xl font-medium leading-tight tracking-tight"
            >
              Stay in touch
            </motion.h2>
            <motion.p
              initial={init}
              whileInView={whileInView}
              viewport={viewport}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-4 text-base leading-relaxed text-parchment/70"
            >
              Quarterly editorial notes — craft articles, process updates,
              and new titles from the catalogue. No marketing emails. One
              message every three months.
            </motion.p>

            <motion.div
              initial={init}
              whileInView={whileInView}
              viewport={viewport}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 flex items-center gap-2.5 rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-2 w-fit"
            >
              <span className="flex size-2 rounded-full bg-gold" />
              <span className="text-sm text-parchment/80">
                Free · Unsubscribe anytime
              </span>
            </motion.div>
          </div>

          {/* Right — form card */}
          <motion.div
            initial={init}
            whileInView={whileInView}
            viewport={viewport}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="rounded-2xl border border-parchment/12 bg-parchment/[0.04] backdrop-blur-xl p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center text-center py-6 gap-3">
                  <div className="flex size-14 items-center justify-center rounded-full bg-sage/20 text-sage">
                    <CheckCircle2 className="size-7" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-parchment">
                    You&apos;re on the list
                  </h3>
                  <p className="text-sm text-parchment/70 max-w-sm">
                    We&apos;ll send the next quarterly note to your inbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-medium text-parchment">
                      Sign up
                    </h3>
                    <p className="mt-1.5 text-sm text-parchment/60">
                      Choose what fits and enter your email.
                    </p>
                  </div>

                  {/* Role selector */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-parchment/50 font-medium">
                      I am an…
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {([
                        {
                          value: "author" as Role,
                          label: "Author",
                          desc: "Individual manuscript",
                        },
                        {
                          value: "agency" as Role,
                          label: "Agency",
                          desc: "Multi-title programme",
                        },
                      ]).map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setRole(opt.value)}
                          aria-pressed={role === opt.value}
                          className={cn(
                            "relative rounded-xl border p-3.5 text-left transition-colors duration-200",
                            role === opt.value
                              ? "border-gold/50 bg-gold/[0.08]"
                              : "border-parchment/10 bg-parchment/[0.02] hover:border-parchment/25"
                          )}
                        >
                          <div
                            className={cn(
                              "font-display text-base font-medium",
                              role === opt.value
                                ? "text-gold"
                                : "text-parchment/80"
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
                        placeholder="you@example.com"
                        className="flex-1 rounded-xl border-parchment/15 bg-parchment/[0.04] text-parchment placeholder:text-parchment/30 focus:border-gold/50 focus:ring-gold/20"
                      />
                      <Button
                        type="submit"
                        disabled={!email || !role}
                        className="rounded-xl bg-gold text-ink hover:bg-gold/90 font-medium px-5 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Send className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-xs text-parchment/40">
                    We don&apos;t share your email. See our{" "}
                    <a
                      href="/legal"
                      className="underline underline-offset-2 hover:text-parchment/70"
                    >
                      privacy note
                    </a>
                    .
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
