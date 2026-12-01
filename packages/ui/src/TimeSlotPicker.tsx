import React from "react";

export function TimeSlotPicker({
  slots,
  selected,
  onSelect,
  bookedCount,
  dailyMax,
}: {
  slots: string[];
  selected: string;
  onSelect: (slot: string) => void;
  bookedCount: number;
  dailyMax: number;
}) {
  const isOver = bookedCount >= dailyMax;
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
        <span>
          Booked: {bookedCount} of {dailyMax}
        </span>
        {isOver && (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            Extra
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {slots.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSelect(s)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              selected === s
                ? "border-teal-600 bg-teal-600 text-white shadow-xs"
                : "border-slate-200 bg-white text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
