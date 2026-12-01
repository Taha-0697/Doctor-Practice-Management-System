"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { EarningsChartCard } from "@/components/EarningsChartCard";
import { downloadCsv } from "@/lib/exportCsv";
import { Button, StatCard } from "@dpms/ui";
import { useEarningsSummary } from "@dpms/api-client";

export default function EarningsPage() {
  const { data } = useEarningsSummary();
  const fmt = (v = 0) => `Rs ${(v / 100).toLocaleString()}`;
  const chartData = [
    { name: "Gross", amount: (data?.gross ?? 0) / 100 },
    { name: "Hospital", amount: (data?.hospitalTotal ?? 0) / 100 },
    { name: "Doctor", amount: (data?.doctorShare ?? 0) / 100 },
    { name: "Assistant", amount: (data?.assistantCost ?? 0) / 100 },
    { name: "Net", amount: (data?.netIncome ?? 0) / 100 },
  ];
  const onExport = () =>
    downloadCsv(
      "earnings-summary.csv",
      ["Metric", "PKR"],
      chartData.map((d) => [d.name, d.amount]),
    );

  return (
    <AppShell>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">
          Financial Dashboard
        </h1>
        <Button variant="secondary" onClick={onExport}>
          Export CSV
        </Button>
      </div>
      <div className="mb-6 grid gap-4 sm:grid-cols-5">
        <StatCard label="Gross Fees" value={fmt(data?.gross)} />
        <StatCard label="Hospital Share" value={fmt(data?.hospitalTotal)} />
        <StatCard label="Doctor Share" value={fmt(data?.doctorShare)} />
        <StatCard label="Assistant Cost" value={fmt(data?.assistantCost)} />
        <StatCard label="Net Income" value={fmt(data?.netIncome)} />
      </div>
      <EarningsChartCard data={chartData} />
    </AppShell>
  );
}
