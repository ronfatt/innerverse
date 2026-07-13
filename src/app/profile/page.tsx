"use client";

import Link from "next/link";
import { Download, LogOut, Palette, ShieldAlert, Trash2, UserRoundCog } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { PageHeader } from "@/components/page-header";
import { useAppState } from "@/lib/app-state";
import { crisisKeywords, privacyItems, themeModes } from "@/lib/mock-data";

export default function ProfilePage() {
  const router = useRouter();
  const { userName, theme, setTheme, privacy, setPrivacy, clearMemory, exportData } = useAppState();
  const [notice, setNotice] = useState("");

  const toggle = (key: keyof typeof privacy) => {
    setPrivacy({ ...privacy, [key]: !privacy[key] });
  };

  const downloadData = () => {
    const blob = new Blob([exportData()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `innerverse-data-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("数据副本已准备下载。");
  };

  return (
    <CosmicShell>
      <PageHeader title="个人中心" subtitle="主题、陪伴设置、隐私与安全" />
      <GlassCard glow className="p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-roseglow via-nebula to-aurora text-2xl font-semibold">
            心
          </div>
          <div>
            <p className="text-sm text-aurora">心镜 MindMirror</p>
            <h1 className="mt-1 text-2xl font-semibold">{userName}</h1>
            <p className="mt-1 text-xs text-white/45">AI Wellness Companion</p>
          </div>
        </div>
      </GlassCard>

      <Link href="/companion" className="mt-5 block">
        <GlassCard className="flex items-center gap-3 p-4">
          <UserRoundCog className="h-5 w-5 text-aurora" />
          <div>
            <h2 className="font-semibold">AI 陪伴人格设置</h2>
            <p className="mt-1 text-xs text-white/48">风格、称呼、回复长度和禁谈话题</p>
          </div>
        </GlassCard>
      </Link>

      <section className="mt-5">
        <div className="mb-3 flex items-center gap-2">
          <Palette className="h-5 w-5 text-roseglow" />
          <h2 className="text-lg font-semibold">主题模式</h2>
        </div>
        <div className="space-y-3">
          {themeModes.map((mode) => (
            <button key={mode.id} type="button" onClick={() => setTheme(mode.id)} className="w-full text-left">
              <GlassCard className={`p-4 ${theme === mode.id ? "ring-1 ring-aurora/70" : ""}`}>
                <h3 className="font-semibold">{mode.title}</h3>
                <p className="mt-1 text-xs text-white/50">{mode.note}</p>
              </GlassCard>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">隐私与安全</h2>
        <div className="space-y-3">
          {[
            ["localStorage", "本地存储偏好", "保存主题、原型设置和 mock 状态"],
            ["anonymous", "匿名模式", "社区和 B2B 数据默认不展示个人身份"],
            ["memory", "长期记忆", "允许保存情绪摘要和洞察"],
            ["voice", "语音样本", "真实接入前保持关闭"]
            ,["mentorSharing", "真人导师授权", "只有主动开启后，导师才能读取指定内容"]
          ].map(([key, title, subtitle]) => (
            <GlassCard key={key} className="flex items-center justify-between p-4">
              <div>
                <h3 className="font-medium">{title}</h3>
                <p className="mt-1 text-xs text-white/48">{subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => toggle(key as keyof typeof privacy)}
                className={`h-12 w-14 rounded-full p-1 transition ${privacy[key as keyof typeof privacy] ? "bg-aurora" : "bg-white/16"}`}
                aria-label={title}
              >
                <span className={`block h-6 w-6 rounded-full bg-white transition ${privacy[key as keyof typeof privacy] ? "translate-x-6" : ""}`} />
              </button>
            </GlassCard>
          ))}
        </div>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => { clearMemory(); setNotice("探索记录、扫描摘要和歌单已清除。"); }} className="text-left">
          <GlassCard className="flex min-h-24 flex-col justify-between p-4">
            <Trash2 className="h-5 w-5 text-roseglow" />
            <span className="text-sm font-medium">一键清除记忆</span>
          </GlassCard>
        </button>
        <button type="button" onClick={downloadData} className="text-left">
          <GlassCard className="flex min-h-24 flex-col justify-between p-4">
            <Download className="h-5 w-5 text-aurora" />
            <span className="text-sm font-medium">导出我的数据</span>
          </GlassCard>
        </button>
      </div>
      {notice ? <p className="mt-3 text-center text-sm text-aurora" role="status">{notice}</p> : null}

      <section className="mt-5 space-y-3">
        {privacyItems.map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.title} className="flex items-center gap-3 p-4">
              <Icon className="h-5 w-5 text-aurora" />
              <span className="text-sm text-white/68">{item.title}</span>
            </GlassCard>
          );
        })}
      </section>

      <GlassCard className="mt-5 p-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-roseglow" />
          <div>
            <h2 className="font-semibold">危机关键词提示组件</h2>
            <p className="mt-1 text-xs leading-5 text-white/52">检测到以下词汇时会停止普通探索，并显示热线和可信联系人入口。</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {crisisKeywords.map((keyword) => (
                <span key={keyword} className="rounded-full bg-roseglow/12 px-3 py-1 text-xs text-roseglow">{keyword}</span>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      <button
        type="button"
        onClick={() => router.push("/login")}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/14 bg-white/8 px-4 py-3 text-sm text-white/76"
      >
        <LogOut className="h-4 w-4" />
        返回登录
      </button>
    </CosmicShell>
  );
}
