export function buildShareText(args: { title: string; savageLine: string; url: string }): string {
  return `${args.title}\n\n${args.savageLine}\n\nJudge us here: ${args.url}`;
}

export function formatMode(mode: string): string {
  return mode === "judge-partner" ? "Judge Partner" : "Am I The Red Flag";
}
