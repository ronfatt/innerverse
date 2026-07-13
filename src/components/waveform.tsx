"use client";

import { motion } from "framer-motion";

export function Waveform({ active = true }: { active?: boolean }) {
  return (
    <div className="flex h-28 items-center justify-center gap-1.5">
      {Array.from({ length: 32 }).map((_, index) => (
        <motion.span
          key={index}
          className="w-1.5 rounded-full bg-gradient-to-t from-roseglow via-nebula to-aurora"
          initial={{ height: 18 }}
          animate={{ height: active ? [16, 72 - (index % 7) * 6, 24 + (index % 5) * 9, 18] : 18 }}
          transition={{ duration: 1.1 + (index % 5) * 0.08, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
