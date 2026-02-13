import { ModeCard } from "@/components/ModeCard";

export default function HomePage() {
  return (
    <main className="container-width py-6 sm:py-8 lg:py-10">
      <section className="mx-auto w-full max-w-5xl rounded-3xl border border-white/20 bg-black/20 p-5 shadow-pop backdrop-blur sm:p-7 md:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">Balentayms Chaos Engine</p>
        <h1 className="mt-3 font-[var(--font-display)] text-5xl uppercase leading-none text-white sm:text-6xl lg:text-7xl">
          Finding
          <br />
          Jowa?
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-white/85 sm:text-base">
          Sagot lang, then we expose the truth. 😂
        </p>
      </section>

      <section className="mx-auto mt-6 grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
        <ModeCard
          href="/quiz?mode=judge-partner"
          icon="👀"
          title="Judge Partner"
          subtitle="Para sa ka-talking stage na puro mixed signals."
        />
        <ModeCard
          href="/quiz?mode=am-i-red-flag"
          icon="🤨"
          title="Am I The Red Flag"
          subtitle="Self-aware era. Or self-destruction. Same diff."
        />
      </section>

      <section className="mx-auto mt-8 w-full max-w-5xl rounded-3xl border border-white/20 bg-white/5 p-5 text-sm text-white/80 sm:text-base">
        <p>Delulu is the solulu.</p>
        <p className="mt-2">This is not therapy. This is vibes.</p>
      </section>
    </main>
  );
}
