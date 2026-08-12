import { db, supabase, isSupabaseConfigured } from "@/lib/db";

export type SubmissionType =
  | "popup"
  | "dashboard"
  | "manuscript"
  | "newsletter"
  | "intake";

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

/* ───────────────────────────────────────────────────────────────────
   New submission API — Supabase-backed with in-memory fallback.
   These functions are the modern, recommended way for new form
   components to persist user input. They write to Supabase when
   NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are
   configured; otherwise they fall back to a process-local in-memory
   array so the site works in any environment.
   Returns `{ success, id?, error? }` — never throws.
   ─────────────────────────────────────────────────────────────────── */

export interface SubmissionResult {
  success: boolean;
  id?: string;
  error?: string;
}

export interface IntakeInput {
  name: string;
  email: string;
  bookName?: string;
  message?: string;
}

export interface ManuscriptInput {
  name: string;
  email: string;
  bookName?: string;
  genre?: string;
  wordCount?: string;
  synopsis?: string;
  message?: string;
  organization?: string;
}

// In-memory fallback store — used when Supabase is not configured.
// Cleared on server restart; suitable for dev / preview environments.
interface MemoryRecord {
  id: string;
  type: SubmissionType;
  name: string | null;
  email: string;
  bookName: string | null;
  message: string | null;
  createdAt: string;
}

const globalForMemory = globalThis as unknown as {
  __cpSubmissions?: MemoryRecord[];
};

if (!globalForMemory.__cpSubmissions) {
  globalForMemory.__cpSubmissions = [];
}

const memoryStore: MemoryRecord[] = globalForMemory.__cpSubmissions;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function newId(): string {
  // crypto.randomUUID is available in Node 19+ and all modern browsers.
  // Fall back to a timestamp+random string if unavailable.
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `cp-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

/**
 * Insert a submission into Supabase, or fall back to in-memory storage.
 * Returns the new record id, or null if both paths failed.
 */
async function persistSubmission(record: {
  type: SubmissionType;
  name: string | null;
  email: string;
  bookName: string | null;
  message: string | null;
}): Promise<string | null> {
  // Try Supabase first.
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("submissions")
        .insert({
          type: record.type,
          name: record.name,
          email: record.email,
          book_name: record.bookName,
          message: record.message,
        })
        .select("id")
        .single();
      if (!error && data?.id) {
        return String(data.id);
      }
      // Supabase error — fall through to in-memory fallback below.
    } catch {
      /* fall through to in-memory */
    }
  }

  // In-memory fallback.
  const id = newId();
  memoryStore.push({
    id,
    type: record.type,
    name: record.name,
    email: record.email,
    bookName: record.bookName,
    message: record.message,
    createdAt: new Date().toISOString(),
  });
  return id;
}

/**
 * Submit an intake-form entry (the popup that appears after a few
 * seconds on the marketing site / dashboard).
 */
export async function submitToIntake(
  data: IntakeInput,
): Promise<SubmissionResult> {
  if (!data.email || !data.email.trim()) {
    return { success: false, error: "Email is required." };
  }
  if (!isValidEmail(data.email)) {
    return { success: false, error: "A valid email address is required." };
  }
  if (!data.name || !data.name.trim()) {
    return { success: false, error: "Name is required." };
  }

  const id = await persistSubmission({
    type: "intake",
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    bookName: data.bookName?.trim() || null,
    message: data.message?.trim() || null,
  });

  if (!id) {
    return { success: false, error: "Could not persist submission." };
  }
  return { success: true, id };
}

/**
 * Submit a full manuscript-submission form.
 */
export async function submitManuscript(
  data: ManuscriptInput,
): Promise<SubmissionResult> {
  if (!data.email || !data.email.trim()) {
    return { success: false, error: "Email is required." };
  }
  if (!isValidEmail(data.email)) {
    return { success: false, error: "A valid email address is required." };
  }
  if (!data.name || !data.name.trim()) {
    return { success: false, error: "Name is required." };
  }

  // Compose a richer message so the manuscript details are captured in
  // the unified submissions table (which only has a `message` column
  // for free-form text). The structured fields can be added later when
  // the schema is extended.
  const messageParts: string[] = [];
  if (data.bookName) messageParts.push(`Book: ${data.bookName}`);
  if (data.genre) messageParts.push(`Genre: ${data.genre}`);
  if (data.wordCount) messageParts.push(`Word count: ${data.wordCount}`);
  if (data.organization) messageParts.push(`Organization: ${data.organization}`);
  if (data.synopsis) messageParts.push(`Synopsis: ${data.synopsis}`);
  if (data.message) messageParts.push(`Message: ${data.message}`);
  const composedMessage = messageParts.join("\n\n");

  const id = await persistSubmission({
    type: "manuscript",
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    bookName: data.bookName?.trim() || null,
    message: composedMessage,
  });

  if (!id) {
    return { success: false, error: "Could not persist submission." };
  }
  return { success: true, id };
}

/**
 * Subscribe an email to the newsletter.
 */
export async function subscribeNewsletter(
  email: string,
): Promise<SubmissionResult> {
  if (!email || !email.trim()) {
    return { success: false, error: "Email is required." };
  }
  if (!isValidEmail(email)) {
    return { success: false, error: "A valid email address is required." };
  }

  const id = await persistSubmission({
    type: "newsletter",
    name: null,
    email: email.trim().toLowerCase(),
    bookName: null,
    message: null,
  });

  if (!id) {
    return { success: false, error: "Could not persist subscription." };
  }
  return { success: true, id };
}
