"use client";

import { Heart, Mic2, Music2, ShieldCheck, Sparkles } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { NeonButton } from "@/components/neon-button";

export default function WelcomePage() {
  return <CosmicShell showNav={false} className="flex items-center justify-center pb-8"><div className="w-full text-center"><div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-aurora/35 bg-white/8 shadow-glow"><Heart className="h-11 w-11 text-aurora" /></div><p className="mt-6 text-sm text-aurora">心镜 MindMirror</p><h1 className="mt-2 text-4xl font-semibold">下一代 AI 情绪陪伴</h1><p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-white/62">说 30 秒，生成你的灵魂天气、疗愈音乐与每日修复体验。</p><div className="mt-8"><NeonButton href="/onboarding">开始认识此刻的自己</NeonButton></div><div className="mt-8 grid grid-cols-3 gap-3 text-xs text-white/55"><div><Mic2 className="mx-auto mb-2 h-5 w-5 text-roseglow" />语音倾诉</div><div><Music2 className="mx-auto mb-2 h-5 w-5 text-aurora" />疗愈音乐</div><div><ShieldCheck className="mx-auto mb-2 h-5 w-5 text-emerald-300" />隐私优先</div></div><div className="mt-8 flex items-start gap-2 rounded-2xl bg-white/6 p-3 text-left text-xs leading-5 text-white/42"><Sparkles className="mt-0.5 h-4 w-4 shrink-0" />体验版用于情绪整理与自我觉察，不提供医学诊断或紧急救援。</div></div></CosmicShell>;
}
