"use client";
import React from "react";
import { Input } from "@dpms/ui";
import type { SoapForm } from "@/hooks/useOpdQueue";
import { OpdVitalsRow } from "./OpdVitalsRow";

export function OpdSoapFields({
  soap,
  setSoap,
}: {
  soap: SoapForm;
  setSoap: React.Dispatch<React.SetStateAction<SoapForm>>;
}) {
  const set = (k: keyof SoapForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setSoap((p) => ({ ...p, [k]: e.target.value }));
  return (
    <>
      <Input
        placeholder="S — Issue, Symptoms & Complaints"
        value={soap.complaints}
        onChange={set("complaints")}
      />
      <OpdVitalsRow soap={soap} set={set} />
      <Input
        placeholder="A — Diagnosis (Assessment)"
        value={soap.diagnosis}
        onChange={set("diagnosis")}
      />
      <Input
        placeholder="P — Treatment Plan & Notes"
        value={soap.notes}
        onChange={set("notes")}
      />
      <Input
        type="date"
        placeholder="Follow-up Date"
        value={soap.followUpDate}
        onChange={set("followUpDate")}
      />
    </>
  );
}
