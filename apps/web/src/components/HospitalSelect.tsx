"use client";
import React from "react";
import { useHospitals } from "@dpms/api-client";

export function HospitalSelect({
  value,
  onChange,
  label = "Select Hospital",
}: {
  value: string;
  onChange: (v: string) => void;
  label?: string;
}) {
  const { data: hospitals = [] } = useHospitals();
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-xl border px-3 py-2.5 text-sm dark:bg-slate-800"
    >
      <option value="">{label}</option>
      {hospitals.map((h) => (
        <option key={String(h.id)} value={String(h.id)}>
          {String(h.name)}
        </option>
      ))}
    </select>
  );
}
