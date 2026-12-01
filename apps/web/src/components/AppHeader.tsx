"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { clearSession } from "@/hooks/useSessionGuard";

export function AppHeader({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  return (
    <header className="no-print sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur-md md:px-6 dark:border-slate-800 dark:bg-slate-900/80">
      <button
        onClick={onMenu}
        className="rounded-lg border border-slate-200 px-2.5 py-1 text-sm md:hidden dark:border-slate-700"
      >
        ☰
      </button>
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        Practice Suite
      </span>
      <div className="flex items-center gap-2">
        <Link
          href="/select-hospital"
          className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
        >
          Active Hospital
        </Link>
        <ThemeToggle />
        <button
          type="button"
          onClick={() => {
            clearSession();
            router.replace("/");
          }}
          className="rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-900/30 dark:text-rose-300"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
