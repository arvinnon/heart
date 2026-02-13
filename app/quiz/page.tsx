import { QuizClient } from "@/components/QuizClient";
import { Mode } from "@/lib/types";

function resolveMode(input: string | null): Mode {
  if (input === "judge-partner") {
    return "judge-partner";
  }

  return "am-i-red-flag";
}

type QuizPageProps = {
  searchParams?: Promise<{ mode?: string }>;
};

export default async function QuizPage({ searchParams }: QuizPageProps) {
  const params = (await searchParams) ?? {};
  const mode = resolveMode(params.mode ?? null);

  return (
    <main className="container-width py-6 sm:py-8 lg:py-10">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6">
        <p className="text-xs uppercase tracking-[0.25em] text-white/70">Mode</p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          {mode === "judge-partner" ? "Judge Partner" : "Am I The Red Flag"}
        </h1>
        </header>

        <QuizClient mode={mode} />
      </div>
    </main>
  );
}
