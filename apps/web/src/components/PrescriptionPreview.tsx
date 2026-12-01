import React from "react";
import { Card } from "@dpms/ui";

export type PrescriptionItem = {
  id: string;
  brandName: string;
  genericName: string;
  formula: string;
  dose: string;
  frequency: string;
  everyHours: string;
  days: string;
  instructions: string;
};

export function PrescriptionPreview({
  items,
  notes,
}: {
  items: PrescriptionItem[];
  notes: string;
}) {
  return (
    <Card title="Prescription Preview">
      <div className="space-y-2 text-sm">
        {items.map((it, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 dark:border-slate-800"
          >
            <span className="font-semibold">
              {it.brandName} ({it.genericName})
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-300">
              {it.dose} · {it.frequency} · Every {it.everyHours}h · {it.days}{" "}
              days · {it.instructions}
            </span>
          </div>
        ))}
        {notes && <p className="pt-2 text-xs text-slate-500">Notes: {notes}</p>}
      </div>
    </Card>
  );
}
