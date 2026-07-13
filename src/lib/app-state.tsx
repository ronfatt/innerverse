"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { generatedTracks, healingPlan, soulWeatherMock, stateDimensions, voiceSignals } from "./mock-data";
import type {
  ExplorationSession, ExplorationTheme, InnerState, Mood, MusicSession,
  PalaceJournalEntry, SafetyPreference, SoulWeather, ThemeMode, UserProfile
} from "./palace-types";

type ScanResult = InnerState & {
  weather: string;
  insight: string;
  voiceSignals: typeof voiceSignals;
  plan: typeof healingPlan;
};

type AppState = {
  userName: string;
  currentMood: Mood;
  scanResult: ScanResult;
  soulWeather: SoulWeather;
  theme: ThemeMode;
  profile: UserProfile;
  companion: { style: string; nickname: string; responseLength: UserProfile["replyLength"]; proactiveReminders: boolean; allowSpiritual: boolean; allowMeditation: boolean; allowPsychology: boolean; bannedTopics: string };
  privacy: SafetyPreference;
  playlist: MusicSession[];
  sessions: ExplorationSession[];
  journal: PalaceJournalEntry[];
  selectedTheme: ExplorationTheme;
  setUserName: (value: string) => void;
  setCurrentMood: (value: Mood) => void;
  completeScan: (mood: Mood, concern?: string, theme?: ExplorationTheme) => void;
  setTheme: (value: ThemeMode) => void;
  setProfile: (value: UserProfile) => void;
  setCompanion: (value: AppState["companion"]) => void;
  setPrivacy: (value: SafetyPreference) => void;
  setSelectedTheme: (value: ExplorationTheme) => void;
  saveSession: (session: ExplorationSession) => void;
  toggleAction: (sessionId: string, actionId: string) => void;
  clearMemory: () => void;
  exportData: () => string;
  addGeneratedTrack: (track: MusicSession) => void;
};

const AppStateContext = createContext<AppState | null>(null);
const STORAGE_KEY = "innerverse-palace-state-v2";

const insights: Record<Mood, string> = {
  平静: "此刻的内在空间相对安静。你可以先观察，不必急着改变任何画面。",
  疲惫: "你可能正需要更多休息与滋养。哪些感受让你联想到最近的消耗？",
  焦虑: "思绪似乎正在快速扫描未来。我们会先稳定身体，再探索最需要被看见的空间。",
  松弛: "你的内在有一些柔软的余地，适合慢慢靠近今天真正重要的问题。",
  闪光: "创造力与行动感正在浮现。我们也会留意如何保护这束光不过度燃烧。",
  敏感: "你的感知此刻较开放。温柔的边界可能比立即找到答案更重要。"
};

const weatherByMood: Record<Mood, string> = {
  平静: "月雾微光", 疲惫: "低云休眠", 焦虑: "星尘急流", 松弛: "晚风晴朗", 闪光: "极光上升", 敏感: "薄雾潮汐"
};

const defaultProfile: UserProfile = {
  name: "小宇宙旅人", onboarded: false, palaceStyle: "星空庭院", guideId: "guardian", explorationTheme: "整体状态",
  replyLength: "适中", proactiveReminders: true, allowSpiritual: true, allowMeditation: true, allowPsychology: true,
  bannedTopics: "羞辱式激励、命运断言、疾病诊断、恐吓付费"
  ,ageConfirmed: false, safetyConsent: false
};

