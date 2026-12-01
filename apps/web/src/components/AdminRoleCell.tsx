"use client";
import React from "react";
import { Badge } from "@dpms/ui";

export function AdminRoleCell({
  role,
  editable,
  onChange,
}: {
  role: string;
  editable: string[];
  onChange: (nextRole: string) => void;
}) {
  if (role === "doctor" || role === "assistant") {
    return <Badge tone="neutral">{role} (locked)</Badge>;
  }
  return (
    <select
      value={role}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border px-2 py-1 text-xs dark:bg-slate-800"
    >
      {editable.map((r) => (
        <option key={r} value={r}>
          {r}
        </option>
      ))}
    </select>
  );
}
