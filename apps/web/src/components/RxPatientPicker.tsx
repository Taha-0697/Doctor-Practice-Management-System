"use client";
import React, { useState } from "react";
import { Card, Input } from "@dpms/ui";
import { usePatientsSearch } from "@dpms/api-client";

type Props = {
  patientLabel: string;
  onSelect: (id: string, label: string) => void;
};

export function RxPatientPicker({ patientLabel, onSelect }: Props) {
  const [q, setQ] = useState("");
  const { data = [] } = usePatientsSearch(q);

  return (
    <Card>
      <h2 className="mb-2 text-sm font-semibold">
        Patient: {patientLabel || "None selected"}
      </h2>
      <Input
        placeholder="Search patient by name, MR#, or mobile"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {q.length > 0 && data.length > 0 && (
        <div className="mt-2 max-h-36 space-y-1 overflow-y-auto">
          {data.map((p) => (
            <button
              key={String(p.id)}
              type="button"
              onClick={() => {
                onSelect(
                  String(p.id),
                  `${String(p.name)} (MR# ${String(p.recordNumber)})`,
                );
                setQ("");
              }}
              className="w-full rounded-lg border px-2.5 py-1.5 text-left text-xs hover:bg-slate-50"
            >
              {String(p.name)} — MR# {String(p.recordNumber)} —{" "}
              {String(p.mobile)}
            </button>
          ))}
        </div>
      )}
    </Card>
  );
}
