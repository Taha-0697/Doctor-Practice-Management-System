"use client";
import React from "react";
import { Input } from "@dpms/ui";
import { ProfileApptFields } from "@/components/ProfileApptFields";
import { ProfileFileUploads } from "@/components/ProfileFileUploads";
import { PROFILE_FIELDS, type DocProfile } from "@/hooks/useDoctorProfile";

export function DoctorProfileInputs({
  f,
  setF,
}: {
  f: DocProfile;
  setF: React.Dispatch<React.SetStateAction<DocProfile>>;
}) {
  const setStr =
    (k: keyof DocProfile) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setF((p) => ({ ...p, [k]: e.target.value }));
  return (
    <>
      {PROFILE_FIELDS.map(([k, l, req]) => (
        <Input
          key={k}
          label={l}
          value={String(f[k] ?? "")}
          onChange={setStr(k)}
          required={req}
        />
      ))}
      <ProfileApptFields f={f} setF={setF} />
      <ProfileFileUploads f={f} setF={setF} />
    </>
  );
}
