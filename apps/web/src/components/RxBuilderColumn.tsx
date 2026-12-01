"use client";
import React from "react";
import { Loader } from "@dpms/ui";
import { MedOption, MedicineSearchCard } from "./MedicineSearchCard";
import { PrescriptionItemEditor } from "./PrescriptionItemEditor";
import { RxPatientPicker } from "./RxPatientPicker";
import type { usePrescriptionState } from "@/hooks/usePrescriptionState";

type Props = {
  rx: ReturnType<typeof usePrescriptionState>;
  meds: MedOption[];
  isLoading: boolean;
};

export function RxBuilderColumn({ rx, meds, isLoading }: Props) {
  return (
    <div className="space-y-4">
      <RxPatientPicker
        patientLabel={rx.patientLabel}
        onSelect={rx.setPatient}
      />
      <MedicineSearchCard
        query={rx.medQuery}
        onQueryChange={rx.setMedQuery}
        meds={meds}
        onAddMed={rx.addMed}
        notes={rx.notes}
        onNotesChange={rx.setNotes}
      />
      {isLoading && <Loader label="Searching medicines..." />}
      {rx.items.map((it, i) => (
        <PrescriptionItemEditor
          key={`${it.id}-${i}`}
          item={it}
          onChange={(n) => rx.updateItem(i, n)}
        />
      ))}
    </div>
  );
}
