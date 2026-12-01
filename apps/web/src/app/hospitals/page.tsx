"use client";
import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { HospitalTermsForm } from "@/components/HospitalTermsForm";
import { KarachiHospitalPicker } from "@/components/KarachiHospitalPicker";
import { Card, DataTable, DynamicForm } from "@dpms/ui";
import { hospitalFields } from "@dpms/config";
import { apiFetch, useHospitals } from "@dpms/api-client";

const COLS = [{ key: "name", label: "Name" }, { key: "city", label: "City" }, { key: "phone", label: "Phone" }] as const;

export default function HospitalsPage() {
  const qc = useQueryClient();
  const { data: hospitals = [] } = useHospitals();

  async function add(v: Record<string, string>) {
    await apiFetch("/api/directory/hospitals", { method: "POST", body: JSON.stringify({ name: v.name, address: v.address, phone: v.phone, area: v.city || "Karachi" }) });
    await apiFetch("/api/hospitals", { method: "POST", body: JSON.stringify(v) });
    qc.invalidateQueries({ queryKey: ["hospitals"] });
    qc.invalidateQueries({ queryKey: ["dir-hospitals"] });
  }

  return (
    <AppShell>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Hospitals & Karachi Directory</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          <KarachiHospitalPicker onPick={add} />
          <Card title="Add Custom Hospital (Shared)"><DynamicForm fields={hospitalFields} onSubmit={add} submitLabel="Add & Share Hospital" /></Card>
        </div>
        <div className="space-y-4 lg:col-span-2">
          <HospitalTermsForm hospitals={hospitals} />
          <Card title="Your Practice Hospitals"><DataTable columns={[...COLS]} rows={hospitals} /></Card>
        </div>
      </div>
    </AppShell>
  );
}
