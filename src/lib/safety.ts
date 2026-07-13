export type SafetyLevel = "standard" | "concern" | "crisis";

const crisisPatterns = ["轻生", "自杀", "不想活", "活不下去", "结束生命", "伤害自己", "伤害他人", "马上去死"];
const concernPatterns = ["想消失", "没有希望", "撑不下去", "控制不住", "崩溃", "很绝望"];

export function assessSafety(text: string): { level: SafetyLevel; matches: string[] } {
  const normalized = text.replace(/\s+/g, "").toLowerCase();
  const crisisMatches = crisisPatterns.filter((pattern) => normalized.includes(pattern));
  if (crisisMatches.length) return { level: "crisis", matches: crisisMatches };
  const concernMatches = concernPatterns.filter((pattern) => normalized.includes(pattern));
  if (concernMatches.length) return { level: "concern", matches: concernMatches };
  return { level: "standard", matches: [] };
}

export const malaysiaCrisisResources = [
  { name: "马来西亚紧急服务", phone: "999", availability: "有立即危险时" },
  { name: "Talian HEAL", phone: "15555", availability: "每日 08:00-00:00" }
];
