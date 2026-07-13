import type { PalaceRoom } from "./palace-types";

export function canAccessRoom(room: PalaceRoom, sessionCount: number, hasScan: boolean) {
  if (room.access === "始终可访问") return true;
  if (room.access.includes("两次")) return sessionCount >= 2;
  if (room.access.includes("一次")) return sessionCount >= 1;
  if (room.access.includes("生成元辰天象") || room.access.includes("完成今日扫描")) return hasScan;
  if (room.access.includes("选择")) return hasScan;
  return false;
}
