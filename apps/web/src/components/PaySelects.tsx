"use client";
import React from "react";

const OPTS = [
  ["fixed", "Fixed Monthly"],
  ["per_appointment", "Per Appointment"],
] as const;

export function PaySelects({
  rows,
  targetId,
  setId,
  payType,
  setPayType,
}: {
  rows: Array<Record<string, unknown>>;
  targetId: string;
  setId: (v: string) => void;
  payType: string;
  setPayType: (v: string) => void;
}) {
  return (
    <>
      <select
        value={targetId}
        onChange={(e) => setId(e.target.value)}
        className="rounded-xl border px-3 py-2.5 text-sm dark:bg-slate-800"
      >
        {rows.map((r) => (
          <option key={String(r.id)} value={String(r.id)}>
            {String(r.name)}
          </option>
        ))}
      </select>
      <select
        value={payType}
        onChange={(e) => setPayType(e.target.value)}
        className="rounded-xl border px-3 py-2.5 text-sm dark:bg-slate-800"
      >
        {OPTS.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </>
  );
}
