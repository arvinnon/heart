"use client";

import { useState } from "react";

type DownloadResultImageProps = {
  slug: string;
  emoji: string;
  title: string;
  savageLine: string;
  badge: string;
  modeLabel: string;
  redScore: number;
  greenScore: number;
  clownScore: number;
};

type FileType = "png" | "jpeg";

const STORY_WIDTH = 1080;
const STORY_HEIGHT = 1920;

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(nextLine).width <= maxWidth) {
      currentLine = nextLine;
    } else {
      if (currentLine) {
        lines.push(currentLine);
      }
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);

  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function getLimitedLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const rawLines = wrapText(ctx, text, maxWidth);
  const lines = rawLines.slice(0, maxLines);

  if (rawLines.length > maxLines) {
    let lastLine = lines[maxLines - 1] ?? "";
    while (lastLine.length > 0 && ctx.measureText(`${lastLine}...`).width > maxWidth) {
      lastLine = lastLine.slice(0, -1);
    }
    lines[maxLines - 1] = `${lastLine.trimEnd()}...`;
  }

  return lines;
}

function drawParagraphLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  lineHeight: number
) {
  lines.forEach((line, i) => {
    ctx.fillText(line, x, y + i * lineHeight);
  });
}

function drawScoreBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  label: string,
  value: number,
  total: number,
  color: string
) {
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.font = "600 28px Space Grotesk, system-ui, sans-serif";
  ctx.fillText(label, x, y);

  const trackY = y + 22;
  const trackHeight = 26;

  drawRoundedRect(ctx, x, trackY, width, trackHeight, 13);
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.fill();

  const ratio = total > 0 ? value / total : 0;
  const fillWidth = Math.max(0, Math.min(width, Math.round(ratio * width)));

  if (fillWidth > 0) {
    drawRoundedRect(ctx, x, trackY, Math.max(fillWidth, 24), trackHeight, 13);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function renderStoryCanvas(props: DownloadResultImageProps): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = STORY_WIDTH;
  canvas.height = STORY_HEIGHT;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas is not supported in this browser.");
  }

  const gradient = ctx.createLinearGradient(0, 0, STORY_WIDTH, STORY_HEIGHT);
  gradient.addColorStop(0, "#ff2e63");
  gradient.addColorStop(0.52, "#511048");
  gradient.addColorStop(1, "#120014");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, STORY_WIDTH, STORY_HEIGHT);

  const circleSet = [
    { x: 120, y: 220, r: 170, color: "rgba(255, 255, 255, 0.08)" },
    { x: 980, y: 320, r: 190, color: "rgba(255, 204, 41, 0.16)" },
    { x: 920, y: 1520, r: 240, color: "rgba(30, 221, 154, 0.14)" },
    { x: 120, y: 1700, r: 210, color: "rgba(255, 126, 182, 0.16)" }
  ];

  for (const circle of circleSet) {
    ctx.fillStyle = circle.color;
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.r, 0, Math.PI * 2);
    ctx.fill();
  }

  drawRoundedRect(ctx, 70, 80, 940, 1760, 52);
  ctx.fillStyle = "rgba(8, 0, 16, 0.4)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.font = "700 40px Space Grotesk, system-ui, sans-serif";
  ctx.fillText("Finding Jowa?", 120, 180);

  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.font = "600 31px Space Grotesk, system-ui, sans-serif";
  ctx.fillText(props.modeLabel.toUpperCase(), 120, 238);

  ctx.font = "120px Apple Color Emoji, Segoe UI Emoji, sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(props.emoji, 120, 392);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 80px Space Grotesk, system-ui, sans-serif";
  const titleLines = getLimitedLines(ctx, props.title, 820, 3);
  const titleY = 510;
  drawParagraphLines(ctx, titleLines, 120, titleY, 92);

  const badgeY = titleY + titleLines.length * 92 + 34;
  drawRoundedRect(ctx, 120, badgeY, 300, 68, 34);
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 26px Space Grotesk, system-ui, sans-serif";
  ctx.fillText(props.badge, 150, badgeY + 45);

  const savageHeaderY = badgeY + 154;
  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.font = "700 29px Space Grotesk, system-ui, sans-serif";
  ctx.fillText("Savage Verdict", 120, savageHeaderY);

  ctx.fillStyle = "#ffffff";
  ctx.font = "600 52px Space Grotesk, system-ui, sans-serif";
  const savageTextY = savageHeaderY + 78;
  const savageLines = getLimitedLines(ctx, props.savageLine, 820, 4);
  drawParagraphLines(ctx, savageLines, 120, savageTextY, 66);

  const breakdownX = 120;
  const breakdownY = savageTextY + savageLines.length * 66 + 72;
  const breakdownWidth = 840;
  const breakdownHeight = 420;
  const scoreTotal = props.redScore + props.greenScore + props.clownScore;

  drawRoundedRect(ctx, breakdownX, breakdownY, breakdownWidth, breakdownHeight, 28);
  ctx.fillStyle = "rgba(9, 0, 20, 0.62)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.font = "700 30px Space Grotesk, system-ui, sans-serif";
  ctx.fillText("BREAKDOWN", breakdownX + 42, breakdownY + 56);

  drawScoreBar(
    ctx,
    breakdownX + 42,
    breakdownY + 118,
    breakdownWidth - 84,
    "RED FLAG",
    props.redScore,
    scoreTotal,
    "#ff2e63"
  );
  drawScoreBar(
    ctx,
    breakdownX + 42,
    breakdownY + 206,
    breakdownWidth - 84,
    "GREEN FLAG",
    props.greenScore,
    scoreTotal,
    "#1edd9a"
  );
  drawScoreBar(
    ctx,
    breakdownX + 42,
    breakdownY + 294,
    breakdownWidth - 84,
    "CLOWN ENERGY",
    props.clownScore,
    scoreTotal,
    "#ffcc29"
  );

  ctx.fillStyle = "#ffffff";
  ctx.font = "600 35px Space Grotesk, system-ui, sans-serif";
  ctx.fillText(`Mode: ${props.modeLabel}`, breakdownX + 42, breakdownY + 392);

  ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
  ctx.font = "500 22px Space Grotesk, system-ui, sans-serif";
  ctx.fillText(`findingjowa.app/result/${props.slug}`, 120, 1818);

  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement, type: FileType): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const mimeType = type === "png" ? "image/png" : "image/jpeg";
    const quality = type === "png" ? undefined : 0.93;

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Failed to render image blob."));
          return;
        }

        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export function DownloadResultImage(props: DownloadResultImageProps) {
  const [downloading, setDownloading] = useState<FileType | null>(null);

  async function download(type: FileType) {
    try {
      setDownloading(type);
      const canvas = renderStoryCanvas(props);
      const blob = await canvasToBlob(canvas, type);
      const extension = type === "jpeg" ? "jpg" : "png";
      const fileName = `finding-jowa-${props.slug}.${extension}`;
      const file = new File([blob], fileName, { type: blob.type });

      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: "Finding Jowa Result"
          });
          return;
        } catch (shareError) {
          if (shareError instanceof DOMException && shareError.name === "AbortError") {
            return;
          }
        }
      }

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName;
      link.rel = "noopener";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
    } finally {
      setDownloading(null);
    }
  }

  return (
    <section className="rounded-3xl border border-white/20 bg-white/5 p-5 sm:p-6">
      <p className="text-xs uppercase tracking-[0.26em] text-white/70">Download Story</p>
      <p className="mt-2 text-sm text-white/85">
        Save your result as image and drop it sa Story or GC receipts.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => void download("png")}
          disabled={downloading !== null}
          className="min-h-12 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-black disabled:opacity-60"
        >
          {downloading === "png" ? "Rendering PNG..." : "Download PNG"}
        </button>
        <button
          type="button"
          onClick={() => void download("jpeg")}
          disabled={downloading !== null}
          className="min-h-12 rounded-2xl border border-white/35 bg-black/20 px-4 py-3 text-sm font-bold text-white disabled:opacity-60"
        >
          {downloading === "jpeg" ? "Rendering JPG..." : "Download JPG"}
        </button>
      </div>
    </section>
  );
}
