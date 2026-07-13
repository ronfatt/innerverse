"use client";

import { useEffect, useState } from "react";
import { Mic2, TimerReset } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { NeonButton } from "@/components/neon-button";
import { PageHeader } from "@/components/page-header";
import { capsules } from "@/lib/mock-data";

export default function CapsulePage() {
  const [days, setDays] = useState(30);
  const [message, setMessage] = useState("亲爱的未来的我，请记得今天你已经尽力了。");
  const [saved, setSaved] = useState(false);
  const [concern, setConcern] = useState("");
  const [release, setRelease] = useState("");
  const [goal, setGoal] = useState("");
  const [savedCapsules, setSavedCapsules] = useState<{ id: string; message: string; concern: string; release: string; goal: string; days: number; openAt: string }[]>([]);

  useEffect(() => {
    const raw = window.localStorage.getItem("innerverse-time-capsules");
    if (raw) try { setSavedCapsules(JSON.parse(raw)); } catch { window.localStorage.removeItem("innerverse-time-capsules"); }
  }, []);

  const saveCapsule = () => {
    const openAt = new Date(Date.now() + days * 86400000).toISOString();
    const next = [{ id: `capsule-${Date.now()}`, message, concern, release, goal, days, openAt }, ...savedCapsules];
    setSavedCapsules(next);
    window.localStorage.setItem("innerverse-time-capsules", JSON.stringify(next));
    setSaved(true);
  };

  return (
    <CosmicShell>
      <PageHeader title="情绪时间胶囊" subtitle="写给未来，也让未来回头看见现在的你" />

      <GlassCard glow className="p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-roseglow to-aurora">
            <TimerReset className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">新建胶囊</h2>
            <p className="text-xs text-white/48">文字会保存在当前设备；语音功能在体验模式中关闭。</p>
          </div>
        </div>

        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          className="mt-5 w-full resize-none rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm leading-6 outline-none focus:border-aurora/60"
        />
        <div className="mt-3 grid gap-3"><input value={concern} onChange={(event) => setConcern(event.target.value)} placeholder="现在最担心的事" className="min-h-12 rounded-2xl border border-white/12 bg-white/8 px-4 text-sm" /><input value={release} onChange={(event) => setRelease(event.target.value)} placeholder="想放下的情绪" className="min-h-12 rounded-2xl border border-white/12 bg-white/8 px-4 text-sm" /><input value={goal} onChange={(event) => setGoal(event.target.value)} placeholder="想带向未来的目标" className="min-h-12 rounded-2xl border border-white/12 bg-white/8 px-4 text-sm" /></div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[7, 30, 90].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setDays(option)}
              className={`rounded-2xl py-3 text-sm ${days === option ? "bg-white text-cosmic" : "bg-white/8 text-white/68"}`}
            >
              {option} 天后
            </button>
          ))}
        </div>

        <button type="button" disabled className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/14 bg-white/8 px-4 text-sm text-white/40">
          <Mic2 className="h-4 w-4" />
          体验模式暂不保存语音
        </button>

        <div className="mt-4">
          <NeonButton onClick={saveCapsule}>保存到 {days} 天后开启</NeonButton>
        </div>
        {saved ? <p className="mt-3 text-center text-sm text-aurora">已保存。未来的你会在合适的时候收到这份温柔。</p> : null}
      </GlassCard>

      {savedCapsules.length ? <section className="mt-5"><h2 className="mb-3 text-lg font-semibold">此设备上的胶囊</h2>{savedCapsules.map((item) => <GlassCard key={item.id} className="mb-3 p-4"><p className="text-xs text-aurora">{item.days} 天后开启 · {new Date(item.openAt).toLocaleDateString("zh-CN")}</p><p className="mt-2 line-clamp-2 text-sm text-white/60">{item.message}</p></GlassCard>)}</section> : null}

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">过去的自己与现在</h2>
        <div className="space-y-3">
          {capsules.map((capsule) => (
            <GlassCard key={capsule.title} className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{capsule.title}</h3>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-aurora">{capsule.opensIn}</span>
              </div>
              <div className="mt-4 grid gap-3">
                <div className="rounded-2xl bg-white/8 p-3">
                  <p className="text-xs text-white/42">那时的我</p>
                  <p className="mt-1 text-sm leading-6 text-white/64">{capsule.then}</p>
                </div>
                <div className="rounded-2xl bg-white/8 p-3">
                  <p className="text-xs text-white/42">现在看见</p>
                  <p className="mt-1 text-sm leading-6 text-white/64">{capsule.now}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </CosmicShell>
  );
}
