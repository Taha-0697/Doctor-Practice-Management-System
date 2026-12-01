import React from "react";
import { Card } from "@dpms/ui";
import type { PrescriptionItem } from "./rxTypes";
export type { PrescriptionItem };

type Props = { items: PrescriptionItem[]; notes: string; letterheadUrl?: string | null; rxTemplateUrl?: string | null };

export function PrescriptionPreview({ items, notes, letterheadUrl, rxTemplateUrl }: Props) {
  return (
    <Card title="Prescription Preview">
      {letterheadUrl && <img src={letterheadUrl} alt="Letterhead" className="mb-3 max-h-28 w-full object-contain" />}
      <div className="space-y-2 text-sm">
        {items.map((it, idx) => (
          <div key={idx} className="border-b border-slate-100 pb-2 dark:border-slate-800">
            <div className="font-semibold">{it.brandName} ({it.genericName})</div>
            <div className="text-xs text-slate-600 dark:text-slate-300">{it.dose} · {it.frequency} · {it.everyHours}h · {it.days}d · {it.instructions}</div>
          </div>
        ))}
        {notes && <p className="pt-2 text-xs text-slate-500">Notes: {notes}</p>}
      </div>
      {rxTemplateUrl && <img src={rxTemplateUrl} alt="Rx Template" className="mt-3 max-h-24 w-full object-contain opacity-80" />}
    </Card>
  );
}
