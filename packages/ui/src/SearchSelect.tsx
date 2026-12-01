import React from "react";

export function SearchSelect<T extends { id: string }>({
  query,
  onQueryChange,
  items,
  renderLabel,
  onSelect,
  placeholder = "Search...",
}: {
  query: string;
  onQueryChange: (q: string) => void;
  items: T[];
  renderLabel: (item: T) => string;
  onSelect: (item: T) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <input
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        placeholder={placeholder}
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      {items.length > 0 && (
        <ul className="mt-1.5 max-h-48 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
          {items.map((it) => (
            <li
              key={it.id}
              onClick={() => onSelect(it)}
              className="cursor-pointer px-3.5 py-2 text-sm text-slate-700 transition hover:bg-teal-50 dark:text-slate-200 dark:hover:bg-teal-900/30"
            >
              {renderLabel(it)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
