import Link from "next/link";
import { ReactNode } from "react";

type ModeCardProps = {
  href: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
};

export function ModeCard({ href, title, subtitle, icon }: ModeCardProps) {
  return (
    <Link
      href={href}
      className="group block h-full rounded-3xl border border-white/15 bg-card/80 p-5 shadow-pop transition hover:-translate-y-1 hover:border-white/35 sm:p-6"
    >
      <p className="mb-3 text-3xl sm:text-4xl">{icon}</p>
      <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{title}</h3>
      <p className="mt-2 text-sm text-white/80 sm:text-base">{subtitle}</p>
      <p className="mt-5 inline-flex min-h-9 items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90">
        Start chaos
      </p>
    </Link>
  );
}
