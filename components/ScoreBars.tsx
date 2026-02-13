type ScoreBarsProps = {
  red: number;
  green: number;
  clown: number;
};

function width(value: number, total: number): string {
  if (total <= 0) {
    return "0%";
  }

  return `${Math.max(6, Math.round((value / total) * 100))}%`;
}

export function ScoreBars({ red, green, clown }: ScoreBarsProps) {
  const total = red + green + clown;

  return (
    <div className="space-y-3">
      <div>
        <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/70">Red flag</p>
        <div className="h-3 rounded-full bg-white/10">
          <div className="h-full rounded-full bg-hot" style={{ width: width(red, total) }} />
        </div>
      </div>
      <div>
        <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/70">Green flag</p>
        <div className="h-3 rounded-full bg-white/10">
          <div className="h-full rounded-full bg-mint" style={{ width: width(green, total) }} />
        </div>
      </div>
      <div>
        <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/70">Clown energy</p>
        <div className="h-3 rounded-full bg-white/10">
          <div className="h-full rounded-full bg-clown" style={{ width: width(clown, total) }} />
        </div>
      </div>
    </div>
  );
}
