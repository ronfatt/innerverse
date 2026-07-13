"use client";

import { Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { PageHeader } from "@/components/page-header";
import { microHealings, rituals } from "@/lib/mock-data";

export default function RitualPage() {
  const [done, setDone] = useState<number[]>([]);

  return (
    <CosmicShell>
      <PageHeader title="每日修复仪式" subtitle="轻一点也算数，没有失败或断签惩罚" />
      <GlassCard glow className="p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-roseglow to-aurora">
            <Sparkles className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm text-white/54">今日照顾</p>
            <h1 className="text-2xl font-semibold">{done.length} 个温柔动作</h1>
          </div>
        </div>
        <div className="mt-5 h-2 rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-roseglow to-aurora transition-all"
            style={{ width: `${Math.min(100, (done.length / microHealings.length) * 100)}%` }}
          />
        </div>
      </GlassCard>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">微疗愈卡</h2>
        <div className="grid grid-cols-2 gap-3">
          {microHealings.map((card, index) => {
            const completed = done.includes(index);
            const Icon = card.icon;
            return (
              <button
                type="button"
                key={card.title}
                onClick={() => setDone((value) => completed ? value.filter((item) => item !== index) : [...value, index])}
                className="text-left"
              >
                <GlassCard className={`min-h-36 p-4 ${completed ? "ring-1 ring-aurora/60" : ""}`}>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${completed ? "bg-aurora text-cosmic" : "bg-white/10 text-white/50"}`}>
                    {completed ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                  </div>
                  <h3 className="mt-4 font-semibold">{card.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/48">{card.note}</p>
                </GlassCard>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">轻量仪式</h2>
        <div className="space-y-3">
        {rituals.map((ritual, index) => {
          const offsetIndex = index + microHealings.length;
          return (
            <button
              type="button"
              key={ritual}
              onClick={() => setDone((value) => value.includes(offsetIndex) ? value.filter((item) => item !== offsetIndex) : [...value, offsetIndex])}
              className="w-full text-left"
            >
              <GlassCard className="flex items-center gap-3 p-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${done.includes(offsetIndex) ? "bg-aurora text-cosmic" : "bg-white/10 text-white/48"}`}>
                  <Check className="h-5 w-5" />
                </div>
                <span className={`text-sm ${done.includes(offsetIndex) ? "text-white" : "text-white/66"}`}>{ritual}</span>
              </GlassCard>
            </button>
          );
        })}
        </div>
      </section>

      {done.length > 0 ? (
        <GlassCard className="mt-5 p-5 text-center">
          <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-gradient-to-br from-roseglow to-aurora shadow-glow" />
          <h2 className="text-xl font-semibold text-aurora">已经很好了</h2>
          <p className="mt-2 text-sm leading-6 text-white/62">今天完成多少都可以算作照顾自己。成长轨迹会记录温柔的回来，不记录失败。</p>
        </GlassCard>
      ) : null}
    </CosmicShell>
  );
}
