"use client";
import React, { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getPatientColumns } from "@/components/patientColumns";
import { Card, DataTable, DynamicForm, Input, RoleGate } from "@dpms/ui";
import { patientFields } from "@dpms/config";
import { apiFetch, usePatientsSearch } from "@dpms/api-client";
import { useRole } from "@/hooks/useRole";

export default function PatientsPage() {
  const role = useRole();
  const [q, setQ] = useState("");
  const { data: results = [], isLoading } = usePatientsSearch(q);
  const reg = (v: Record<string, string>) => apiFetch("/api/patients", { method: "POST", body: JSON.stringify(v) }).then(() => setQ(v.name ?? ""));

  return (
    <AppShell>
      <RoleGate role={role} allow={["doctor", "assistant"]}>
        <h1 className="mb-6 text-2xl font-bold">Patients & Records</h1>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card title="Quick Register"><DynamicForm fields={patientFields} onSubmit={reg} submitLabel="Register Patient" /></Card>
          <div className="space-y-4 lg:col-span-2">
            <Input label="Search by Name, NIC, or Mobile" value={q} onChange={(e) => setQ(e.target.value)} />
            <Card title="Results"><DataTable loading={isLoading} columns={getPatientColumns(role)} rows={results} /></Card>
          </div>
        </div>
      </RoleGate>
    </AppShell>
  );
}
