"use client";
import React from "react";
import { Card } from "@dpms/ui";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AuthShell({
  badge,
  title,
  children,
}: {
  badge: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-50 via-slate-50 to-sky-50 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/30">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-md p-6 shadow-xl">
        <div className="mb-5 text-center">
          <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
            {badge}
          </span>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {title}
          </h1>
        </div>
        {children}
      </Card>
    </div>
  );
}

