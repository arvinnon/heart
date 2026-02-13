"use client";

import { getRandomQuestions } from "@/lib/questions";
import { addPoints, emptyTotals, resolveVerdict } from "@/lib/scoring";
import { getRandomSavageLine } from "@/lib/savage-lines";
import { Mode, Totals } from "@/lib/types";
import { verdictMap } from "@/lib/verdicts";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FakeAiScan } from "@/components/FakeAiScan";

type QuizClientProps = {
  mode: Mode;
};

type SubmitState = "idle" | "analyzing" | "saving";

export function QuizClient({ mode }: QuizClientProps) {
  const router = useRouter();
  const shuffledQuestions = useMemo(() => getRandomQuestions(mode), [mode]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [totals, setTotals] = useState<Totals>(emptyTotals);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [pendingPayload, setPendingPayload] = useState<{
    answers: string[];
    totals: Totals;
  } | null>(null);

  const currentQuestion = shuffledQuestions[index];
  const progress = Math.round((index / shuffledQuestions.length) * 100);
  const isComplete = index >= shuffledQuestions.length;

  const previewVerdict = useMemo(() => {
    const key = resolveVerdict(totals);
    return verdictMap[key];
  }, [totals]);

  async function chooseAnswer(choiceId: string) {
    if (submitState !== "idle") {
      return;
    }

    if (!currentQuestion) {
      return;
    }

    setError(null);
    const choice = currentQuestion.choices.find((item) => item.id === choiceId);
    if (!choice) {
      return;
    }

    const nextAnswers = [...answers, choice.id];
    const nextTotals = addPoints(totals, choice.points);

    setAnswers(nextAnswers);
    setTotals(nextTotals);

    const nextIndex = index + 1;
    setIndex(nextIndex);

    if (nextIndex === shuffledQuestions.length) {
      setPendingPayload({ answers: nextAnswers, totals: nextTotals });
      setSubmitState("analyzing");
      await new Promise((resolve) => setTimeout(resolve, 1400));
      setSubmitState("saving");
      await submitResult(nextAnswers, nextTotals);
    }
  }

  async function submitResult(selectedAnswers: string[], finalTotals: Totals) {
    try {
      setError(null);
      const verdict = resolveVerdict(finalTotals);
      const meta = verdictMap[verdict];
      const savageLine = getRandomSavageLine(verdict);

      const response = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          totals: finalTotals,
          verdict,
          title: meta.title,
          savageLine,
          answers: selectedAnswers
        })
      });

      if (!response.ok) {
        throw new Error("Failed to save your chaos result.");
      }

      const payload = (await response.json()) as { slug: string };
      router.push(`/result/${payload.slug}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "May konting technical heartbreak.");
      setSubmitState("idle");
      setIndex(shuffledQuestions.length);
    }
  }

  function retrySubmit() {
    if (!pendingPayload) {
      return;
    }

    setSubmitState("saving");
    void submitResult(pendingPayload.answers, pendingPayload.totals);
  }

  if (submitState !== "idle" || isComplete) {
    return (
      <section className="space-y-6">
        <FakeAiScan />
        <div className="rounded-3xl border border-white/20 bg-white/5 p-5 text-white sm:p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-white/70">Current trajectory</p>
          <h2 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">
            {previewVerdict.emoji} {previewVerdict.title}
          </h2>
          <p className="mt-2 text-sm text-white/80 sm:text-base">{previewVerdict.subtitle}</p>
          {error ? <p className="mt-4 text-sm text-red-200">{error}</p> : null}
          {error && pendingPayload ? (
            <button
              type="button"
              onClick={retrySubmit}
              className="mt-4 min-h-11 rounded-xl border border-white/35 bg-white/10 px-4 py-2 text-sm font-semibold text-white"
            >
              Retry save result
            </button>
          ) : null}
        </div>
      </section>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-full bg-white/10 p-1">
        <div className="h-2 rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-hot via-blush to-clown"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.24 }}
          className="rounded-3xl border border-white/20 bg-card/80 p-5 shadow-pop sm:p-6"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-white/70">
            Question {index + 1} / {shuffledQuestions.length}
          </p>
          <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">{currentQuestion.prompt}</h2>

          <div className="mt-6 space-y-3">
            {currentQuestion.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                onClick={() => void chooseAnswer(choice.id)}
                className="w-full rounded-2xl border border-white/25 bg-white/5 px-4 py-4 text-left text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/15 sm:text-base"
              >
                {choice.label}
              </button>
            ))}
          </div>
        </motion.article>
      </AnimatePresence>

      <p className="text-center text-xs text-white/70">This is not therapy. This is vibes.</p>

      <div className="text-center">
        <Link href="/" className="text-sm font-semibold text-white/80 underline-offset-4 hover:underline">
          Back to mode select
        </Link>
      </div>
    </section>
  );
}
