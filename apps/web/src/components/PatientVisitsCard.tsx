import React from "react";
import { Card } from "@dpms/ui";
import { fmtAppts, fmtVitals } from "./patientActions";
import type { PatientAppt, PatientVisit } from "./patientTypes";

export function PatientVisitsCard({
  visits,
  appts,
}: {
  visits: PatientVisit[];
  appts: PatientAppt[];
}) {
  return (
    <Card title="Visits, SOAP Notes & Revisit Appointments">
      <div className="space-y-3 text-sm">
        {visits.map((v) => (
          <div
            key={v.id}
            className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"
          >
            <p className="font-semibold">{v.diagnosis ?? "Visit"}</p>
            {v.complaints && (
              <p className="text-xs text-slate-600">Symptoms: {v.complaints}</p>
            )}
            {v.vitals && (
              <p className="text-xs text-slate-500">{fmtVitals(v.vitals)}</p>
            )}
            {v.notes && (
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                Notes: {v.notes}
              </p>
            )}
            {v.followUpDate && (
              <p className="mt-1 text-xs font-medium text-teal-700">
                Revisit: {v.followUpDate} (Auto-scheduled)
              </p>
            )}
          </div>
        ))}
        {appts.length > 0 && (
          <div className="pt-2 text-xs text-slate-500">
            Appointments: {fmtAppts(appts)}
          </div>
        )}
      </div>
    </Card>
  );
}
