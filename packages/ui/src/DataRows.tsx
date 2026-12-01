import React from "react";

export type Column<T> = {
  key: keyof T;
  label: string;
  render?: (row: T) => React.ReactNode;
};

export function DataRows<T extends Record<string, unknown>>({
  columns,
  rows,
}: {
  columns: Column<T>[];
  rows: T[];
}) {
  if (rows.length === 0) {
    return (
      <tr>
        <td
          colSpan={columns.length}
          className="px-4 py-6 text-center text-xs text-slate-400"
        >
          No records found
        </td>
      </tr>
    );
  }
  return rows.map((r, idx) => (
    <tr
      key={idx}
      className="transition-colors hover:bg-teal-50/40 dark:hover:bg-slate-800/50"
    >
      {columns.map((c) => (
        <td
          key={String(c.key)}
          className="px-4 py-3 text-slate-700 dark:text-slate-200"
        >
          {c.render ? c.render(r) : String(r[c.key] ?? "")}
        </td>
      ))}
    </tr>
  ));
}
