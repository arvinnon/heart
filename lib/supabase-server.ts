import { createClient } from "@supabase/supabase-js";
import { normalizeEnv } from "@/lib/env";

const url = normalizeEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
const anonKey = normalizeEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export const isSupabaseReady = Boolean(url && anonKey);

export function getSupabaseServerClient() {
  if (!url || !anonKey) {
    return null;
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}
