"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch, useAppointments } from "@dpms/api-client";
import { Card, DataTable, StatCard } from "@dpms/ui";
import { ASST_PAY_COLS, type AsstMe, DASH_COLS } from "./dashboardCols";

export function AssistantDashboard() {
  const today = new Date().toISOString().slice(0, 10);
  const { data: me } = useQuery({ queryKey: ["assistant-me"], queryFn: () => apiFetch<AsstMe>("/api/assistants/me") });
  const { data: appts = [] } = useAppointments(undefined, today);
  const rows = (me?.payments ?? []).map((p) => ({ ...p, amount: `${p.currency} ${p.amount / 100}`, paidAt: String(p.paidAt).slice(0, 10) }));
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Assistant Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Account Status" value={me?.isActive ? "Approved" : "Pending"} />
        <StatCard label="Salary Credited" value={`Rs ${((me?.totalEarned ?? 0) / 100).toLocaleString()}`} hint={rows.length ? "Credited" : "Pending"} />
        <StatCard label="Today's Queue" value={String(appts.length)} />
      </div>
      <Card title="Salary Credits"><DataTable columns={ASST_PAY_COLS} rows={rows} /></Card>
      <Card title="Today's Appointments"><DataTable columns={DASH_COLS} rows={appts as Array<Record<string, unknown>>} /></Card>
    </div>
  );
}
