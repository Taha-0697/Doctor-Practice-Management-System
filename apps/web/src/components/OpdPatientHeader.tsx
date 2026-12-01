"use client";
import React from "react";
import Link from "next/link";
import type { OpdAppt } from "@/hooks/useOpdQueue";

export function OpdPatientHeader({ current }: { current: OpdAppt }) {
  const q = new URLSearchParams({
    patientId: current.patientId,
    appointmentId: current.id,
    patientName: current.patientName ?? "",
    mr: current.recordNumber ?? "",
    queueNo: String(current.queueNo),
  });
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 className="font-semibold">
          Appt #{current.queueNo} — {current.patientName ?? "Patient"}
        </h2>
        <p className="text-xs text-slate-500">
          MR#: {current.recordNumber ?? "-"} | Mobile: {current.mobile ?? "-"}
        </p>
      </div>
      <Link
        href={`/prescriptions?${q}`}
        className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-medium text-white"
      >
        Allocate Rx
      </Link>
    </div>
  );
}
