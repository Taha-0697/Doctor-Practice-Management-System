"use client";
import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PendingAssistantCard } from "@/components/PendingAssistantCard";
import { Badge, Card, DataTable, type Column } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";

const COLS: Column<Record<string, unknown>>[] = [
  { key: "name", label: "Name" },
  { key: "payType", label: "Pay Type" },
  { key: "payAmount", label: "Salary (PKR)", render: (r) => `Rs ${(Number(r.payAmount ?? 0) / 100).toLocaleString()}` },
  { key: "isActive", label: "Status", render: (r) => <Badge tone={r.isActive ? "success" : "warn"}>{r.isActive ? "Active" : "Pending"}</Badge> },
];

export default function AssistantsPage() {
  const qc = useQueryClient();
  const { data: rows = [] } = useQuery({ queryKey: ["assistants"], queryFn: () => apiFetch<Array<Record<string, unknown>>>("/api/assistants") });
  const refresh = () => qc.invalidateQueries({ queryKey: ["assistants"] });

  return (
    <AppShell>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Assistant Management</h1>
      <div className="space-y-6">
        {rows.filter((r) => !r.isActive).map((a) => <PendingAssistantCard key={String(a.id)} assistant={a} onApproved={refresh} />)}
        <Card title="Practice Assistants"><DataTable columns={COLS} rows={rows} /></Card>
      </div>
    </AppShell>
  );
}
