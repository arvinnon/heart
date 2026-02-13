import { getSupabaseServerClient } from "@/lib/supabase-server";
import { StoredResult } from "@/lib/types";

const TABLE = "results";

export async function getResultBySlug(slug: string): Promise<StoredResult | null> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from(TABLE)
    .select("id, slug, mode, total_red, total_green, total_clown, verdict, title, savage_line, answers, created_at")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Failed to fetch result", error.message);
    return null;
  }

  return data as StoredResult | null;
}
