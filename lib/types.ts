export type Mode = "judge-partner" | "am-i-red-flag";

export type ScoreKey = "red" | "green" | "clown";

export type VerdictKey =
  | "walking-red-flag"
  | "borderline-red-flag"
  | "lowkey-red-flag"
  | "in-love-with-vibes"
  | "delulu-but-cutie"
  | "clown-energy-lite"
  | "situationship-survivor"
  | "suspiciously-healthy"
  | "green-flag-growing"
  | "soft-launch-material";

export type Choice = {
  id: string;
  label: string;
  points: Record<ScoreKey, number>;
};

export type Question = {
  id: string;
  prompt: string;
  choices: Choice[];
};

export type Totals = Record<ScoreKey, number>;

export type ResultInsert = {
  mode: Mode;
  totals: Totals;
  verdict: VerdictKey;
  title: string;
  savageLine: string;
  answers: string[];
};

export type StoredResult = {
  id: number;
  slug: string;
  mode: Mode;
  total_red: number;
  total_green: number;
  total_clown: number;
  verdict: VerdictKey;
  title: string;
  savage_line: string;
  answers: string[];
  created_at: string;
};
