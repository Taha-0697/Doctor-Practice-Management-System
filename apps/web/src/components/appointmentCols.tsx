import React from "react";
import { Badge } from "@dpms/ui";

export function apptColumns(onStatus: (id: string, status: string) => void) {
  return [
    { key: "queueNo", label: "Appt #" },
    { key: "patientName", label: "Patient" },
    { key: "recordNumber", label: "MR#" },
    { key: "status", label: "Status" },
    {
      key: "isExtra",
      label: "Flag",
      render: (r: Record<string, unknown>) =>
        r.isExtra ? <Badge tone="warn">Extra</Badge> : "Normal",
    },
    {
      key: "id",
      label: "Action",
      render: (r: Record<string, unknown>) => (
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => onStatus(String(r.id), "checked_in")}
            className="text-teal-700 underline"
          >
            Check-In
          </button>
          <button
            type="button"
            onClick={() => onStatus(String(r.id), "completed")}
            className="text-emerald-700 underline"
          >
            Done
          </button>
          <button
            type="button"
            onClick={() => onStatus(String(r.id), "cancelled")}
            className="text-rose-600 underline"
          >
            Cancel
          </button>
        </div>
      ),
    },
  ];
}
