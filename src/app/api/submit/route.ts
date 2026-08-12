import { NextRequest, NextResponse } from "next/server";
import { createSubmission, type SubmissionType } from "@/lib/submissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_TYPES: SubmissionType[] = [
  "popup",
  "dashboard",
  "manuscript",
  "newsletter",
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON body." },
        { status: 400 }
      );
    }

    const type = String(body.type ?? "") as SubmissionType;
    if (!ALLOWED_TYPES.includes(type)) {
      return NextResponse.json(
        { ok: false, error: `Unknown submission type: ${type}` },
        { status: 400 }
      );
    }

    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "";
    const userAgent = req.headers.get("user-agent") || "";

    const submission = await createSubmission({
      type,
      name: String(body.name ?? ""),
      email: String(body.email ?? ""),
      bookTitle: body.bookTitle ? String(body.bookTitle) : undefined,
      message: body.message ? String(body.message) : undefined,
      genre: body.genre ? String(body.genre) : undefined,
      role: body.role ? String(body.role) : undefined,
      organization: body.organization ? String(body.organization) : undefined,
      wordCount: body.wordCount ? String(body.wordCount) : undefined,
      synopsis: body.synopsis ? String(body.synopsis) : undefined,
      referral: body.referral ? String(body.referral) : undefined,
      trackingId: body.trackingId ? String(body.trackingId) : undefined,
      meta: body.meta && typeof body.meta === "object" ? body.meta : undefined,
      ip,
      userAgent,
    });

    return NextResponse.json(
      {
        ok: true,
        id: submission.id,
        trackingId: submission.trackingId,
        createdAt: submission.createdAt,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Lightweight health + count endpoint (no auth — counts only)
  try {
    const { countSubmissions } = await import("@/lib/submissions");
    const counts = await countSubmissions();
    return NextResponse.json({ ok: true, counts });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 }
    );
  }
}
