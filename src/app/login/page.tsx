"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Fingerprint, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { NeonButton } from "@/components/neon-button";
import { useAppState } from "@/lib/app-state";

export default function LoginPage() {
  const router = useRouter();
  const { userName, setUserName } = useAppState();
  const [name, setName] = useState(userName);

  return (
    <CosmicShell showNav={false} className="flex flex-col justify-between py-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-aurora">MindMirror</p>
          <h1 className="text-3xl font-semibold">心镜</h1>
        </div>
        <div className="glass flex h-12 w-12 items-center justify-center rounded-2xl">
          <Sparkles className="h-6 w-6 text-aurora" />
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="py-10"
      >
        <div className="relative mx-auto mb-8 flex h-64 w-64 items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-roseglow/50 via-nebula/40 to-aurora/40 blur-xl"
            animate={{ rotate: 360, scale: [1, 1.08, 1] }}
            transition={{ rotate: { duration: 18, repeat: Infinity, ease: "linear" }, scale: { duration: 4, repeat: Infinity } }}
          />
          <div className="glass neon-border relative flex h-52 w-52 items-center justify-center rounded-full">
            <BrainCircuit className="h-20 w-20 text-white drop-shadow-[0_0_22px_rgba(56,248,255,0.7)]" />
          </div>
        </div>
        <h2 className="text-center text-4xl font-semibold leading-tight tracking-normal">
          和内在宇宙
          <br />
          重新对齐
        </h2>
        <p className="mx-auto mt-4 max-w-xs text-center text-sm leading-6 text-white/62">
          用语音、情绪趋势与温柔仪式，生成属于你的 AI 灵魂天气。
        </p>
      </motion.section>

      <GlassCard className="p-4">
        <label className="text-xs uppercase tracking-[0.22em] text-white/45">昵称</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30"
          placeholder="输入你的心镜昵称"
        />
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-3">
          <NeonButton
            onClick={() => {
              setUserName(name.trim() || "小宇宙旅人");
              router.push("/dashboard");
            }}
          >
            进入心镜
          </NeonButton>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="glass flex h-12 w-12 items-center justify-center rounded-2xl text-aurora"
            aria-label="快速体验"
          >
            <Fingerprint className="h-5 w-5" />
          </button>
        </div>
      </GlassCard>
    </CosmicShell>
  );
}
