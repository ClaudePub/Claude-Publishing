"use client";

import { useState, useRef, useEffect, useCallback, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  /** Optional timestamp for accessibility */
  ts?: number;
}

const SUGGESTED_PROMPTS = [
  "What does your editorial process look like?",
  "How do I submit a manuscript?",
  "What genres do you publish?",
  "What does the Agency tier include?",
];

/**
 * Honest welcome message — discloses that this is an AI assistant,
 * not a human editor. The chatbot never pretends to be a person.
 */
const WELCOME: ChatMessage = {
  role: "assistant",
  content:
    "Hi, I'm Claude Publishing's editorial assistant. I'm an AI — I can answer questions about our process, catalogue, and submissions. How can I help?",
  ts: Date.now(),
};

/**
 * Editorial Concierge — a floating, glassmorphic AI chat assistant.
 *
 * - Floating gold button, bottom-left, above BackToTop.
 * - Slide-up chat panel with frosted glass, gold hairline, and Playfair heading.
 * - **Transparent about being an AI**: an "AI assistant" badge sits in
 *   the chat header so users always know they're talking to an AI.
 * - The welcome message explicitly identifies the assistant as an AI.
 * - **Lazy**: the `/api/chat` endpoint is only called when the user
 *   actually sends a message — no preloading, no connection until
 *   the widget is opened and a message is sent.
 * - Honours `prefers-reduced-motion` for entrance animations.
 * - Closes on Escape; persists nothing (stateless session).
 */
