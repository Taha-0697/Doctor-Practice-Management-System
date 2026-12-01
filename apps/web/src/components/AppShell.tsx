"use client";
import React, { useState } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { MobileDrawer } from "@/components/MobileDrawer";
import { NavLinks } from "@/components/NavLinks";
import { useRole } from "@/hooks/useRole";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const role = useRole();
  const canSwitch = role === "doctor" || role === "assistant";

  return (
    <div className="flex min-h-screen bg-slate-50/70 dark:bg-slate-950">
      <aside className="no-print hidden w-60 shrink-0 border-r border-slate-200/80 bg-white p-4 md:block dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center justify-between px-1">
          <span className="text-base font-bold text-teal-700 dark:text-teal-400">
            DPMS Care
          </span>
          {canSwitch && (
            <Link
              href="/select-hospital"
              className="rounded-lg bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-900/40 dark:text-teal-300"
            >
              Switch
            </Link>
          )}
        </div>
        <NavLinks />
      </aside>
      <MobileDrawer open={open} onClose={() => setOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onMenu={() => setOpen(true)} />
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
