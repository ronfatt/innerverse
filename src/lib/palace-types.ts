export type Mood = "平静" | "疲惫" | "焦虑" | "松弛" | "闪光" | "敏感";
export type ThemeMode = "night" | "morning" | "forest";
export type ExplorationTheme =
  | "整体状态" | "事业与方向" | "财富与安全感" | "感情与关系" | "家庭"
  | "健康与身体" | "情绪压力" | "灵性成长" | "重复出现的问题" | "我说不上来，只觉得很累";

export type GuidePersona = {
  id: string;
  name: string;
  role: string;
  description: string;
};

export type UserProfile = {
  name: string;
  onboarded: boolean;
  palaceStyle: string;
  guideId: string;
  explorationTheme: ExplorationTheme;
  replyLength: "简短" | "适中" | "深入";
  proactiveReminders: boolean;
  allowSpiritual: boolean;
  allowMeditation: boolean;
  allowPsychology: boolean;
  bannedTopics: string;
  ageConfirmed: boolean;
  safetyConsent: boolean;
};

export type InnerStateDimension = { key: string; label: string; value: number; note: string };
export type InnerState = { mood: Mood; score: number; dimensions: InnerStateDimension[]; concern: string };
export type SoulWeather = {
  sky: string; flame: string; water: string; garden: string; gate: string; keywords: string[]; note: string;
};
export type PalaceTheme = { id: string; name: string; description: string };
export type RoomStatus = "明亮" | "稳定" | "待探索" | "需要照顾";

export type PalaceRoom = {
  id: string;
  name: string;
  domain: string;
  description: string;
  icon: string;
  status: RoomStatus;
  access: string;
  questions: string[];
  observations: string[];
  symbolicActions: string[];
  emotionalPractices: string[];
  realWorldActions: string[];
  recommendedFor: ExplorationTheme[];
};

export type SymbolicObservation = { roomId: string; selected: string; freeText: string; association: string };
export type Interpretation = { seen: string; possibleMeaning: string; reflection: string; realAction: string; resonance: "有共鸣" | "没有共鸣" | "保留观察" };
export type RealWorldAction = { id: string; period: "立即" | "今晚" | "未来 7 天"; title: string; completed: boolean };
export type HealingPlan = { symbolic: string; emotional: string; actions: RealWorldAction[] };
export type ExplorationSession = { id: string; date: string; theme: ExplorationTheme; roomId: string; observation: SymbolicObservation; interpretation: Interpretation; healingPlan: HealingPlan };
export type MusicSession = { title: string; mood: string; element: string; style: string; duration: string; gradient: string };
export type BodyAwarenessEntry = { part: string; sensation: string; intensity: number; mood: Mood; createdAt: string };
export type TimeCapsule = { id: string; message: string; concern: string; release: string; palaceSnapshot: string; openAt: string };
export type PalaceJournalEntry = { id: string; date: string; room: string; symbol: string; change: string; action: string };
export type SafetyPreference = { localStorage: boolean; anonymous: boolean; memory: boolean; voice: boolean; mentorSharing: boolean };
