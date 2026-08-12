import { db } from "@/lib/db";

export type SubmissionType =
  | "popup"
  | "dashboard"
  | "manuscript"
  | "newsletter";

export interface SubmissionInput {
  type: SubmissionType;
  name: string;
  email: string;
  bookTitle?: string;
  message?: string;
  genre?: string;
  role?: string;
  organization?: string;
  wordCount?: string;
  synopsis?: string;
  referral?: string;
  trackingId?: string;
  meta?: Record<string, unknown>;
  ip?: string;
  userAgent?: string;
}

/**
 * Persist a form submission. Used by every form across the site
 * (popup, dashboard intake, manuscript submission, newsletter signup)
 * so all entries land in a single queryable table.
 */
export async function createSubmission(input: SubmissionInput) {
  // Basic server-side validation
  if (!input.email || !input.name) {
    throw new Error("Name and email are required.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    throw new Error("A valid email address is required.");
  }

  const submission = await db.submission.create({
    data: {
      type: input.type,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      bookTitle: input.bookTitle?.trim() || null,
      message: input.message?.trim() || null,
      genre: input.genre?.trim() || null,
      role: input.role?.trim() || null,
      organization: input.organization?.trim() || null,
      wordCount: input.wordCount?.trim() || null,
      synopsis: input.synopsis?.trim() || null,
      referral: input.referral?.trim() || null,
      trackingId: input.trackingId?.trim() || null,
      meta: input.meta ? JSON.stringify(input.meta) : null,
      ip: input.ip || null,
      userAgent: input.userAgent || null,
    },
  });

  return submission;
}

/**
 * List recent submissions (for admin / dashboard count display).
 */
export async function listSubmissions(limit = 50) {
  return db.submission.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

/**
 * Count submissions by type.
 */
export async function countSubmissions() {
  const grouped = await db.submission.groupBy({
    by: ["type"],
    _count: { _all: true },
  });
  const out: Record<string, number> = {};
  for (const g of grouped) {
    out[g.type] = g._count._all;
  }
  return out;
}
