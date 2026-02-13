export default function LoadingResult() {
  return (
    <main className="container-width py-8">
      <section className="animate-pulse rounded-3xl border border-white/20 bg-black/20 p-6">
        <div className="h-4 w-40 rounded bg-white/20" />
        <div className="mt-4 h-10 w-4/5 rounded bg-white/20" />
        <div className="mt-3 h-4 w-full rounded bg-white/20" />
        <div className="mt-3 h-4 w-5/6 rounded bg-white/20" />
      </section>
    </main>
  );
}
