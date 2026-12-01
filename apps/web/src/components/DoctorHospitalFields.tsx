"use client";
import React, { useState } from "react";
import { Button } from "@dpms/ui";
import { AddedHospitalsList } from "@/components/AddedHospitalsList";
import { HospitalBoxHeader } from "@/components/HospitalBoxHeader";
import { HospitalSearchInput } from "@/components/HospitalSearchInput";
import { HospitalTimingInputs } from "@/components/HospitalTimingInputs";
import type { DirItem } from "@/hooks/useDirectoryQuery";
import type { SignupHosp } from "@/hooks/registerDefaults";

type Props = { form: Record<string, string>; setField: (k: never, v: string) => void; extraHosps?: SignupHosp[]; onAddMore?: () => void; onRemove?: (n: string) => void };

export function DoctorHospitalFields(p: Props) {
  const [q, setQ] = useState("");
  const pick = (h: DirItem) => { setQ(h.name); p.setField("hospitalName" as never, h.name); p.setField("hospitalArea" as never, h.area); };
  const add = () => { if (p.onAddMore) { p.onAddMore(); setQ(""); } };
  const hosps = p.extraHosps ?? [];

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
      <HospitalBoxHeader count={hosps.length} />
      {p.onRemove && <AddedHospitalsList items={hosps} onRemove={p.onRemove} />}
      <HospitalSearchInput q={q} setQ={(v) => { setQ(v); p.setField("hospitalName" as never, v); }} onPick={pick} />
      <HospitalTimingInputs form={p.form} setField={p.setField} />
      {p.onAddMore && <Button type="button" variant="secondary" onClick={add} className="w-full">+ Add Another Hospital</Button>}
    </div>
  );
}