export function EditorialConcierge() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelId = useId();

  /* ─── prefers-reduced-motion ───────────────────────── */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Auto-scroll on new message or busy state change.
  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollTo({
      top: node.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, busy, reducedMotion]);

  // Focus input when opening.
  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Escape closes.
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || busy) return;

      setError(null);
      const userMsg: ChatMessage = {
        role: "user",
        content: trimmed,
        ts: Date.now(),
      };
      const nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      setInput("");
      setBusy(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextHistory.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = (await res.json()) as { reply?: string; error?: string };
        const reply =
          data.reply?.trim() ||
          "I didn't quite catch that — could you rephrase?";

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: reply, ts: Date.now() },
        ]);
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Unknown error";
        console.error("[editorial-concierge] chat failed:", msg);
        setError("The assistant is briefly unavailable. Please try again.");
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "I'm briefly unavailable. Please try again in a moment, or write to editorial@claudepublishing.com.",
            ts: Date.now(),
          },
        ]);
      } finally {
        setBusy(false);
      }
    },
    [busy, messages]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const handleSuggested = (prompt: string) => {
    send(prompt);
  };

  return (
    <>
      {/* Floating launcher button */}
      <motion.button
        type="button"
        aria-label={open ? "Close editorial assistant" : "Open editorial assistant"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        initial={false}
        whileHover={reducedMotion ? undefined : { scale: 1.04 }}
        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
        className={cn(
          "fixed bottom-6 left-6 z-[70] flex size-14 items-center justify-center rounded-full",
          "border border-gold/40 bg-ink text-gold shadow-[0_10px_40px_-10px_rgba(197,160,89,0.5)]",
          "transition-colors hover:bg-ink/90 hover:border-gold/70",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        )}
      >
        <span
          className="absolute inset-0 -z-10 rounded-full opacity-60"
          aria-hidden
          style={reducedMotion ? undefined : { animation: "pulse-glow 3s ease-in-out infinite" }}
        />
        {/* Pulse ring — soft expanding ring to draw the eye, pauses when open */}
        {!open && !reducedMotion && (
          <span
            className="absolute inset-0 -z-10 rounded-full border border-gold/40 concierge-pulse-ring"
            aria-hidden
          />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={reducedMotion ? false : { opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <X className="size-5" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={reducedMotion ? false : { opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
            >
              <MessageSquare className="size-5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-label="Editorial Assistant chat (AI)"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            transition={
              reducedMotion
                ? { duration: 0.15 }
                : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
            }
            className={cn(
              "fixed bottom-24 left-4 sm:left-6 z-[70] w-[min(420px,calc(100vw-2rem))]",
              "flex flex-col overflow-hidden rounded-2xl",
              "border border-gold/25 bg-parchment/90 backdrop-blur-2xl",
              "shadow-[0_30px_80px_-20px_rgba(27,27,27,0.45)]",
              "dark:bg-ink/90 dark:border-gold/30"
            )}
            style={{ height: "min(580px, calc(100vh - 8rem))" }}
          >
            {/* Header */}
            <div className="relative flex items-center gap-3 border-b border-gold/15 bg-gradient-to-r from-gold/[0.08] to-transparent px-4 py-3">
              <div className="flex size-9 items-center justify-center rounded-full bg-ink text-gold">
                <Sparkles className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-medium text-ink dark:text-parchment">
                    Editorial Assistant
                  </span>
                  {/* AI transparency badge */}
                  <span
                    className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/10 px-1.5 py-0.5 text-[0.6rem] font-medium tracking-wide text-gold"
                    title="This assistant is powered by AI"
                  >
                    <Sparkles className="size-2.5" aria-hidden />
                    AI
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[0.7rem] text-ink/60 dark:text-parchment/60">
                  <span className="size-1.5 rounded-full bg-sage" />
                  AI assistant · replies in seconds
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 text-ink/50 transition-colors hover:bg-gold/10 hover:text-gold dark:text-parchment/50"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 concierge-scroll"
            >
              {messages.map((m, i) => (
                <MessageBubble key={`${i}-${m.ts ?? 0}`} message={m} />
              ))}

              {/* Typing indicator */}
              <AnimatePresence>
                {busy && (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    className="flex items-start gap-2"
                  >
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink/80 text-gold">
                      <Sparkles className="size-3.5" />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-ink/[0.06] px-4 py-3 dark:bg-parchment/[0.06]">
                      <div className="flex items-center gap-1">
                        {[0, 1, 2].map((d) => (
                          <span
                            key={d}
                            className="size-1.5 rounded-full bg-gold/70"
                            style={
                              reducedMotion
                                ? undefined
                                : {
                                    animation: `typing-dot 1.4s ease-in-out ${d * 0.18}s infinite`,
                                  }
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <p className="text-center text-xs text-destructive/80">
                  {error}
                </p>
              )}
            </div>

            {/* Suggested prompts (only when 1 message = welcome) */}
            <AnimatePresence>
              {messages.length === 1 && !busy && (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  className="overflow-hidden border-t border-gold/10 px-4 py-3"
                >
                  <div className="mb-2 text-[0.65rem] uppercase tracking-wider text-ink/40 dark:text-parchment/40">
                    Suggested
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_PROMPTS.map((p) => (
                      <button
                        key={p}
                        onClick={() => handleSuggested(p)}
                        className="rounded-full border border-gold/25 bg-gold/[0.04] px-3 py-1.5 text-xs text-ink/75 transition-colors hover:border-gold/50 hover:bg-gold/10 hover:text-gold dark:text-parchment/75"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-gold/15 bg-parchment/60 px-3 py-3 dark:bg-ink/60"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask the editorial assistant…"
                disabled={busy}
                aria-label="Type your message"
                className={cn(
                  "flex-1 rounded-full border border-gold/20 bg-parchment/80 px-4 py-2 text-sm",
                  "text-ink placeholder:text-ink/40 focus:outline-none focus:border-gold/50 focus:ring-2 focus:ring-gold/15",
                  "dark:bg-ink/80 dark:text-parchment dark:placeholder:text-parchment/40",
                  "disabled:opacity-60"
                )}
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send message"
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full",
                  "bg-gold text-ink transition-all",
                  "hover:bg-gold/85",
                  !reducedMotion && "hover:scale-105",
                  "disabled:opacity-40 disabled:cursor-not-allowed",
                  !reducedMotion && "disabled:hover:scale-100",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                )}
              >
                <Send className="size-4" />
              </button>
            </form>

            {/* Footer micro-copy — honest disclosure */}
            <div className="px-4 pb-2 text-center text-[0.6rem] text-ink/40 dark:text-parchment/40">
              AI assistant · responses may be inaccurate · context capped at 8 turns
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex items-start gap-2",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full",
          isUser
            ? "bg-gold text-ink"
            : "bg-ink/80 text-gold dark:bg-parchment/80 dark:text-ink"
        )}
      >
        {isUser ? (
          <span className="text-[0.6rem] font-semibold">YOU</span>
        ) : (
          <Sparkles className="size-3.5" aria-label="AI assistant" />
        )}
      </div>
      <div
        className={cn(
          "max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-tr-sm bg-gold/15 text-ink dark:text-parchment"
            : "rounded-tl-sm bg-ink/[0.05] text-ink/85 dark:bg-parchment/[0.06] dark:text-parchment/85"
        )}
      >
        {message.content.split("\n").map((line, i) => (
          <p key={i} className={i > 0 ? "mt-2" : ""}>
            {line}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

export default EditorialConcierge;
