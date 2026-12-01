"use client";
import React from "react";
import { NavLinks } from "@/components/NavLinks";

export function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="no-print fixed inset-0 z-40 flex md:hidden">
      <div className="w-64 bg-white p-4 shadow-xl dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-bold text-teal-700 dark:text-teal-400">
            DPMS Care
          </span>
          <button onClick={onClose} className="text-sm text-slate-500">
            ✕
          </button>
        </div>
        <NavLinks onNavigate={onClose} />
      </div>
      <div className="flex-1 bg-black/40" onClick={onClose} />
    </div>
  );
}
