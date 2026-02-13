import { getSupabaseServerClient, isSupabaseReady } from "@/lib/supabase-server";
import { Mode, Totals, VerdictKey } from "@/lib/types";
import { NextResponse } from "next/server";

const modes = new Set<Mode>(["judge-partner", "am-i-red-flag"]);
const verdicts = new Set<VerdictKey>([
  "walking-red-flag",
  "borderline-red-flag",
  "lowkey-red-flag",
  "in-love-with-vibes",
  "delulu-but-cutie",
  "clown-energy-lite",
  "situationship-survivor",
  "suspiciously-healthy",
  "green-flag-growing",
  "soft-launch-material"
]);

function generateSlug(): string {
  const token = Math.random().toString(36).slice(2, 8);
  return `${Date.now().toString(36)}-${token}`;
}

function isTotals(input: unknown): input is Totals {
  if (!input || typeof input !== "object") {
    return false;
  }

  const obj = input as Record<string, unknown>;
  const keys: Array<keyof Totals> = ["red", "green", "clown"];

  return keys.every((key) => {
    const value = obj[key];
    return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 100;
  });
}

function sanitizeText(input: unknown, maxLength: number): string | null {
  if (typeof input !== "string") {
    return null;
  }

  const trimmed = input.trim();
  if (!trimmed || trimmed.length > maxLength) {
    return null;
  }

  return trimmed;
}

function sanitizeAnswers(input: unknown): string[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > 20) {
    return null;
  }

  const cleaned = input
    .filter((value): value is string => typeof value === "string")
    .map((value) => value.trim())
    .filter(Boolean)
    .slice(0, 20);

  return cleaned.length ? cleaned : null;
}

export async function POST(request: Request) {
  if (!isSupabaseReady) {
    return NextResponse.json(
      {
        error: "Supabase environment variables are missing. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
      },
      { status: 500 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Invalid payload format." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const mode = body.mode;
  const verdict = body.verdict;
  const totals = body.totals;

  if (!modes.has(mode as Mode)) {
    return NextResponse.json({ error: "Invalid mode." }, { status: 400 });
  }

  if (!verdicts.has(verdict as VerdictKey)) {
    return NextResponse.json({ error: "Invalid verdict." }, { status: 400 });
  }

  if (!isTotals(totals)) {
    return NextResponse.json({ error: "Invalid score totals." }, { status: 400 });
  }
  const parsedMode = mode as Mode;
  const parsedVerdict = verdict as VerdictKey;

  const title = sanitizeText(body.title, 120);
  const savageLine = sanitizeText(body.savageLine, 240);
  const answers = sanitizeAnswers(body.answers);

  if (!title || !savageLine || !answers) {
    return NextResponse.json({ error: "Invalid title, savage line, or answers." }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase client not initialized." }, { status: 500 });
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const slug = generateSlug();

    const { error } = await supabase.from("results").insert({
      slug,
      mode: parsedMode,
      total_red: totals.red,
      total_green: totals.green,
      total_clown: totals.clown,
      verdict: parsedVerdict,
      title,
      savage_line: savageLine,
      answers
    });

    if (!error) {
      return NextResponse.json({ slug }, { status: 201 });
    }

    if (error.code !== "23505") {
      console.error("Failed to save result", error.message);
      return NextResponse.json(
        {
          error: "Failed to save result.",
          detail: process.env.NODE_ENV === "development" ? error.message : undefined
        },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ error: "Could not generate unique slug." }, { status: 500 });
}
