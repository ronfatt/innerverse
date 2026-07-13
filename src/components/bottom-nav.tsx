"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bottomNav } from "@/lib/mock-data";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md px-4 pb-4 md:max-w-xl">
      <div className="glass flex items-center justify-between rounded-[28px] px-3 py-2">
        {bottomNav.map((item) => {
          const active = pathname === item.href;
          const primary = item.label === "倾诉";
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex min-h-14 flex-1 flex-col items-center justify-center rounded-2xl text-[11px] transition ${
                primary ? "-mt-7 text-white" : active ? "bg-white/10 text-white" : "text-white/58 hover:text-white"
              }`}
            >
              <span className={primary ? "mb-1 flex h-14 w-14 items-center justify-center rounded-full border border-aurora/60 bg-cosmic shadow-glow" : ""}><Icon className={`${primary ? "h-7 w-7 text-aurora" : "mb-1 h-5 w-5"} ${active && !primary ? "text-aurora" : ""}`} /></span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
