import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };

export function Input({ label, className = "", ...props }: Props) {
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
          {label}
        </span>
      )}
      <input
        suppressHydrationWarning
        className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 ${className}`}
        {...props}
      />
    </label>
  );
}
