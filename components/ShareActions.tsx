"use client";

import { buildShareText } from "@/lib/copy";
import { useState } from "react";

type ShareActionsProps = {
  title: string;
  savageLine: string;
  shareUrl: string;
};

export function ShareActions({ title, savageLine, shareUrl }: ShareActionsProps) {
  const [copied, setCopied] = useState(false);
  const shareText = buildShareText({ title, savageLine, url: shareUrl });

  async function onNativeShare() {
    if (!navigator.share) {
      await copyLink();
      return;
    }

    try {
      await navigator.share({
        title,
        text: `${savageLine}`,
        url: shareUrl
      });
    } catch {
      // User canceled share sheet.
    }
  }

  async function copyLink() {
    await navigator.clipboard.writeText(`${shareText}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <button
        type="button"
        onClick={onNativeShare}
        className="w-full min-h-12 rounded-2xl bg-white px-5 py-4 text-base font-bold text-black"
      >
        Share to GC now
      </button>
      <button
        type="button"
        onClick={copyLink}
        className="w-full min-h-12 rounded-2xl border border-white/35 bg-white/5 px-5 py-4 text-base font-semibold text-white"
      >
        {copied ? "Copied. Send mo na." : "Copy savage text"}
      </button>
    </div>
  );
}
