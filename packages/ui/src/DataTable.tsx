import React from "react";
import { DataRows, type Column } from "./DataRows";
import { Loader } from "./Loader";

export type { Column };

export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  loading,
}: {
  columns: Column<T>[];
  rows: T[];
  loading?: boolean;
}) {
  if (loading) return <Loader />;
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
          <tr>
            {columns.map((c) => (
              <th key={String(c.key)} className="px-4 py-3">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
          <DataRows columns={columns} rows={rows} />
        </tbody>
      </table>
    </div>
  );
}
