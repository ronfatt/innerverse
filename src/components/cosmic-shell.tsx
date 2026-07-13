"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { BottomNav } from "./bottom-nav";
import { useAppState } from "@/lib/app-state";
import { DemoModeBanner } from "./demo-mode-banner";

type CosmicShellProps = {
  children: ReactNode;
  showNav?: boolean;
  className?: string;
};

export function CosmicShell({ children, showNav = true, className = "" }: CosmicShellProps) {
  const { theme } = useAppState();

  return (
    <main className="cosmic-bg relative min-h-screen overflow-hidden text-starlight" data-shell-theme={theme}>
      <div className="star-field pointer-events-none absolute inset-0 opacity-40" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-roseglow/20 blur-3xl"
        animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-28 h-72 w-72 rounded-full bg-aurora/20 blur-3xl"
        animate={{ y: [0, -28, 0], opacity: [0.42, 0.75, 0.42] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <section className={`relative z-10 mx-auto min-h-screen w-full max-w-md px-5 pb-28 pt-6 md:max-w-3xl ${className}`}>
        {showNav ? <DemoModeBanner /> : null}
        {children}
      </section>
      {showNav ? <BottomNav /> : null}
    </main>
  );
}