const defaultPrivacy: SafetyPreference = { localStorage: true, anonymous: true, memory: true, voice: false, mentorSharing: false };

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("night");
  const [profile, setProfileState] = useState<UserProfile>(defaultProfile);
  const [privacy, setPrivacy] = useState<SafetyPreference>(defaultPrivacy);
  const [playlist, setPlaylist] = useState<MusicSession[]>(generatedTracks.map((track) => ({ ...track, element: "水" })));
  const [sessions, setSessions] = useState<ExplorationSession[]>([]);
  const [journal, setJournal] = useState<PalaceJournalEntry[]>([
    { id: "j-1", date: "今天", room: "边界练习", symbol: "开始为自己留出空间", change: "边界感正在变清晰", action: "拒绝一个过度消耗的请求" },
    { id: "j-2", date: "3 天前", room: "情绪流动", symbol: "情绪有了轻微松动", change: "情绪恢复速度缩短", action: "暂停冲动回复" }
  ]);
  const [selectedTheme, setSelectedTheme] = useState<ExplorationTheme>("整体状态");
  const [scanResult, setScanResult] = useState<ScanResult>({
    mood: "松弛", score: 82, weather: weatherByMood.松弛, insight: insights.松弛, concern: "想看看最近的整体状态",
    dimensions: stateDimensions, voiceSignals, plan: healingPlan
  });
  const [soulWeather, setSoulWeather] = useState<SoulWeather>(soulWeatherMock);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const saved = JSON.parse(raw);
        if (saved.theme) setTheme(saved.theme);
        if (saved.profile) setProfileState(saved.profile);
        if (saved.privacy) setPrivacy(saved.privacy);
        if (saved.playlist) setPlaylist(saved.playlist);
        if (saved.sessions) setSessions(saved.sessions);
        if (saved.journal) setJournal(saved.journal);
        if (saved.scanResult) setScanResult(saved.scanResult);
        if (saved.soulWeather) setSoulWeather(saved.soulWeather);
        if (saved.selectedTheme) setSelectedTheme(saved.selectedTheme);
      } catch { window.localStorage.removeItem(STORAGE_KEY); }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (hydrated && privacy.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, profile, privacy, playlist, sessions, journal, scanResult, soulWeather, selectedTheme }));
    } else if (hydrated && !privacy.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [hydrated, journal, playlist, privacy, profile, scanResult, selectedTheme, sessions, soulWeather, theme]);

  const value = useMemo<AppState>(() => ({
    userName: profile.name,
    currentMood: scanResult.mood,
    scanResult,
    soulWeather,
    theme,
    profile,
    companion: { style: profile.guideId, nickname: profile.name, responseLength: profile.replyLength, proactiveReminders: profile.proactiveReminders, allowSpiritual: profile.allowSpiritual, allowMeditation: profile.allowMeditation, allowPsychology: profile.allowPsychology, bannedTopics: profile.bannedTopics },
    privacy,
    playlist,
    sessions,
    journal,
    selectedTheme,
    setUserName: (name) => setProfileState((value) => ({ ...value, name })),
    setCurrentMood: (mood) => setScanResult((value) => ({ ...value, mood })),
    setTheme,
    setProfile: setProfileState,
    setCompanion: (value) => setProfileState((current) => ({ ...current, guideId: value.style, name: value.nickname, replyLength: value.responseLength, proactiveReminders: value.proactiveReminders, allowSpiritual: value.allowSpiritual, allowMeditation: value.allowMeditation, allowPsychology: value.allowPsychology, bannedTopics: value.bannedTopics })),
    setPrivacy,
    setSelectedTheme,
    completeScan: (mood, concern = "", nextTheme = selectedTheme) => {
      const score = Math.floor(68 + Math.random() * 24);
      const dimensions = stateDimensions.map((item, index) => ({ ...item, value: Math.max(32, Math.min(92, item.value + (index % 2 ? -4 : 6))) }));
      setSelectedTheme(nextTheme);
      setScanResult({ mood, score, weather: weatherByMood[mood], insight: insights[mood], concern, dimensions, voiceSignals, plan: healingPlan });
      setSoulWeather({
        sky: mood === "焦虑" ? "云层流动较快" : mood === "疲惫" ? "低云缓慢散开" : "多云转晴",
        flame: score > 80 ? "温暖而稳定" : "微弱但稳定",
        water: mood === "敏感" || mood === "焦虑" ? "波纹较密" : "缓慢流动",
        garden: dimensions[1].value < 65 ? "需要温柔照顾" : "有新芽出现",
        gate: nextTheme === "事业与方向" ? "向外半开" : "半开",
        keywords: mood === "焦虑" ? ["安定", "边界", "一次一步"] : ["边界", "恢复", "重新选择"],
        note: "这些象征用于辅助观察，不代表命运预测或任何专业诊断。"
      });
    },
    saveSession: (session) => {
      setSessions((value) => [session, ...value]);
      setJournal((value) => [{ id: `journal-${Date.now()}`, date: "今天", room: session.roomId, symbol: session.observation.selected, change: session.interpretation.possibleMeaning, action: session.healingPlan.actions[0].title }, ...value]);
    },
    toggleAction: (sessionId, actionId) => setSessions((value) => value.map((session) => session.id !== sessionId ? session : ({
      ...session, healingPlan: { ...session.healingPlan, actions: session.healingPlan.actions.map((action) => action.id === actionId ? { ...action, completed: !action.completed } : action) }
    }))),
    clearMemory: () => {
      setSessions([]);
      setJournal([]);
      setPlaylist([]);
      setSelectedTheme("整体状态");
      setScanResult({ mood: "松弛", score: 0, weather: "等待新的观察", insight: "记忆已清除。下一次探索会从新的状态开始。", concern: "", dimensions: stateDimensions.map((item) => ({ ...item, value: 0 })), voiceSignals: [], plan: healingPlan });
      setSoulWeather({ ...soulWeatherMock, note: "记忆已清除，尚未生成新的灵魂天气。" });
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem("innerverse-time-capsules");
    },
    exportData: () => JSON.stringify({ exportedAt: new Date().toISOString(), profile, privacy, scanResult, soulWeather, selectedTheme, sessions, journal, playlist, timeCapsules: JSON.parse(window.localStorage.getItem("innerverse-time-capsules") || "[]") }, null, 2),
    addGeneratedTrack: (track) => setPlaylist((value) => [track, ...value])
  }), [journal, playlist, privacy, profile, scanResult, selectedTheme, sessions, soulWeather, theme]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState must be used within AppStateProvider");
  return context;
}
