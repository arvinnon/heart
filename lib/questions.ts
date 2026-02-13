import { Mode, Question } from "@/lib/types";

export const QUESTIONS_PER_RUN = 6;

const sharedQuestionBank: Question[] = [
  {
    id: "reply-speed",
    prompt: "Nag-text ka ng \"good morning\" at 9:02am. Reply niya?",
    choices: [
      {
        id: "same-energy",
        label: "9:03am. May matching sticker pa.",
        points: { red: 0, green: 3, clown: 0 }
      },
      {
        id: "night-shift",
        label: "11:48pm: \"slr kakagising ko lang\"",
        points: { red: 2, green: 0, clown: 2 }
      },
      {
        id: "seen-zoned",
        label: "Seen. Then nag-story ng coffee date.",
        points: { red: 4, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "label-check",
    prompt: "Kapag tinanong mo \"ano ba tayo?\"",
    choices: [
      {
        id: "clear-label",
        label: "\"Exclusive tayo, kalma ka lang.\"",
        points: { red: 0, green: 4, clown: 0 }
      },
      {
        id: "vibes-only",
        label: "\"Bakit kailangan i-label? We vibe naman.\"",
        points: { red: 2, green: 0, clown: 3 }
      },
      {
        id: "gaslight-special",
        label: "\"Ang toxic mo, grabe ka mag-demand.\"",
        points: { red: 5, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "money-moves",
    prompt: "Date bill reveal moment:",
    choices: [
      {
        id: "split-fair",
        label: "Kusa nag-ambag or nanlibre minsan.",
        points: { red: 0, green: 3, clown: 0 }
      },
      {
        id: "gcash-ghost",
        label: "\"Send ko mamaya\" tapos biglang may amnesia.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "wallet-who",
        label: "Never nagdala ng wallet. Kahit once.",
        points: { red: 4, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "social-media",
    prompt: "IG behavior niya kapag magkasama kayo:",
    choices: [
      {
        id: "soft-launch",
        label: "Low-key soft launch. Respectful and cute.",
        points: { red: 0, green: 2, clown: 1 }
      },
      {
        id: "hard-hide",
        label: "Tinago ka sa close friends na hindi ka kasama.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "thirst-traps",
        label: "Nagpo-post ng thirst trap after every away.",
        points: { red: 2, green: 0, clown: 3 }
      }
    ]
  },
  {
    id: "conflict-mode",
    prompt: "Kapag may tampuhan:",
    choices: [
      {
        id: "healthy-talk",
        label: "Naguusap kayo like adults. May closure.",
        points: { red: 0, green: 4, clown: 0 }
      },
      {
        id: "tweet-war",
        label: "Nagpapa-blind item sa Twitter.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "vanish",
        label: "Biglang missing for 3 days tapos \"busy lang\"",
        points: { red: 5, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "future-test",
    prompt: "Kapag topic na ang future plans:",
    choices: [
      {
        id: "calm-plan",
        label: "May realistic plans and boundaries.",
        points: { red: 0, green: 4, clown: 0 }
      },
      {
        id: "boracay-wedding",
        label: "After 2 weeks: \"Kasalan sa Boracay?\"",
        points: { red: 1, green: 0, clown: 4 }
      },
      {
        id: "error-404",
        label: "Topic changed agad. \"Tara milktea na lang\"",
        points: { red: 3, green: 0, clown: 2 }
      }
    ]
  },
  {
    id: "cancel-last-minute",
    prompt: "Date niyo tonight, 1 hour before meetup:",
    choices: [
      {
        id: "heads-up-resched",
        label: "Maayos nagpaalam and nag-resched agad.",
        points: { red: 0, green: 3, clown: 0 }
      },
      {
        id: "late-cancel",
        label: "\"Di pala ako makakaalis\" tapos seen ka na lang.",
        points: { red: 3, green: 0, clown: 1 }
      },
      {
        id: "ghost-cancel",
        label: "No reply. Biglang may story sa pobla.",
        points: { red: 4, green: 0, clown: 2 }
      }
    ]
  },
  {
    id: "ex-communication",
    prompt: "Status niya with ex:",
    choices: [
      {
        id: "clean-boundary",
        label: "Civil pero may clear boundaries.",
        points: { red: 0, green: 3, clown: 0 }
      },
      {
        id: "ex-bestie",
        label: "\"Friends lang kami\" pero nightly calls.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "secret-ex",
        label: "Tinago na may kausap pa palang ex.",
        points: { red: 5, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "phone-behavior",
    prompt: "Phone behavior kapag magkatabi kayo:",
    choices: [
      {
        id: "normal-phone",
        label: "Normal lang, walang over-defensive moves.",
        points: { red: 0, green: 2, clown: 0 }
      },
      {
        id: "face-down",
        label: "Laging face-down tapos kabado every ping.",
        points: { red: 3, green: 0, clown: 1 }
      },
      {
        id: "password-panic",
        label: "Nagpanic nung nahawakan mo for 2 seconds.",
        points: { red: 4, green: 0, clown: 2 }
      }
    ]
  },
  {
    id: "effort-check",
    prompt: "Effort niya kapag busy ka:",
    choices: [
      {
        id: "steady-effort",
        label: "Consistent pa rin kahit low-maintenance day.",
        points: { red: 0, green: 4, clown: 0 }
      },
      {
        id: "breadcrumbing",
        label: "Puro breadcrumbs: one-word replies then vanish.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "attention-only-when",
        label: "Active lang pag bored or may kailangan.",
        points: { red: 4, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "friend-intro",
    prompt: "Na-introduce ka na ba sa friends/fam?",
    choices: [
      {
        id: "introduced",
        label: "Yes, hindi tinatago and proud ipakilala.",
        points: { red: 0, green: 4, clown: 0 }
      },
      {
        id: "pending-forever",
        label: "Soon daw, pero 6 months na soon.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "double-life",
        label: "May second life pala. Hindi ka kasama sa kwento.",
        points: { red: 5, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "apology-style",
    prompt: "Kapag nagkamali siya:",
    choices: [
      {
        id: "accountable",
        label: "Direct apology + may effort mag-improve.",
        points: { red: 0, green: 4, clown: 0 }
      },
      {
        id: "sorry-but",
        label: "\"Sorry pero kasalanan mo rin naman.\"",
        points: { red: 4, green: 0, clown: 1 }
      },
      {
        id: "gift-bribe",
        label: "No apology, gift lang para matapos.",
        points: { red: 2, green: 0, clown: 3 }
      }
    ]
  },
  {
    id: "consistency-online-offline",
    prompt: "Online vs real-life personality niya:",
    choices: [
      {
        id: "same-person",
        label: "Same energy online and offline. No surprises.",
        points: { red: 0, green: 3, clown: 0 }
      },
      {
        id: "hot-cold",
        label: "Sweet sa chat, cold in person.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "public-private-opposite",
        label: "Public flex, private neglect.",
        points: { red: 4, green: 0, clown: 1 }
      }
    ]
  },
  {
    id: "time-respect",
    prompt: "Respect niya sa oras mo:",
    choices: [
      {
        id: "on-time",
        label: "On time or maagang nagsasabi kapag late.",
        points: { red: 0, green: 3, clown: 0 }
      },
      {
        id: "always-late",
        label: "Laging 1 hour late, no warning.",
        points: { red: 3, green: 0, clown: 2 }
      },
      {
        id: "cancel-repeat",
        label: "Paulit-ulit cancel pag ikaw na ang nag-ready.",
        points: { red: 4, green: 0, clown: 1 }
      }
    ]
  }
];

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function getQuestionBankByMode(mode: Mode): Question[] {
  if (mode === "judge-partner") {
    return sharedQuestionBank;
  }

  return sharedQuestionBank;
}

export function getRandomQuestions(mode: Mode, count: number = QUESTIONS_PER_RUN): Question[] {
  const bank = getQuestionBankByMode(mode);
  return shuffle(bank).slice(0, Math.min(count, bank.length));
}
