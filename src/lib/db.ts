import { PrismaClient } from '@prisma/client'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

/* ───────────────────────────────────────────────────────────────────
   Supabase client (optional).
   Reads NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
   from the environment. When either is missing (e.g. local dev
   without Supabase configured), `supabase` is `null` and callers
   should fall back to in-memory storage so the site keeps working.
   ─────────────────────────────────────────────────────────────────── */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

export const isSupabaseConfigured =
  supabaseUrl.length > 0 && supabaseAnonKey.length > 0

const globalForSupabase = globalThis as unknown as {
  supabase: SupabaseClient | null | undefined
}

export const supabase: SupabaseClient | null =
  globalForSupabase.supabase ??
  (isSupabaseConfigured
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false },
      })
    : null)

if (process.env.NODE_ENV !== 'production') {
  globalForSupabase.supabase = supabase
}
