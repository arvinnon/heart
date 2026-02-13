"use client";

import { motion } from "framer-motion";

export function FakeAiScan() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-white/20 bg-black/20 p-5 sm:p-6"
    >
      <p className="text-xs uppercase tracking-[0.25em] text-white/70">Analyzing Relationship Drama</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-hot via-clown to-mint"
          initial={{ width: "15%" }}
          animate={{ width: "96%" }}
          transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
      </div>
      <p className="mt-4 text-sm text-white/80 sm:text-base">Delulu model v2.0 is reading your receipts...</p>
    </motion.div>
  );
}
