"use client";

import { createClient } from "@supabase/supabase-js";
import { normalizeEnv } from "@/lib/env";

const url = normalizeEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
const anonKey = normalizeEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export const supabaseClient = url && anonKey ? createClient(url, anonKey) : null;
