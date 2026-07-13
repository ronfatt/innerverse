"use client";

import { useEffect, useState } from "react";
import { HeartPulse, Mic2, Phone } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { NeonButton } from "@/components/neon-button";
import { PageHeader } from "@/components/page-header";
import { CrisisSupport } from "@/components/crisis-support";

const grounding = [
  "看见 5 个物品",
  "触摸 4 种质感",
  "听见 3 种声音",
  "闻到 2 种气味",
  "说出 1 件此刻安全的事"
];

export default function RescuePage() {
  const [seconds, setSeconds] = useState(30);
  const [running, setRunning] = useState(false);
  const [intensity, setIntensity] = useState(6);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [running, seconds]);

  return (
    <CosmicShell>
      <PageHeader title="情绪急救模式" subtitle="先稳定身体，再处理事情。非医学诊断。" />

      <GlassCard glow className="p-5 text-center">
        <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-roseglow/30 bg-roseglow/10">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-roseglow to-aurora shadow-glow">
            <span className="text-4xl font-semibold">{seconds}</span>
          </div>
        </div>
        <h2 className="mt-4 text-xl font-semibold">30 秒呼吸引导</h2>
        <p className="mt-2 text-sm leading-6 text-white/58">吸气 4 秒，停留 2 秒，呼气 6 秒。只需要跟着一轮。</p>
        <div className="mt-5">
          <NeonButton onClick={() => {
            if (seconds <= 0) setSeconds(30);
            setRunning((value) => !value);
          }}>
            {running ? "暂停呼吸引导" : "开始呼吸引导"}
          </NeonButton>
        </div>
      </GlassCard>

      <GlassCard className="mt-5 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">情绪强度</h2>
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-aurora">{intensity}/10</span>
        </div>
        <input
          aria-label="情绪强度"
          type="range"
          min="1"
          max="10"
          value={intensity}
          onChange={(event) => setIntensity(Number(event.target.value))}
          className="mt-5 w-full accent-cyan-300"
        />
      </GlassCard>

      <GlassCard className="mt-5 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-aurora">
            <Mic2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold">AI 安抚语音</h2>
            <p className="mt-1 text-xs text-white/50">占位播放器：真实版本可接入 TTS 与情绪安全策略。</p>
          </div>
        </div>
        <p className="mt-4 rounded-2xl bg-white/8 p-4 text-sm leading-6 text-white/64">
          我在这里。你不需要马上解释全部事情。先把双脚放稳，告诉身体：这一刻我正在被照顾。
        </p>
      </GlassCard>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">五感 Grounding</h2>
        <div className="space-y-2">
          {grounding.map((item, index) => (
            <GlassCard key={item} className="flex items-center gap-3 p-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-sm text-aurora">{index + 1}</span>
              <span className="text-sm text-white/68">{item}</span>
            </GlassCard>
          ))}
        </div>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <a href="sms:?&body=我现在不太好，能陪我十分钟吗？"><GlassCard className="h-full p-4">
          <Phone className="h-6 w-6 text-aurora" />
          <h3 className="mt-3 font-semibold">联系可信任的人</h3>
          <p className="mt-1 text-xs leading-5 text-white/50">可以先发：“我现在不太好，能陪我 10 分钟吗？”</p>
        </GlassCard></a>
        <GlassCard className="p-4">
          <HeartPulse className="h-6 w-6 text-roseglow" />
          <h3 className="mt-3 font-semibold">降低刺激</h3>
          <p className="mt-1 text-xs leading-5 text-white/50">放下争论、关掉强刺激内容，喝水或坐下。</p>
        </GlassCard>
      </div>

      <div className="mt-5"><CrisisSupport /></div>
    </CosmicShell>
  );
}
