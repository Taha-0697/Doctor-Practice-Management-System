"use client";
import React from "react";
import { Input } from "@dpms/ui";
import { ImageUploadInput } from "@/components/ImageUploadInput";

export function DoctorDegreeFields({
  form,
  setField,
}: {
  form: Record<string, string>;
  setField: (k: never, v: string) => void;
}) {
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setField(k as never, e.target.value);
  return (
    <div className="grid grid-cols-2 gap-2">
      <Input
        label="License / PMDC No"
        value={form.licenseNo}
        onChange={set("licenseNo")}
        required
      />
      <Input
        label="Degrees (MBBS, FCPS)"
        value={form.qualifications}
        onChange={set("qualifications")}
      />
      <Input
        label="MBBS / Degree From"
        value={form.degreeInstitution}
        onChange={set("degreeInstitution")}
      />
      <Input
        label="Residency"
        value={form.residency}
        onChange={set("residency")}
      />
      <Input
        label="Experience (Years)"
        type="number"
        value={form.yearsExperience}
        onChange={set("yearsExperience")}
      />
      <ImageUploadInput
        onDataUrl={(url) => setField("photoUrl" as never, url)}
      />
    </div>
  );
}
