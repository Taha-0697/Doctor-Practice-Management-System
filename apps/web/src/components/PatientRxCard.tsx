import React from "react";
import { Card } from "@dpms/ui";
import type { PatientRx } from "./patientTypes";

export function PatientRxCard({
  prescriptions,
}: {
  prescriptions: PatientRx[];
}) {
  return (
    <Card title="Prescribed Medicines">
      <div className="space-y-3 text-sm">
        {prescriptions.length === 0 && (
          <p className="text-xs text-slate-500">No prescriptions recorded.</p>
        )}
        {prescriptions.map((rx) => (
          <div
            key={rx.id}
            className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"
          >
            <p className="mb-1 text-xs text-slate-400">
              {String(rx.createdAt).slice(0, 10)}
            </p>
            {rx.items.map((it, i) => (
              <div key={i} className="text-xs">
                <span className="font-semibold">
                  {it.brandName ?? "Medicine"} ({it.genericName ?? "-"})
                </span>{" "}
                — {it.dose} · {it.frequency} · {it.duration}{" "}
                {it.instructions ? `· ${it.instructions}` : ""}
              </div>
            ))}
            {rx.notes && (
              <p className="mt-1 text-xs text-slate-500">Notes: {rx.notes}</p>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
