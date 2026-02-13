import { Metadata } from "next";
import { DownloadResultImage } from "@/components/DownloadResultImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScoreBars } from "@/components/ScoreBars";
import { ShareActions } from "@/components/ShareActions";
import { formatMode } from "@/lib/copy";
import { getResultBySlug } from "@/lib/results";
import { verdictMap } from "@/lib/verdicts";

type ResultPageProps = {
  params: Promise<{ slug: string }>;
};

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export async function generateMetadata({ params }: ResultPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getResultBySlug(slug);

  if (!result) {
    return {
      title: "Result not found",
      description: "This chaos link expired or never existed."
    };
  }

  const meta = verdictMap[result.verdict];
  const title = `${meta.emoji} ${result.title}`;
  const description = result.savage_line;
  const imageUrl = `${appUrl}/api/og?slug=${encodeURIComponent(slug)}`;
  const canonicalUrl = `${appUrl}/result/${slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: result.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl]
    }
  };
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { slug } = await params;
  const result = await getResultBySlug(slug);

  if (!result) {
    notFound();
  }

  const verdict = verdictMap[result.verdict];
  const shareUrl = `${appUrl}/result/${slug}`;

  return (
    <main className="container-width py-6 sm:py-8 lg:py-10">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
        <section className="rounded-3xl border border-white/20 bg-black/20 p-5 shadow-pop sm:p-6 lg:p-7">
          <p className="text-xs uppercase tracking-[0.26em] text-white/70">Share first, analyze later</p>
          <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            {verdict.emoji} {result.title}
          </h1>
          <p className="mt-3 text-sm text-white/90 sm:text-base">{result.savage_line}</p>
          <p className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
            {verdict.badge}
          </p>

          <div className="mt-6">
            <ShareActions title={result.title} savageLine={result.savage_line} shareUrl={shareUrl} />
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-3xl border border-white/20 bg-card/80 p-5 sm:p-6 lg:p-7">
            <p className="text-xs uppercase tracking-[0.25em] text-white/70">Breakdown</p>
            <div className="mt-4">
              <ScoreBars red={result.total_red} green={result.total_green} clown={result.total_clown} />
            </div>
            <p className="mt-5 text-sm text-white/80">Mode: {formatMode(result.mode)}</p>
          </section>

          <DownloadResultImage
            slug={slug}
            emoji={verdict.emoji}
            title={result.title}
            savageLine={result.savage_line}
            badge={verdict.badge}
            modeLabel={formatMode(result.mode)}
            redScore={result.total_red}
            greenScore={result.total_green}
            clownScore={result.total_clown}
          />
        </div>
      </div>

      <section className="mx-auto mt-6 grid w-full max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          href="/quiz?mode=judge-partner"
          className="min-h-12 rounded-2xl border border-white/30 bg-white/5 px-4 py-4 text-center text-sm font-bold text-white"
        >
          Judge another partner
        </Link>
        <Link
          href="/quiz?mode=am-i-red-flag"
          className="min-h-12 rounded-2xl border border-white/30 bg-white/5 px-4 py-4 text-center text-sm font-bold text-white"
        >
          Roast yourself again
        </Link>
      </section>
    </main>
  );
}
