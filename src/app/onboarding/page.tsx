"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronRight, ShieldCheck, Sparkles } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { NeonButton } from "@/components/neon-button";
import { useAppState } from "@/lib/app-state";
import { explorationThemes, guidePersonas } from "@/lib/mock-data";

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, setProfile, privacy, setPrivacy } = useAppState();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(profile);
  const steps = ["陪伴风格", "关注主题", "隐私"];
  const finish = () => { setProfile({ ...draft, onboarded: true }); router.push("/dashboard"); };
  return <CosmicShell showNav={false}><header className="mb-6"><p className="text-sm text-aurora">欢迎来到心镜</p><h1 className="mt-1 text-3xl font-semibold">让陪伴更适合你</h1></header><div className="mb-6 grid grid-cols-3 gap-2">{steps.map((label,index)=><div key={label}><div className={`h-1.5 rounded-full ${index<=step?"bg-aurora":"bg-white/10"}`} /><p className="mt-2 text-center text-xs text-white/50">{label}</p></div>)}</div>
    {step===0&&<div className="space-y-3">{guidePersonas.map((guide)=><button key={guide.id} onClick={()=>setDraft({...draft,guideId:guide.id})} className="w-full text-left"><GlassCard className={`flex items-start gap-3 p-4 ${draft.guideId===guide.id?"ring-1 ring-aurora":""}`}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-aurora">{draft.guideId===guide.id?<Check className="h-5 w-5"/>:<Sparkles className="h-5 w-5"/>}</div><div><h2 className="font-semibold">{guide.name}</h2><p className="mt-1 text-xs text-aurora">{guide.role}</p><p className="mt-1 text-sm text-white/55">{guide.description}</p></div></GlassCard></button>)}</div>}
    {step===1&&<div className="grid grid-cols-2 gap-3">{explorationThemes.map((theme)=><button key={theme} onClick={()=>setDraft({...draft,explorationTheme:theme})} className={`min-h-20 rounded-2xl border p-3 text-sm ${draft.explorationTheme===theme?"border-aurora bg-aurora/15":"border-white/12 bg-white/7"}`}>{theme}</button>)}</div>}
    {step===2&&<div className="space-y-3"><GlassCard className="p-5"><div className="flex items-start gap-3"><ShieldCheck className="h-5 w-5 text-aurora"/><div><h2 className="font-semibold">服务边界与隐私</h2><p className="mt-2 text-sm leading-6 text-white/55">这是情绪整理与自我觉察体验，不是治疗、诊断或紧急服务。内容默认仅保存在此设备。</p></div></div><label className="mt-4 flex min-h-12 items-center gap-3 text-sm"><input type="checkbox" checked={draft.ageConfirmed} onChange={(e)=>setDraft({...draft,ageConfirmed:e.target.checked})} className="h-5 w-5 accent-cyan-300"/>我已满 18 岁</label><label className="flex min-h-12 items-center gap-3 text-sm"><input type="checkbox" checked={draft.safetyConsent} onChange={(e)=>setDraft({...draft,safetyConsent:e.target.checked})} className="h-5 w-5 accent-cyan-300"/>我理解服务边界与危机求助方式</label><label className="flex min-h-12 items-center justify-between text-sm"><span>允许真人导师读取</span><input type="checkbox" checked={privacy.mentorSharing} onChange={(e)=>setPrivacy({...privacy,mentorSharing:e.target.checked})} className="h-5 w-5 accent-cyan-300"/></label></GlassCard></div>}
    <div className="mt-6 flex gap-3">{step>0&&<button onClick={()=>setStep(step-1)} className="min-h-12 flex-1 rounded-2xl border border-white/15 bg-white/5">上一步</button>}<div className="flex-1"><NeonButton onClick={step===2&&(!draft.ageConfirmed||!draft.safetyConsent)?undefined:()=>step===2?finish():setStep(step+1)} className={step===2&&(!draft.ageConfirmed||!draft.safetyConsent)?"pointer-events-none opacity-40":""}>{step===2?"完成设定":<span className="flex items-center justify-center gap-2">继续 <ChevronRight className="h-4 w-4"/></span>}</NeonButton></div></div>
  </CosmicShell>;
}
