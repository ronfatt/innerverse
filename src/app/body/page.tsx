"use client";

import { useState } from "react";
import { Link2, PersonStanding } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { PageHeader } from "@/components/page-header";
import { useAppState } from "@/lib/app-state";
import { bodyParts } from "@/lib/mock-data";

export default function BodyPage() {
  const { currentMood } = useAppState();
  const [selected, setSelected] = useState(bodyParts[1]);
  const [level, setLevel] = useState(5);
  const [sensation, setSensation] = useState("紧绷");

  return (
    <CosmicShell>
      <PageHeader title="身体觉察" subtitle="通过发光轮廓留意身体信号" />

      <GlassCard glow className="p-5">
        <div className="relative mx-auto h-[460px] max-w-[260px]">
          <div className="absolute left-1/2 top-3 h-16 w-16 -translate-x-1/2 rounded-full border border-white/25 bg-white/8" />
          <div className="absolute left-1/2 top-20 h-48 w-28 -translate-x-1/2 rounded-[42px] border border-white/25 bg-white/8" />
          <div className="absolute left-[12%] top-28 h-36 w-12 rotate-12 rounded-full border border-white/20 bg-white/7" />
          <div className="absolute right-[12%] top-28 h-36 w-12 -rotate-12 rounded-full border border-white/20 bg-white/7" />
          <div className="absolute left-[31%] top-64 h-40 w-12 rounded-full border border-white/20 bg-white/7" />
          <div className="absolute right-[31%] top-64 h-40 w-12 rounded-full border border-white/20 bg-white/7" />
          {bodyParts.map((part) => (
            <button
              key={part.id}
              type="button"
              onClick={() => setSelected(part)}
              className={`absolute h-11 min-w-16 -translate-x-1/2 -translate-y-1/2 rounded-full px-3 text-xs shadow-glow ${selected.id === part.id ? "bg-aurora text-cosmic" : "bg-white/14 text-white"}`}
              style={{ top: part.top, left: part.left }}
            >
              {part.label}
            </button>
          ))}
          <PersonStanding className="absolute bottom-2 left-1/2 h-8 w-8 -translate-x-1/2 text-white/35" />
        </div>
      </GlassCard>

      <GlassCard className="mt-5 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/52">当前部位</p>
            <h2 className="text-2xl font-semibold">{selected.label}</h2>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-aurora">{level}/10</span>
        </div>
        <p className="mt-3 text-sm leading-6 text-white/62">{selected.note}</p>
        <input
          type="range"
          min="1"
          max="10"
          value={level}
          onChange={(event) => setLevel(Number(event.target.value))}
          className="mt-5 w-full accent-cyan-300"
          aria-label="不适程度"
        />
        <div className="mt-4 flex flex-wrap gap-2">{["紧绷", "疼痛", "冷热", "麻木", "压迫感"].map((item) => <button key={item} type="button" onClick={() => setSensation(item)} className={`min-h-11 rounded-2xl px-3 text-xs ${sensation === item ? "bg-white text-cosmic" : "bg-white/8 text-white/60"}`}>{item}</button>)}</div>
        <div className="mt-4 rounded-2xl bg-white/7 p-4"><p className="text-xs text-aurora">推荐放松练习</p><p className="mt-2 text-sm leading-6 text-white/62">让肩膀下沉，呼气比吸气长两秒；把注意力温和地停在{selected.label}，不强迫它立刻消失。</p></div>
      </GlassCard>

      <GlassCard className="mt-5 flex items-start gap-3 p-4">
        <Link2 className="mt-0.5 h-5 w-5 shrink-0 text-aurora" />
        <p className="text-sm leading-6 text-white/62">
          已关联今日情绪「{currentMood}」与感觉「{sensation}」。身体觉察只用于自我观察，不构成医疗诊断；持续、严重或突然的不适请寻求专业医疗帮助。
        </p>
      </GlassCard>
    </CosmicShell>
  );
}
