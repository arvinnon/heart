import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-width py-10">
      <section className="rounded-3xl border border-white/20 bg-black/20 p-6 text-center">
        <p className="text-5xl">404</p>
        <h1 className="mt-3 text-3xl font-black">Result not found</h1>
        <p className="mt-2 text-sm text-white/80">Mukhang hindi na-save ang chaos link na ito.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl border border-white/30 bg-white/5 px-4 py-3 text-sm font-semibold"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
