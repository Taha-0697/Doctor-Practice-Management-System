"use client";
import React from "react";
import { Input } from "@dpms/ui";
import { ImageUploadInput } from "@/components/ImageUploadInput";
import { PROFILE_FIELDS, type DocProfile } from "@/hooks/useDoctorProfile";

export function DoctorProfileInputs({ f, setF }: { f: DocProfile; setF: React.Dispatch<React.SetStateAction<DocProfile>> }) {
  const set = (k: keyof DocProfile) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF((p) => ({ ...p, [k]: k === "yearsExperience" ? Number(e.target.value) : e.target.value }));
  return (
    <>
      {PROFILE_FIELDS.map(([k, l, req]) => <Input key={k} label={l} value={String(f[k] ?? "")} onChange={set(k)} required={req} />)}
      <Input label="Experience (Years)" type="number" value={String(f.yearsExperience ?? 0)} onChange={set("yearsExperience")} />
      <ImageUploadInput label="Profile Photo" onDataUrl={(photoUrl) => setF((p) => ({ ...p, photoUrl }))} />
    </>
  );
}
