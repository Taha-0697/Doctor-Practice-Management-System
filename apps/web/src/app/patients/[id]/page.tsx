"use client";
import React from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PatientDocsCard } from "@/components/PatientDocsCard";
import { PatientRxCard } from "@/components/PatientRxCard";
import { PatientVisitsCard } from "@/components/PatientVisitsCard";
import type { PatientTimeline } from "@/components/patientTypes";
import { apiFetch } from "@dpms/api-client";

export default function PatientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data } = useQuery({
    queryKey: ["patient-timeline", id],
    queryFn: () => apiFetch<PatientTimeline>(`/api/patients/${id}/timeline`),
  });
  const p = data?.patient;
  return (
    <AppShell>
      <div className="mb-4">
        <h1 className="text-2xl font-bold">{p?.name ?? "Patient Record"}</h1>
        {p && (
          <p className="text-xs text-slate-500">
            MR#: {p.recordNumber} | Mobile: {p.mobile} | Blood:{" "}
            {p.bloodGroup ?? "-"} | Allergies: {p.allergies ?? "None"}
          </p>
        )}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <PatientVisitsCard
          visits={data?.visits ?? []}
          appts={data?.appointments ?? []}
        />
        <PatientRxCard prescriptions={data?.prescriptions ?? []} />
        <PatientDocsCard patientId={id} docs={data?.documents ?? []} />
      </div>
    </AppShell>
  );
}
