"use client";
import React from "react";
import type { SignupHosp } from "@/hooks/registerDefaults";

export function AddedHospitalsList({
  items,
  onRemove,
}: {
  items: SignupHosp[];
  onRemove: (name: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className="space-y-1 rounded-lg bg-slate-50 p-2 text-xs dark:bg-slate-800/60">
      <p className="font-semibold text-slate-600 dark:text-slate-300">
        Added Hospitals:
      </p>
      {items.map((h) => (
        <div key={h.hospitalName} className="flex items-center justify-between">
          <span>
            {h.hospitalName} · Rs {h.fee / 100} ({h.startTime}-{h.endTime})
          </span>
          <button
            type="button"
            onClick={() => onRemove(h.hospitalName)}
            className="text-rose-600 hover:underline"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
