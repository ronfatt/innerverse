import { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
  glow = false
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div className={`glass ${glow ? "neon-border" : ""} rounded-[28px] ${className}`}>
      {children}
    </div>
  );
}
