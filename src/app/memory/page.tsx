"use client";

import { useState } from "react";
import { Activity, Check, Clock3, DoorOpen, Flame, Flower2, Waves } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { PageHeader } from "@/components/page-header";
import { useAppState } from "@/lib/app-state";
import { memoryInsights, memoryPoints } from "@/lib/mock-data";

export default function MemoryPage() {
  const { journal, sessions, toggleAction } = useAppState();
  const [range, setRange] = useState("7 天");
  return <CosmicShell><PageHeader title="情绪记录" subtitle="看见情绪趋势、记忆胶囊与成长洞察" />
    <div className="mb-5 grid grid-cols-3 gap-2">{["7 天", "30 天", "90 天"].map((item) => <button key={item} onClick={() => setRange(item)} className={`min-h-12 rounded-2xl text-sm ${range === item ? "bg-white text-cosmic" : "bg-white/8 text-white/60"}`}>{item}</button>)}</div>
    <GlassCard glow className="p-5"><div className="flex items-center justify-between"><div><p className="text-sm text-white/48">{range}内在稳定度</p><h1 className="mt-1 text-3xl font-semibold">74%</h1></div><Activity className="h-8 w-8 text-aurora" /></div><div className="mt-5 flex h-32 items-end gap-2">{memoryPoints.map((point) => <div key={point.day} className="flex flex-1 flex-col items-center gap-2"><div className="flex h-24 w-full items-end rounded-full bg-white/7"><div className="w-full rounded-full bg-gradient-to-t from-roseglow to-aurora" style={{ height: `${point.value}%` }} /></div><span className="text-[10px] text-white/40">{point.day}</span></div>)}</div></GlassCard>
    <section className="mt-5 grid grid-cols-2 gap-3"><Change icon={DoorOpen} label="边界感" value="模糊 → 清晰" /><Change icon={Flame} label="行动力" value="微弱 → 稳定" /><Change icon={Waves} label="情绪流动" value="停滞 → 舒缓" /><Change icon={Flower2} label="恢复感" value="本周 +12%" /></section>
    <section className="mt-6"><h2 className="mb-3 text-lg font-semibold">模式洞察</h2><div className="space-y-3">{memoryInsights.map((insight) => { const Icon = insight.icon; return <GlassCard key={insight.title} className="flex items-start gap-3 p-4"><Icon className="mt-0.5 h-5 w-5 shrink-0 text-aurora" /><div><h3 className="font-semibold">{insight.title}</h3><p className="mt-1 text-sm leading-6 text-white/58">{insight.value}</p></div></GlassCard>; })}</div></section>
    <section className="mt-6"><h2 className="mb-3 text-lg font-semibold">记忆胶囊</h2><div className="space-y-3">{journal.map((entry) => <GlassCard key={entry.id} className="p-4"><div className="flex items-center gap-2 text-xs text-aurora"><Clock3 className="h-4 w-4" />{entry.date} · 情绪整理</div><p className="mt-2 font-medium">{entry.symbol}</p><p className="mt-1 text-sm text-white/55">{entry.change}</p><p className="mt-2 text-xs text-white/42">你做过的行动：{entry.action}</p></GlassCard>)}</div></section>
    {sessions[0] && <section className="mt-6"><h2 className="mb-3 text-lg font-semibold">待完成行动</h2>{sessions[0].healingPlan.actions.map((action) => <button key={action.id} onClick={() => toggleAction(sessions[0].id, action.id)} className="mb-3 w-full text-left"><GlassCard className="flex items-center gap-3 p-4"><div className={`flex h-9 w-9 items-center justify-center rounded-xl ${action.completed ? "bg-aurora text-cosmic" : "bg-white/10"}`}><Check className="h-5 w-5" /></div><div><p className="text-xs text-aurora">{action.period}</p><p className="mt-1 text-sm">{action.title}</p></div></GlassCard></button>)}</section>}
  </CosmicShell>;
}

function Change({ icon: Icon, label, value }: { icon: typeof DoorOpen; label: string; value: string }) { return <GlassCard className="p-4"><Icon className="h-5 w-5 text-aurora" /><p className="mt-3 text-xs text-white/42">{label}</p><p className="mt-1 text-sm font-medium">{value}</p></GlassCard>; }
