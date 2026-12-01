"use client";
import React from "react";
import { Input } from "@dpms/ui";
import { useMedicinesSearch } from "@dpms/api-client";
import type { MedOption } from "./MedicineSearchCard";
import { PrescriptionItemEditor } from "./PrescriptionItemEditor";
import type { useRxItems } from "@/hooks/useRxItems";

export function OpdInlineRx({ rx }: { rx: ReturnType<typeof useRxItems> }) {
  const { data: meds = [] } = useMedicinesSearch(rx.medQuery);
  return (
    <div className="space-y-2 rounded-xl border border-slate-200 p-2.5 dark:border-slate-700">
      <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
        Direct Prescription (Rx)
      </p>
      <Input
        placeholder="Search medicine (Panadol, Augmentin...)"
        value={rx.medQuery}
        onChange={(e) => rx.setMedQuery(e.target.value)}
      />
      {rx.medQuery && (meds as MedOption[]).length > 0 && (
        <div className="flex flex-wrap gap-1">
          {(meds as MedOption[]).slice(0, 5).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => rx.addMed(m)}
              className="rounded-lg bg-teal-50 px-2 py-1 text-xs text-teal-800"
            >
              + {m.brandName} ({m.genericName})
            </button>
          ))}
        </div>
      )}
      {rx.items.map((it, i) => (
        <PrescriptionItemEditor
          key={`${it.id}-${i}`}
          item={it}
          onChange={(n) => rx.updateItem(i, n)}
        />
      ))}
    </div>
  );
}
