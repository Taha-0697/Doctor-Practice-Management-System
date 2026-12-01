"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { MedOption, MedicineSearchCard } from "@/components/MedicineSearchCard";
import { PrescriptionItemEditor } from "@/components/PrescriptionItemEditor";
import { PrescriptionPreview } from "@/components/PrescriptionPreview";
import { Button, Loader, RoleGate } from "@dpms/ui";
import { useMedicinesSearch } from "@dpms/api-client";
import { usePrescriptionState } from "@/hooks/usePrescriptionState";
import { useRole } from "@/hooks/useRole";

export default function PrescriptionsPage() {
  const role = useRole();
  const rx = usePrescriptionState();
  const { data: meds = [], isLoading } = useMedicinesSearch(rx.medQuery);

  return (
    <AppShell>
      <RoleGate role={role} allow={["doctor"]}>
        <div className="no-print mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Prescription Writer</h1>
          <Button onClick={() => window.print()}>Print / Save PDF</Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <MedicineSearchCard
              query={rx.medQuery}
              onQueryChange={rx.setMedQuery}
              meds={meds as MedOption[]}
              onAddMed={rx.addMed}
              notes={rx.notes}
              onNotesChange={rx.setNotes}
            />
            {isLoading && <Loader label="Searching medicines..." />}
            {rx.items.map((it, idx) => (
              <PrescriptionItemEditor
                key={idx}
                item={it}
                onChange={(n) => rx.updateItem(idx, n)}
              />
            ))}
          </div>
          <PrescriptionPreview items={rx.items} notes={rx.notes} />
        </div>
      </RoleGate>
    </AppShell>
  );
}
