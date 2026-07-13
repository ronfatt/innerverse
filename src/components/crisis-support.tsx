"use client";

import { AlertTriangle, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { malaysiaCrisisResources } from "@/lib/safety";

export function CrisisSupport({ compact = false }: { compact?: boolean }) {
  return (
    <section data-testid="crisis-support" className="rounded-2xl border border-roseglow/55 bg-[#2b1029]/95 p-4 shadow-glow" role="alert" aria-live="assertive">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-roseglow" />
        <div>
          <h2 className="text-lg font-semibold">先确保你此刻的安全</h2>
          <p className="mt-2 text-sm leading-6 text-white/75">如果你可能马上伤害自己或他人，请离开危险物品，走到有人在的地方，并立即联系紧急服务或可信任的人。</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        {malaysiaCrisisResources.map((resource) => (
          <a key={resource.phone} href={`tel:${resource.phone}`} className="flex min-h-12 items-center gap-3 rounded-2xl bg-white px-4 text-cosmic">
            <Phone className="h-5 w-5" /><span className="flex-1 text-sm font-semibold">致电 {resource.name}</span><span className="text-xs">{resource.phone}</span>
          </a>
        ))}
        <a href="sms:?&body=我现在不太安全，需要你马上联系我或来陪我。" className="flex min-h-12 items-center gap-3 rounded-2xl border border-white/20 bg-white/8 px-4 text-white">
          <MessageCircle className="h-5 w-5" /><span className="text-sm font-semibold">发消息给可信任的人</span>
        </a>
      </div>
      {!compact && <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-white/55"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />心镜无法提供紧急救援。热线资料目前按马来西亚配置，其他地区请联系当地紧急服务。</div>}
    </section>
  );
}
