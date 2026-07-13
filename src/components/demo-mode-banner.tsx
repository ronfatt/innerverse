import { FlaskConical } from "lucide-react";

export function DemoModeBanner() {
  return <div className="mb-4 flex items-center gap-2 rounded-2xl border border-aurora/25 bg-aurora/8 px-3 py-2 text-xs text-white/65"><FlaskConical className="h-4 w-4 shrink-0 text-aurora" /><span><strong className="text-white">体验模式</strong>：AI、语音分析、音乐与付费流程为演示，不提供诊断或紧急服务。</span></div>;
}
