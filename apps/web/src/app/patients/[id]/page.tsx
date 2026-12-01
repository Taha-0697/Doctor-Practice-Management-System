"use client";
import React from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { Card, FileUploader } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";

export default function PatientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data } = useQuery({
    queryKey: ["patient-timeline", id],
    queryFn: () => apiFetch<{ patient: Record<string, string>; visits: Array<Record<string, string>> }>(`/api/patients/${id}/timeline`),
  });

  return (
    <AppShell>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">{data?.patient?.name ?? "Patient Record"}</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Visit Timeline">
          <div className="space-y-3">
            {(data?.visits ?? []).map((v) => (
              <div key={v.id} className="rounded-lg border border-slate-200 p-3 text-sm">
                <p className="font-semibold">{v.diagnosis ?? "Visit"}</p>
                <p className="text-slate-600">{v.notes}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Medical Documents (PDF / X-Ray)">
          <FileUploader label="Upload Lab Report or X-Ray" onFile={(f) => console.log("Upload", f.name)} />
        </Card>
      </div>
    </AppShell>
  );
}

