import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";
import { getServerEnv, getPublicEnv } from "@/lib/env";

/**
 * Server-side Supabase clients. The anon client backs the existing health
 * check; the service-role client is SERVER ONLY — it bypasses RLS and must
 * never be imported from client components.
 */
export function createClient(): SupabaseClient {
  const pub = getPublicEnv();
  return createSupabaseClient(pub.NEXT_PUBLIC_SUPABASE_URL!, pub.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
}

export function createServiceClient(): SupabaseClient | null {
  const key = getServerEnv().SUPABASE_SERVICE_ROLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || !key) return null;
  return createSupabaseClient(url, key, { auth: { persistSession: false } });
}
