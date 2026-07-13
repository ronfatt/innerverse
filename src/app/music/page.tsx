"use client";

import { Pause, Play, SkipForward, Sparkles, Volume2 } from "lucide-react";
import { useState } from "react";
import { CosmicShell } from "@/components/cosmic-shell";
import { GlassCard } from "@/components/glass-card";
import { NeonButton } from "@/components/neon-button";
import { PageHeader } from "@/components/page-header";
import { useAppState } from "@/lib/app-state";
import { moods } from "@/lib/mock-data";

const tempos = ["慢速呼吸", "稳定低频", "轻盈流动"];
const lengths = ["3 分钟", "7 分钟", "12 分钟"];
const textures = ["人声", "纯音乐", "自然音", "祷告式", "冥想式"];
const elements = ["水", "木", "火", "土", "金"];
const styles = ["环境声", "呼吸节奏", "钵音", "古琴", "笛子", "氛围", "Lo-fi", "祷告式", "冥想式"];

export default function MusicPage() {
  const { playlist, addGeneratedTrack, currentMood } = useAppState();
  const [activeTrack, setActiveTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [mood, setMood] = useState(currentMood);
  const [tempo, setTempo] = useState(tempos[1]);
  const [length, setLength] = useState(lengths[1]);
  const [texture, setTexture] = useState(textures[2]);
  const [element, setElement] = useState(elements[0]);
  const [style, setStyle] = useState(styles[3]);
  const [generating, setGenerating] = useState(false);

  const active = playlist[activeTrack] ?? playlist[0];

  const generateTrack = () => {
    setGenerating(true);
    window.setTimeout(() => {
      addGeneratedTrack({
        title: `今日疗愈之音 · ${element}`,
        mood,
        element,
        style: `${style} · ${texture}`,
        duration: length.replace(" 分钟", ":00"),
        gradient: tempo === "慢速呼吸" ? "from-cyan-300 to-violet-500" : "from-roseglow to-aurora"
      });
      setActiveTrack(0);
      setGenerating(false);
    }, 900);
  };

  return (
    <CosmicShell>
      <PageHeader title="疗愈音乐" subtitle="把今天的情绪与呼吸节奏变成一段声音" />
      <GlassCard glow className="p-6 text-center">
        <div className={`mx-auto h-52 w-52 rounded-full bg-gradient-to-br ${active.gradient} p-1 shadow-glow`}>
          <div className="flex h-full w-full items-center justify-center rounded-full bg-cosmic/80">
            <Volume2 className="h-20 w-20 text-white" />
          </div>
        </div>
        <h1 className="mt-6 text-3xl font-semibold">{active.title}</h1>
        <p className="mt-2 text-sm text-white/52">{active.mood} · {active.style} · {active.duration}</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-cosmic"
            aria-label={playing ? "暂停试听" : "播放试听"}
          >
            {playing ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7" />}
          </button>
          <button
            type="button"
            onClick={() => setActiveTrack((value) => (value + 1) % playlist.length)}
            className="glass flex h-14 w-14 items-center justify-center rounded-full"
            aria-label="下一首"
          >
            <SkipForward className="h-6 w-6" />
          </button>
        </div>
      </GlassCard>

      <GlassCard className="mt-5 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-aurora" />
          <h2 className="text-lg font-semibold">情绪音乐生成器</h2>
        </div>
        <Control label="情绪" options={moods} value={mood} onChange={setMood} />
        <Control label="节奏" options={tempos} value={tempo} onChange={setTempo} />
        <Control label="时长" options={lengths} value={length} onChange={setLength} />
        <Control label="五行元素" options={elements} value={element} onChange={setElement} />
        <Control label="声音风格" options={styles} value={style} onChange={setStyle} />
        <Control label="声音形式" options={textures} value={texture} onChange={setTexture} />
        <div className="mt-4">
          <NeonButton onClick={generateTrack}>{generating ? "正在生成疗愈声景..." : "生成今日疗愈音乐"}</NeonButton>
        </div>
      </GlassCard>

      <section className="mt-5">
        <h2 className="mb-3 text-lg font-semibold">我的心灵歌单</h2>
        <div className="space-y-3">
          {playlist.map((track, index) => (
            <button key={`${track.title}-${index}`} type="button" onClick={() => setActiveTrack(index)} className="w-full text-left">
              <GlassCard className={`flex items-center justify-between p-4 ${activeTrack === index ? "ring-1 ring-aurora/60" : ""}`}>
                <div className="flex items-center gap-3">
                  <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${track.gradient}`} />
                  <div>
                    <h3 className="font-medium">{track.title}</h3>
                    <p className="text-xs text-white/48">{track.mood} · {track.style}</p>
                  </div>
                </div>
                <span className="text-sm text-white/52">{track.duration}</span>
              </GlassCard>
            </button>
          ))}
        </div>
      </section>
    </CosmicShell>
  );
}

function Control<T extends string>({
  label,
  options,
  value,
  onChange
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="mt-4">
      <p className="mb-2 text-sm text-white/58">{label}</p>
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`min-h-11 shrink-0 rounded-2xl px-3 text-xs ${value === option ? "bg-white text-cosmic" : "bg-white/8 text-white/68"}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
