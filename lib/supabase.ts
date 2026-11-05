import { createClient } from "@supabase/supabase-js"

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://brztvwvhipxvbtsoyhat.supabase.co"

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJyenR2d3ZoaXB4dmJ0c295aGF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM3MDQwOTMsImV4cCI6MjEwOTI4MDA5M30.xE05wCvCAzE3coBimgw9gYqUD_vaZ9CTUroBimNTcxs"

/**
 * Public browser-safe Supabase Client
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Server-only Admin Client with Service Role / Secret Key (bypasses RLS)
 */
export function getSupabaseAdmin() {
  const secretKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    ""
  if (!secretKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY is not defined")
  }
  return createClient(supabaseUrl, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}
