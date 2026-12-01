"use client";
import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { Card, DataTable } from "@dpms/ui";
import { CARE_AREAS } from "@dpms/config";
import { apiFetch } from "@dpms/api-client";

export default function CareAreaPage() {
  const { area } = useParams<{ area: string }>();
  const { data: rows = [] } = useQuery({
    queryKey: ["admissions", area],
    queryFn: () => apiFetch<Array<Record<string, unknown>>>(`/api/admissions?area=${area}`),
  });

  return (
    <AppShell>
      <div className="mb-4 flex gap-2">
        {CARE_AREAS.map((a) => (
          <Link
            key={a}
            href={`/care-areas/${a}`}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase ${
              a === area ? "bg-teal-700 text-white" : "bg-white text-slate-700 border border-slate-200"
            }`}
          >
            {a}
          </Link>
        ))}
      </div>
      <Card title={`Care Area: ${area.toUpperCase()}`}>
        <DataTable
          columns={[
            { key: "bed", label: "Bed / Triage" },
            { key: "diagnosis", label: "Diagnosis" },
            { key: "status", label: "Status" },
          ]}
          rows={rows}
        />
      </Card>
    </AppShell>
  );
}

