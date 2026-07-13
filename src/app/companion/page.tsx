"use client";

import { Bell, Brain, MoonStar, Sparkles } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { PageHeader } from "@/components/page-header";
import { useAppState } from "@/lib/app-state";
import { companionStyles } from "@/lib/mock-data";

export default function CompanionPage() {
  const { companion, setCompanion } = useAppState();

  const toggle = (key: "proactiveReminders" | "allowSpiritual" | "allowMeditation" | "allowPsychology") => {
    setCompanion({ ...companion, [key]: !companion[key] });
  };

  return (
    <CosmicShell>
      <PageHeader title="AI 陪伴人格" subtitle="让心镜的回应更像属于你的陪伴者" />

      <section>
        <h2 className="mb-3 text-lg font-semibold">陪伴风格</h2>
        <div className="grid grid-cols-2 gap-3">
          {companionStyles.map((style) => (
            <button key={style} type="button" onClick={() => setCompanion({ ...companion, style })} className="text-left">
              <GlassCard className={`min-h-20 p-4 ${companion.style === style ? "ring-1 ring-aurora/70" : ""}`}>
                <Sparkles className="h-5 w-5 text-aurora" />
                <h3 className="mt-3 text-sm font-semibold">{style}</h3>
              </GlassCard>
            </button>
          ))}
        </div>
      </section>

      <GlassCard className="mt-5 p-5">
        <label className="text-sm font-medium">怎么称呼我</label>
        <input
          value={companion.nickname}
          onChange={(event) => setCompanion({ ...companion, nickname: event.target.value })}
          className="mt-2 w-full rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm outline-none focus:border-aurora/60"
        />

        <label className="mt-5 block text-sm font-medium">回复长度</label>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {(["简短", "适中", "深入"] as const).map((length) => (
            <button
              key={length}
              type="button"
              onClick={() => setCompanion({ ...companion, responseLength: length })}
              className={`rounded-2xl px-3 py-3 text-sm ${companion.responseLength === length ? "bg-white text-cosmic" : "bg-white/8 text-white/68"}`}
            >
              {length}
            </button>
          ))}
        </div>
      </GlassCard>

      <section className="mt-5 space-y-3">
        {[
          ["proactiveReminders", "主动提醒", "在低能量时给轻量提示", Bell],
          ["allowSpiritual", "允许灵性表达", "可使用祷告、祝福、灵性隐喻", MoonStar],
          ["allowMeditation", "允许冥想表达", "可加入呼吸、正念、观想", Sparkles],
          ["allowPsychology", "允许心理学表达", "可使用心理教育和行为建议", Brain]
        ].map(([key, title, subtitle, Icon]) => (
          <GlassCard key={key as string} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 text-aurora" />
              <div>
                <h3 className="font-medium">{title as string}</h3>
                <p className="mt-1 text-xs text-white/48">{subtitle as string}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggle(key as "proactiveReminders" | "allowSpiritual" | "allowMeditation" | "allowPsychology")}
              className={`h-8 w-14 rounded-full p-1 transition ${companion[key as keyof typeof companion] ? "bg-aurora" : "bg-white/16"}`}
              aria-label={title as string}
            >
              <span className={`block h-6 w-6 rounded-full bg-white transition ${companion[key as keyof typeof companion] ? "translate-x-6" : ""}`} />
            </button>
          </GlassCard>
        ))}
      </section>

      <GlassCard className="mt-5 p-5">
        <label className="text-sm font-medium">禁谈话题</label>
        <textarea
          value={companion.bannedTopics}
          onChange={(event) => setCompanion({ ...companion, bannedTopics: event.target.value })}
          rows={4}
          className="mt-2 w-full resize-none rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm leading-6 outline-none focus:border-aurora/60"
          placeholder="例如：不要用命令式口吻，不谈某段关系..."
        />
      </GlassCard>
    </CosmicShell>
  );
}
