"use client";
import React from "react";
import { Input } from "@dpms/ui";
import { AcceptingApptToggle } from "@/components/AcceptingApptToggle";
import { ImageUploadInput } from "@/components/ImageUploadInput";
import type { DocProfile } from "@/hooks/useDoctorProfile";

export function ProfileApptFields({
  f,
  setF,
}: {
  f: DocProfile;
  setF: React.Dispatch<React.SetStateAction<DocProfile>>;
}) {
  const setNum =
    (k: keyof DocProfile) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setF((p) => ({ ...p, [k]: Number(e.target.value || 0) }));
  return (
    <>
      <Input
        label="Experience (Years)"
        type="number"
        value={String(f.yearsExperience ?? 0)}
        onChange={setNum("yearsExperience")}
      />
      <Input
        label="Slot (Mins)"
        type="number"
        min={5}
        max={120}
        value={String(f.slotDurationMins ?? 15)}
        onChange={setNum("slotDurationMins")}
      />
      <AcceptingApptToggle
        checked={f.acceptingAppointments ?? true}
        onChange={(v) => setF((p) => ({ ...p, acceptingAppointments: v }))}
      />
      <ImageUploadInput
        label="Profile Photo"
        onDataUrl={(photoUrl) => setF((p) => ({ ...p, photoUrl }))}
      />
    </>
  );
}
