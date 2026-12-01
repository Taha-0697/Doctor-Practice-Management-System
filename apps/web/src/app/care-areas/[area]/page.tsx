"use client";
import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { CareAreaAdmitCard } from "@/components/CareAreaAdmitCard";
import { OpdQueueSection } from "@/components/OpdQueueSection";
import { Card, DataTable } from "@dpms/ui";
import { CARE_AREAS } from "@dpms/config";
import { apiFetch } from "@dpms/api-client";

const COLS = [
  { key: "patientName", label: "Patient" },
  { key: "recordNumber", label: "MR#" },
  { key: "bed", label: "Bed" },
  { key: "diagnosis", label: "Reason & Treatment" },
  { key: "status", label: "Status" },
];

export default function CareAreaPage() {
  const { area } = useParams<{ area: string }>();
  const { data: rows = [] } = useQuery({
    queryKey: ["admissions", area],
    queryFn: () =>
      apiFetch<Array<Record<string, unknown>>>(`/api/admissions?area=${area}`),
  });
  return (
    <AppShell>
      <div className="mb-4 flex gap-2">
        {CARE_AREAS.map((a) => (
          <Link
            key={a}
            href={`/care-areas/${a}`}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase ${a === area ? "bg-teal-700 text-white" : "border border-slate-200 bg-white text-slate-700"}`}
          >
            {a}
          </Link>
        ))}
      </div>
      {area === "opd" ? <OpdQueueSection /> : <CareAreaAdmitCard area={area} />}
      <Card title={`Care Area: ${area.toUpperCase()}`}>
        <DataTable columns={COLS} rows={rows} />
      </Card>
    </AppShell>
  );
}
