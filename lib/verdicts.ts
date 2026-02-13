import { VerdictKey } from "@/lib/types";

type VerdictMeta = {
  key: VerdictKey;
  emoji: string;
  title: string;
  subtitle: string;
  badge: string;
};

export const verdictMap: Record<VerdictKey, VerdictMeta> = {
  "walking-red-flag": {
    key: "walking-red-flag",
    emoji: "🚩",
    title: "Certified Walking Red Flag",
    subtitle: "Main character ka... sa disaster arc.",
    badge: "HIGH RED"
  },
  "borderline-red-flag": {
    key: "borderline-red-flag",
    emoji: "🚨",
    title: "Borderline Red Flag",
    subtitle: "May potential ka maging plot twist ng trauma dump.",
    badge: "RED RISK"
  },
  "lowkey-red-flag": {
    key: "lowkey-red-flag",
    emoji: "⚠️",
    title: "Lowkey Red Flag",
    subtitle: "Hindi ka pa full villain, pero suspicious ang pattern.",
    badge: "LOW RED"
  },
  "in-love-with-vibes": {
    key: "in-love-with-vibes",
    emoji: "🤡",
    title: "In Love With Vibes",
    subtitle: "Delulu is the solulu, apparently.",
    badge: "HIGH CLOWN"
  },
  "delulu-but-cutie": {
    key: "delulu-but-cutie",
    emoji: "🎭",
    title: "Delulu But Cutie",
    subtitle: "Clown energy with matching aesthetic and overthinking.",
    badge: "CLOWN RISK"
  },
  "clown-energy-lite": {
    key: "clown-energy-lite",
    emoji: "🎪",
    title: "Clown Energy Lite",
    subtitle: "Mild delulu pa lang. Pwede pang iligtas.",
    badge: "LOW CLOWN"
  },
  "situationship-survivor": {
    key: "situationship-survivor",
    emoji: "😬",
    title: "Situationship Survivor",
    subtitle: "Hindi ka single. Hindi ka taken. You are confusion.",
    badge: "MIXED SIGNALS"
  },
  "suspiciously-healthy": {
    key: "suspiciously-healthy",
    emoji: "💘",
    title: "Suspiciously Healthy Relationship",
    subtitle: "Bihira ito. Protect this at all costs.",
    badge: "HIGH GREEN"
  },
  "green-flag-growing": {
    key: "green-flag-growing",
    emoji: "🌿",
    title: "Green Flag, Growing",
    subtitle: "May growth, may effort, may chance ito mag-level up.",
    badge: "GREEN RISING"
  },
  "soft-launch-material": {
    key: "soft-launch-material",
    emoji: "✨",
    title: "Soft Launch Material",
    subtitle: "Cute, calm, and mukhang worthy i-post sa close friends.",
    badge: "LOW GREEN"
  }
};
