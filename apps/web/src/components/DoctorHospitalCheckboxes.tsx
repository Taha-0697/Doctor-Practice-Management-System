"use client";
import React from "react";

type Hosp = { id: string; name: string; city: string };

export function DoctorHospitalCheckboxes({
  hosps,
  selected,
  onToggle,
}: {
  hosps: Hosp[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  if (hosps.length === 0) return null;
  return (
    <div className="space-y-1 pt-1">
      <p className="text-xs font-medium text-slate-500">
        Select hospital(s) where you assist:
      </p>
      {hosps.map((h) => (
        <label
          key={h.id}
          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200"
        >
          <input
            type="checkbox"
            checked={selected.includes(h.id)}
            onChange={() => onToggle(h.id)}
          />
          <span>
            {h.name} ({h.city})
          </span>
        </label>
      ))}
    </div>
  );
}
