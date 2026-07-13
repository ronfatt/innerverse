import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-5 flex items-center gap-3">
      <Link href="/dashboard" className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white/80">
        <ChevronLeft className="h-5 w-5" />
      </Link>
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-white/58">{subtitle}</p> : null}
      </div>
    </header>
  );
}
