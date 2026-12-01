"use client";
import React from "react";
import { Input, SearchSelect } from "@dpms/ui";
import { useDoctorSearch } from "@/hooks/useDoctorSearch";

type FormState = { role: string; licenseNo: string; doctorId: string; docQ: string };

export function AdminRoleFields({ f, patch }: { f: FormState; patch: (n: Partial<FormState>) => void }) {
  const { docs } = useDoctorSearch(f.docQ, f.doctorId);
  if (f.role === "doctor") return <Input label="License / PMDC No" value={f.licenseNo} onChange={(e) => patch({ licenseNo: e.target.value })} required />;
  if (f.role === "assistant") {
    return (
      <SearchSelect query={f.docQ} onQueryChange={(v) => patch({ docQ: v })} items={docs} renderLabel={(d) => `Dr. ${d.fullName}`} onSelect={(d) => patch({ doctorId: d.id, docQ: d.fullName })} placeholder="Assign to Doctor..." />
    );
  }
  return null;
}
