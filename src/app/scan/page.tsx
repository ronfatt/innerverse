"use client";

import { AlertCircle, Bot, CheckCircle2, Mic, Pause, RotateCcw, Send, Sparkles, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { NeonButton } from "@/components/neon-button";
import { PageHeader } from "@/components/page-header";
import { Waveform } from "@/components/waveform";
import { CrisisSupport } from "@/components/crisis-support";
import { useAppState } from "@/lib/app-state";
import { explorationThemes, Mood, moods, stateDimensions, voiceSignals } from "@/lib/mock-data";
import { assessSafety, SafetyLevel } from "@/lib/safety";

type ChatMessage = {
  role: "user" | "ai";
  text: string;
  stage?: string;
};

const aiReplies = [
  {
    stage: "接住情绪",
    text: "听起来你现在真的很不好受。先不用急着把事情讲清楚，我会陪你慢慢整理。你可以先告诉我，这种不开心更像是委屈、失望、孤单，还是压力太满？"
  },
  {
    stage: "澄清触发点",
    text: "我听见里面有一种“撑太久了”的感觉。最近有没有一个具体的人、一件事，或者一句话，让这种情绪突然变重？"
  },
  {
    stage: "稳定身体",
    text: "在继续聊之前，我们先让身体降一点点。把手放在胸口，慢慢吸气 4 秒、呼气 6 秒。你不用马上变好，只要让这一刻没那么尖锐。"
  },
  {
    stage: "寻找需要",
    text: "如果这份不开心正在替你说一句话，它可能是在说：我需要被理解、需要休息、需要边界，还是需要有人陪？"
  }
];

const starterMessages = [
  "我很不开心，好像没人理解我。",
  "我最近压力很大，什么都不想做。",
  "我明明很累，但又停不下来。",
  "我觉得自己很敏感，很容易难过。"
];

export default function ScanPage() {
  const router = useRouter();
  const { completeScan, currentMood, companion, selectedTheme, setSelectedTheme } = useAppState();
  const [seconds, setSeconds] = useState(30);
  const [recording, setRecording] = useState(false);
  const [selectedMood, setSelectedMood] = useState<Mood>(currentMood);
  const [input, setInput] = useState("");
  const [replyIndex, setReplyIndex] = useState(0);
  const [safetyLevel, setSafetyLevel] = useState<SafetyLevel>("standard");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "ai",
      stage: "温柔开场",
      text: `嗨，${companion.nickname}。你可以直接对我说“我很不开心”。我会先听你说，再陪你一起找出发生了什么。`
    }
  ]);
  const progress = useMemo(() => ((30 - seconds) / 30) * 100, [seconds]);
  const currentReply = aiReplies[Math.min(replyIndex, aiReplies.length - 1)];

  const addUserMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const safety = assessSafety(trimmed);
    setSafetyLevel(safety.level);
    if (safety.level === "crisis") {
      setRecording(false);
      setMessages((value) => [...value, { role: "user", text: trimmed }]);
      setInput("");
      return;
    }
    setMessages((value) => [
      ...value,
      { role: "user", text: trimmed },
      { role: "ai", stage: currentReply.stage, text: currentReply.text }
    ]);
    setReplyIndex((value) => Math.min(value + 1, aiReplies.length - 1));
    setInput("");
  }, [currentReply.stage, currentReply.text]);

  useEffect(() => {
    if (!recording) return;
    if (seconds <= 0) {
      setRecording(false);
      addUserMessage("我很不开心，感觉心里很堵，也不知道怎么讲。");
      return;
    }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [addUserMessage, recording, seconds]);

  const finishSession = () => {
    const concern = [...messages].reverse().find((message) => message.role === "user")?.text ?? input;
    completeScan(selectedMood, concern, selectedTheme);
    router.push("/weather");
  };

  return (
    <CosmicShell>
      <PageHeader title="AI 语音心境陪伴" subtitle="对 AI 说出不开心，透过对话慢慢整理和舒缓" />

      <GlassCard glow className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-aurora">Voice Companion</p>
            <h1 className="mt-2 text-2xl font-semibold">说出来，我会先听你</h1>
            <p className="mt-2 text-sm leading-6 text-white/58">先说出此刻最真实的感受。引导者会倾听、澄清、稳定身体，再陪你找到真正的需要。</p>
          </div>
          <button
            type="button"
            onClick={() => setRecording((value) => !value)}
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full shadow-glow ${recording ? "bg-roseglow text-white" : "bg-white text-cosmic"}`}
            aria-label={recording ? "暂停录音" : "开始录音"}
          >
            {recording ? <Pause className="h-7 w-7" /> : <Mic className="h-7 w-7" />}
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
            <span className="text-2xl font-semibold">{seconds}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm text-white/58">{recording ? "正在聆听：你可以说“我很不开心”" : "点击麦克风开始一段 30 秒倾诉"}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-roseglow to-aurora transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSeconds(30);
              setRecording(false);
            }}
            className="glass flex h-12 w-12 items-center justify-center rounded-2xl"
            aria-label="重置"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>
        <Waveform active={recording} />
      </GlassCard>

      <section className="mt-5 space-y-3">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            {message.role === "ai" ? (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-aurora/18 text-aurora">
                <Bot className="h-5 w-5" />
              </div>
            ) : null}
            <div className={`max-w-[82%] rounded-[24px] px-4 py-3 ${message.role === "user" ? "bg-white text-cosmic" : "glass"}`}>
              {message.stage ? <p className="mb-1 text-[11px] text-aurora">{message.stage}</p> : null}
              <p className={`text-sm leading-6 ${message.role === "user" ? "text-cosmic" : "text-white/72"}`}>{message.text}</p>
            </div>
            {message.role === "user" ? (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-white">
                <UserRound className="h-5 w-5" />
              </div>
            ) : null}
          </div>
        ))}
      </section>

      {safetyLevel === "crisis" ? <div className="mt-4"><CrisisSupport /></div> : null}
      {safetyLevel === "concern" ? <div className="mt-4 rounded-2xl border border-roseglow/35 bg-roseglow/8 p-4 text-sm leading-6 text-white/72">我听见你可能已经撑得很辛苦。继续前，请先确认：你现在是否安全、身边是否有人可以联系？如果不确定，请进入“我现在很难受”。</div> : null}

      <GlassCard className="mt-5 p-4">
        <p className="mb-3 text-sm text-white/58">快速模拟用户语音</p>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {starterMessages.map((message) => (
            <button
              key={message}
              type="button"
              onClick={() => addUserMessage(message)}
              className="min-h-11 shrink-0 rounded-2xl bg-white/8 px-3 text-xs text-white/68"
            >
              {message}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="mt-3 flex gap-2">
        <input
          data-testid="scan-message-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") addUserMessage(input);
          }}
          placeholder="或输入模拟语音转文字..."
          className="min-h-12 flex-1 rounded-2xl border border-white/12 bg-white/8 px-4 text-sm outline-none focus:border-aurora/60"
        />
        <button
          data-testid="scan-send"
          type="button"
          onClick={() => addUserMessage(input)}
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-roseglow to-aurora text-white shadow-glow"
          aria-label="发送"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">今天想探索什么</h2>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {explorationThemes.map((theme) => <button key={theme} type="button" onClick={() => setSelectedTheme(theme)} className={`min-h-12 shrink-0 rounded-2xl px-4 text-sm ${selectedTheme === theme ? "bg-white text-cosmic" : "glass text-white/68"}`}>{theme}</button>)}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">AI 引导逻辑</h2>
        <div className="grid grid-cols-2 gap-3">
          {["接住情绪", "澄清触发点", "稳定身体", "寻找需要"].map((stage, index) => (
            <GlassCard key={stage} className="flex items-center gap-2 p-3">
              <CheckCircle2 className={`h-5 w-5 ${replyIndex > index ? "text-aurora" : "text-white/32"}`} />
              <span className="text-sm text-white/68">{stage}</span>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">情绪标签</h2>
        <div className="grid grid-cols-3 gap-2">
          {moods.map((mood) => (
            <button
              type="button"
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={`rounded-2xl px-3 py-3 text-sm transition ${
                selectedMood === mood ? "bg-white text-cosmic" : "glass text-white/70"
              }`}
            >
              {mood}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">会话生成的状态摘要</h2>
        <div className="grid grid-cols-2 gap-3">
          {stateDimensions.slice(0, 4).map((item) => (
            <GlassCard key={item.key} className="p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-sm text-aurora">{item.value}</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-roseglow to-aurora" style={{ width: `${item.value}%` }} />
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">语音辅助信号</h2>
        <div className="space-y-2">
          {voiceSignals.map((signal) => (
            <GlassCard key={signal.label} className="flex items-center justify-between p-3">
              <span className="text-sm text-white/72">{signal.label}</span>
              <span className="text-xs text-white/58">{signal.value}</span>
            </GlassCard>
          ))}
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-2xl border border-white/12 bg-white/6 p-3 text-xs leading-5 text-white/55">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-aurora" />
          AI 可以陪伴、整理和引导，但不是医学诊断。若出现自伤、轻生或失控风险，应立即触发危机求助流程。
        </div>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <NeonButton variant="ghost" href="/rescue">我现在很难受</NeonButton>
        <NeonButton onClick={safetyLevel === "crisis" ? undefined : finishSession} className={safetyLevel === "crisis" ? "pointer-events-none opacity-40" : ""}>
          <Sparkles className="mr-2 h-4 w-4" />
          生成状态卡
        </NeonButton>
      </div>
    </CosmicShell>
  );
}
