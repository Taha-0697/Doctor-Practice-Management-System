"use client";
import React from "react";
import { Card } from "@dpms/ui";
import { useOpdQueue } from "@/hooks/useOpdQueue";
import { OpdConsultCard } from "./OpdConsultCard";

export function OpdQueueSection() {
  const s = useOpdQueue();
  return (
    <div className="mb-6 grid gap-4 lg:grid-cols-2">
      <Card>
        <h2 className="mb-3 font-semibold">OPD Queue (By Appointment No)</h2>
        <div className="space-y-2">
          {s.queue.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => s.setSelectedId(a.id)}
              className={`w-full rounded-xl border p-2.5 text-left text-sm ${s.current?.id === a.id ? "border-teal-600 bg-teal-50 dark:bg-teal-950/30" : ""}`}
            >
              <div className="font-medium">
                #{a.queueNo} — {a.patientName ?? "Patient"}
              </div>
              <div className="text-xs text-slate-500">
                MR#: {a.recordNumber ?? "-"} | Mobile: {a.mobile ?? "-"}
              </div>
            </button>
          ))}
        </div>
      </Card>
      <OpdConsultCard
        current={s.current}
        soap={s.soap}
        setSoap={s.setSoap}
        rx={s.rx}
        msg={s.msg}
        onComplete={s.completeVisit}
      />
    </div>
  );
}
