"use client";

import { Building2, Check, Crown, ShieldCheck } from "lucide-react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { PageHeader } from "@/components/page-header";
import { b2bTargets, premiumFeatures } from "@/lib/mock-data";

export default function BusinessPage() {
  return (
    <CosmicShell>
      <PageHeader title="Premium 与 B2B" subtitle="原型展示订阅价值和机构版隐私边界" />

      <GlassCard glow className="p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-roseglow to-aurora">
            <Crown className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">MindMirror Premium</h1>
            <p className="mt-1 text-sm text-white/52">为长期陪伴、音乐和深度洞察付费。</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {premiumFeatures.map((feature) => (
            <div key={feature} className="flex items-center gap-2 rounded-2xl bg-white/8 p-3">
              <Check className="h-4 w-4 shrink-0 text-aurora" />
              <span className="text-sm text-white/70">{feature}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-5 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-aurora">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">机构关怀版</h2>
            <p className="mt-1 text-sm text-white/52">适合组织了解群体状态趋势。</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {b2bTargets.map((target) => (
            <span key={target} className="rounded-full bg-white/10 px-3 py-2 text-sm text-white/70">{target}</span>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-5 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-aurora" />
          <div>
            <h2 className="text-lg font-semibold">隐私边界</h2>
            <p className="mt-2 text-sm leading-7 text-white/64">
              B2B 后台只提供匿名群体趋势，例如压力热区、睡眠影响、疗愈方式使用率和风险提示数量。不展示个人聊天、语音、姓名、具体记录或可识别身份信息。
            </p>
          </div>
        </div>
      </GlassCard>

      <section className="mt-5 grid grid-cols-2 gap-3">
        {[
          ["匿名趋势", "按部门或群组汇总"],
          ["风险雷达", "只显示数量和级别"],
          ["资源推荐", "连接 EAP、学校辅导或社群支持"],
          ["合规导出", "审批后导出聚合报表"]
        ].map(([title, note]) => (
          <GlassCard key={title} className="p-4">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-xs leading-5 text-white/50">{note}</p>
          </GlassCard>
        ))}
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-semibold">课程与成长计划</h2>
        <div className="space-y-3">
          {["7 天情绪整理计划", "21 天内在修复计划", "声音疗愈工作坊", "真人陪伴课程", "陪伴者认证"].map((course, index) => (
            <GlassCard key={course} className="flex items-center justify-between p-4">
              <div><p className="text-xs text-aurora">{index < 2 ? "自助计划" : "课程"}</p><h3 className="mt-1 font-semibold">{course}</h3></div>
              <button type="button" className="min-h-10 rounded-2xl bg-white/10 px-3 text-xs text-white/70">查看</button>
            </GlassCard>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-white/42">购买流程为 mock 展示。真人导师仅能读取用户逐项主动授权的内容。</p>
      </section>
    </CosmicShell>
  );
}
