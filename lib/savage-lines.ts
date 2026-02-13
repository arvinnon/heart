import { VerdictKey } from "@/lib/types";

const savageByVerdict: Record<VerdictKey, string[]> = {
  "walking-red-flag": [
    "Teh, hindi to love language. Ito ay warning sign.",
    "Kung Olympic sport ang mixed signals, gold ka.",
    "Hindi ka red flag. Ikaw ang buong carnival booth."
  ],
  "borderline-red-flag": [
    "Nag-aalarm pa lang, pero tumutunog na loud.",
    "May spark ka, oo. May hazard din, oo.",
    "Hindi pa full villain arc, pero teaser trailer na ito."
  ],
  "lowkey-red-flag": [
    "Mild pa lang pero may suspicious updates weekly.",
    "Soft warning lang ito. Listen before late season finale.",
    "Hindi pa major issue, pero napapansin ka na ng universe."
  ],
  "in-love-with-vibes": [
    "May chemistry kayo. Sa imagination.",
    "Pinagpalit mo peace of mind for aesthetic suffering.",
    "Plot twist: playlist lang ang compatible sa inyo."
  ],
  "delulu-but-cutie": [
    "Delulu ka pero naka-good lighting.",
    "Clown behavior with main character wardrobe.",
    "Umaasa ka pa rin, pero at least photogenic."
  ],
  "clown-energy-lite": [
    "May konting clown, manageable pa.",
    "One step away from circus, two steps from healing.",
    "Mild delulu detected. Hydrate and set boundaries."
  ],
  "situationship-survivor": [
    "Strong soldier ka sa war na walang official rules.",
    "Not official, but emotionally employed 24/7.",
    "May label sana kayo kung hindi kayo allergic sa clarity."
  ],
  "suspiciously-healthy": [
    "Rare spawn: communication na may accountability.",
    "Baka kayo na ang test case ng healthy relationship sa app.",
    "Green flags everywhere. Nakakatakot sa sobrang ayos."
  ],
  "green-flag-growing": [
    "May progress. Hindi perfect, pero aligned.",
    "Nag-uusap kayo nang maayos. Historic event.",
    "Potentially healthy. Keep watering this behavior."
  ],
  "soft-launch-material": [
    "Pwede na i-soft launch sa close friends.",
    "Calm, cute, at walang unnecessary drama tax.",
    "Ito na yung bihirang tahimik pero secure na vibe."
  ]
};

export function getRandomSavageLine(verdict: VerdictKey): string {
  const lines = savageByVerdict[verdict];
  return lines[Math.floor(Math.random() * lines.length)] ?? "This is not therapy. This is vibes.";
}
