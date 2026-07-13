"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bell, CloudMoon, HeartPulse, Mic2, Music2, Play, ShieldCheck, Sparkles } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { useAppState } from "@/lib/app-state";

export default function DashboardPage() {
  const { userName, scanResult } = useAppState();
  return <CosmicShell>
    <header className="mb-5 flex items-center justify-between"><div><p className="text-sm text-white/55">Hi，{userName}</p><h1 className="mt-1 text-2xl font-semibold">今天想和心镜聊什么？</h1></div><button aria-label="通知" className="glass flex h-12 w-12 items-center justify-center rounded-2xl"><Bell className="h-5 w-5 text-aurora" /></button></header>
    <Link href="/ritual"><div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-roseglow/35 shadow-glow"><Image src="/images/mindmirror-evening-care.png" alt="夜空云朵上的温柔晚间修复插画" fill priority className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-cosmic/90 via-transparent to-transparent" /><div className="absolute inset-x-4 bottom-4"><p className="text-xs text-aurora">晚风正好</p><h2 className="mt-1 text-xl font-semibold">给自己一个温柔的夜晚</h2><div className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-white/16 backdrop-blur"><span className="text-sm font-semibold">开始今日修复</span><Play className="h-4 w-4" /></div></div></div></Link>
    <section className="mt-5"><div className="mb-3 flex items-center justify-between"><div><p className="text-xs text-white/45">今日情绪打卡</p><h2 className="mt-1 font-semibold">此刻的你，感觉如何？</h2></div><span className="rounded-full bg-white/8 px-3 py-1 text-xs text-aurora">{scanResult.mood}</span></div><div className="grid grid-cols-5 gap-2">{[["很好","😊"],["平静","😌"],["普通","🙂"],["低落","😔"],["焦虑","😣"]].map(([label,emoji])=><Link key={label} href="/scan" className="flex min-h-16 flex-col items-center justify-center rounded-2xl bg-white/7 text-center"><span className="text-xl">{emoji}</span><span className="mt-1 text-[11px] text-white/55">{label}</span></Link>)}</div></section>
    <section className="mt-6"><h2 className="mb-3 text-lg font-semibold">快捷入口</h2><div className="grid grid-cols-4 gap-2">{[[Mic2,"语音倾诉","/scan","text-roseglow"],[CloudMoon,"灵魂天气","/weather","text-aurora"],[Music2,"疗愈音乐","/music","text-pink-300"],[ShieldCheck,"每日修复","/ritual","text-amber-200"]].map(([Icon,label,href,color])=><Link key={label as string} href={href as string}><GlassCard className="flex min-h-24 flex-col items-center justify-center p-2 text-center"><Icon className={`h-6 w-6 ${color}`} /><span className="mt-2 text-xs font-medium">{label as string}</span></GlassCard></Link>)}</div></section>
    <section className="mt-6"><div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-semibold">最近变化</h2><Link href="/memory" className="flex items-center gap-1 text-xs text-aurora">更多 <ArrowRight className="h-3 w-3" /></Link></div><GlassCard className="p-4"><div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-roseglow/15"><HeartPulse className="h-5 w-5 text-roseglow" /></div><div><p className="text-sm font-medium">你的夜间恢复速度提高了 12%</p><p className="mt-1 text-xs text-white/45">低频音乐与短呼吸对你最有效</p></div></div></GlassCard></section>
    <Link href="/rescue" className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-roseglow/25 bg-roseglow/7 text-sm text-roseglow"><Sparkles className="h-4 w-4" />我现在很难受</Link>
  </CosmicShell>;
}
