import { Totals, VerdictKey } from "@/lib/types";

export const emptyTotals: Totals = {
  red: 0,
  green: 0,
  clown: 0
};

export function addPoints(current: Totals, points: Totals): Totals {
  return {
    red: current.red + points.red,
    green: current.green + points.green,
    clown: current.clown + points.clown
  };
}

export function resolveVerdict(totals: Totals): VerdictKey {
  const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]) as Array<[keyof Totals, number]>;
  const [top, second, third] = ranked;

  const topKey = top[0];
  const topValue = top[1];
  const secondValue = second[1];
  const thirdValue = third[1];

  const lead = topValue - secondValue;
  const spread = topValue - thirdValue;

  // Mixed scoreboard: no strong winner among red/green/clown.
  if (lead <= 1 && spread <= 3) {
    return "situationship-survivor";
  }

  if (topKey === "red") {
    if (topValue >= 17 || lead >= 5) {
      return "walking-red-flag";
    }

    if (topValue >= 12 || lead >= 3) {
      return "borderline-red-flag";
    }

    return "lowkey-red-flag";
  }

  if (topKey === "clown") {
    if (topValue >= 17 || lead >= 5) {
      return "in-love-with-vibes";
    }

    if (topValue >= 12 || lead >= 3) {
      return "delulu-but-cutie";
    }

    return "clown-energy-lite";
  }

  if (topValue >= 17 || lead >= 5) {
    return "suspiciously-healthy";
  }

  if (topValue >= 12 || lead >= 3) {
    return "green-flag-growing";
  }

  return "soft-launch-material";
}
