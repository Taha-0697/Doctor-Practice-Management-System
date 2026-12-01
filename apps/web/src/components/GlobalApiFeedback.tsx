"use client";
import React, { useEffect, useState } from "react";
import { subscribeApiState } from "@dpms/api-client";

export function GlobalApiFeedback() {
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<{
    id: number;
    tone: "ok" | "err";
    msg: string;
  } | null>(null);

  useEffect(
    () =>
      subscribeApiState((s) => {
        setActive(s.active);
        if (s.toast) setToast(s.toast);
      }),
    [],
  );
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <>
      {active > 0 && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/25 backdrop-blur-[1px]">
          <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-700 shadow-lg dark:bg-slate-900">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />{" "}
            Loading...
          </div>
        </div>
      )}
      {toast && (
        <div
          className={`no-print fixed right-4 top-4 z-50 flex items-center gap-3 rounded-xl px-4 py-2 text-sm text-white shadow-lg ${toast.tone === "ok" ? "bg-emerald-600" : "bg-rose-600"}`}
        >
          <span>{toast.msg}</span>
          <button type="button" onClick={() => setToast(null)}>
            ×
          </button>
        </div>
      )}
    </>
  );
}
