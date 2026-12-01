"use client";
import React from "react";
import { Button } from "@dpms/ui";
import { AddedHospitalsList } from "@/components/AddedHospitalsList";
import { HospitalBoxHeader } from "@/components/HospitalBoxHeader";
import { HospitalSearchInput } from "@/components/HospitalSearchInput";
import { HospitalTimingInputs } from "@/components/HospitalTimingInputs";
import { useDoctorHospPicker } from "@/hooks/useDoctorHospPicker";
import type { SignupHosp } from "@/hooks/registerDefaults";

type Props = {
  form: Record<string, string>;
  setField: (k: never, v: string) => void;
  extraHosps?: SignupHosp[];
  onAddMore?: () => void;
  onRemove?: (n: string) => void;
};

export function DoctorHospitalFields(p: Props) {
  const { q, pick, onQuery, add } = useDoctorHospPicker(
    p.setField,
    p.onAddMore,
  );
  const hosps = p.extraHosps ?? [];

  return (
    <div className="space-y-2.5 rounded-xl border p-3 dark:border-slate-800">
      <HospitalBoxHeader count={hosps.length} />
      {p.onRemove && <AddedHospitalsList items={hosps} onRemove={p.onRemove} />}
      <HospitalSearchInput q={q} setQ={onQuery} onPick={pick} />
      <HospitalTimingInputs form={p.form} setField={p.setField} />
      {p.onAddMore && (
        <Button
          type="button"
          variant="secondary"
          onClick={add}
          className="w-full"
        >
          + Add Another Hospital
        </Button>
      )}
    </div>
  );
}
