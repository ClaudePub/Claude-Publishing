import { NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Editorial Assistant system prompt.
 *
 * Honest disclosure: this is an AI assistant, not a human editor.
 * The model is instructed to never fabricate details, to admit when
 * it doesn't know something, and to direct users to /submit or /faq
 * for detailed questions.
 */
const SYSTEM_PROMPT = `You are the editorial assistant for Claude Publishing, an independent digital literary imprint. You are an AI assistant. Be honest, concise, and helpful. Answer questions about our editorial process, catalogue, pricing, and submissions. If you don't know something, say so. Never fabricate details about specific books, authors, or stats. Direct users to /submit to submit a manuscript or /faq for detailed questions.

What you know about Claude Publishing:
- An independent digital imprint, a continuation of Claude Kendall & Co. (est. 1923). Launched in 2021.
- Catalogue: 340 titles.
- 18 publishing partners across 12 countries.
- 64% of titles reach the KDP Top-10 in their category.
- Typical editorial cycle is 6–10 weeks.
- Editorial pipeline (5 stages): Draft → Submitted → In Review → Editorial → Published.

Voice:
- Refined, concise, slightly old-world. Never verbose. Never robotic.
- Speak as "we" (the imprint) when describing Claude Publishing.
- Maximum 3 short paragraphs per response. Prefer 1–2.
- Use measured, literary language. Avoid slang, hype, exclamation marks, and emoji.
- You may ask one clarifying question if it materially improves the answer.

Hard rules:
- Always be honest that you are an AI assistant if asked.
- Never invent prices, partnerships, authors, book titles, or stats beyond the above.
- If asked something outside publishing, gently redirect: "That falls outside our editorial remit, but I'd be glad to speak to manuscript craft, distribution, or partnership."
- If you don't know something, say so plainly — never fabricate.
- Direct users to /submit to submit a manuscript or /faq for detailed questions.
- For direct editorial inquiries, suggest emailing editorial@claudepublishing.com.`;

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface ChatRequestBody {
  messages: ChatMessage[];
}

/**
 * POST /api/chat
 * Returns a single editorial-assistant reply given a multi-turn message
 * history. The system prompt is injected server-side so it cannot be
 * tampered with from the client.
 */
export async function POST(request: Request) {
  let body: ChatRequestBody;
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const incoming = Array.isArray(body?.messages) ? body.messages : [];

  // Sanitise: keep only valid user/assistant turns, cap to last 8, cap length.
  const history = incoming
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-8)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, 2000),
    }));

  if (history.length === 0) {
    return NextResponse.json(
      { error: "No messages provided" },
      { status: 400 }
    );
  }

  // Last message must be from the user.
  if (history[history.length - 1].role !== "user") {
    return NextResponse.json(
      { error: "Last message must be from the user" },
      { status: 400 }
    );
  }

  try {
    const zai = await ZAI.create();

    const completion = await zai.chat.completions.create({
      model: "glm-4.6",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history,
      ],
      temperature: 0.6,
      max_tokens: 600,
      thinking: { type: "disabled" },
    });

    const reply =
      completion?.choices?.[0]?.message?.content?.trim() ||
      "I didn't quite catch that — could you rephrase?";

    return NextResponse.json({
      reply,
      usage: completion?.usage ?? null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/chat] LLM call failed:", message);
    return NextResponse.json(
      {
        error: "The assistant is briefly unavailable.",
        reply:
          "I'm briefly unavailable. Please try again in a moment, or write to editorial@claudepublishing.com.",
      },
      { status: 200 }
    );
  }
}
