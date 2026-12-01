"use client";
import React, { useState } from "react";
import { SearchSelect } from "@dpms/ui";
import { DoctorHospitalCheckboxes } from "@/components/DoctorHospitalCheckboxes";
import { useDoctorSearch, type DocOption } from "@/hooks/useDoctorSearch";

type Props = {
  doctorId: string;
  doctorName: string;
  hospitalIds: string[];
  onSelect: (id: string, n: string) => void;
  onToggleHosp: (id: string) => void;
};

export function AssistantDoctorPicker({
  doctorId,
  doctorName,
  hospitalIds,
  onSelect,
  onToggleHosp,
}: Props) {
  const [q, setQ] = useState(doctorName);
  const { docs, hosps } = useDoctorSearch(q, doctorId);
  const pick = (d: DocOption) => {
    setQ(d.fullName);
    onSelect(d.id, d.fullName);
  };

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
        Which Doctor do you work with?
      </p>
      <SearchSelect
        query={q}
        onQueryChange={setQ}
        items={docs}
        renderLabel={(d) => `Dr. ${d.fullName} (${d.licenseNo})`}
        onSelect={pick}
        placeholder="Type your Doctor's name..."
      />
      <DoctorHospitalCheckboxes
        hosps={hosps}
        selected={hospitalIds}
        onToggle={onToggleHosp}
      />
    </div>
  );
}
