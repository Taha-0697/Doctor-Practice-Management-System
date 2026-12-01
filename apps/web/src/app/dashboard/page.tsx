"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { Badge, Card, DataTable, StatCard } from "@dpms/ui";
import { useAppointments, useEarningsSummary } from "@dpms/api-client";

export default function DashboardPage() {
  const { data: appts = [] } = useAppointments();
  const { data: earnings } = useEarningsSummary();

  return (
    <AppShell>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Practice Dashboard</h1>
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <StatCard label="Today's Appointments" value={String(appts.length)} hint="Active hospital queue" />
        <StatCard label="Gross Fees" value={`Rs ${((earnings?.gross ?? 0) / 100).toLocaleString()}`} />
        <StatCard label="Doctor Share" value={`Rs ${((earnings?.doctorShare ?? 0) / 100).toLocaleString()}`} />
        <StatCard label="Net Income" value={`Rs ${((earnings?.netIncome ?? 0) / 100).toLocaleString()}`} />
      </div>
      <Card title="Today's Queue">
        <DataTable
          columns={[
            { key: "queueNo", label: "#" },
            { key: "status", label: "Status" },
            {
              key: "isExtra",
              label: "Type",
              render: (r) => (r.isExtra ? <Badge tone="warn">Extra</Badge> : <Badge tone="success">Regular</Badge>),
            },
          ]}
          rows={appts as Array<Record<string, unknown>>}
        />
      </Card>
    </AppShell>
  );
}

