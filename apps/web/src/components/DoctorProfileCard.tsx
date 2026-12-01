"use client";
import React, { useEffect, useState } from "react";
import { Card, Loader } from "@dpms/ui";
import { DoctorProfileInputs } from "@/components/DoctorProfileInputs";
import { ProfileActions } from "@/components/ProfileActions";
import { useDoctorProfile, type DocProfile } from "@/hooks/useDoctorProfile";

const INIT: DocProfile = { fullName: "", licenseNo: "", yearsExperience: 0, slotDurationMins: 15, acceptingAppointments: true };

export function DoctorProfileCard({ enabled }: { enabled: boolean }) {
  const { profile, isLoading, save } = useDoctorProfile(enabled);
  const [f, setF] = useState<DocProfile>(INIT);
  useEffect(() => { if (profile) setF({ ...profile, yearsExperience: profile.yearsExperience ?? 0, slotDurationMins: profile.slotDurationMins ?? 15, acceptingAppointments: profile.acceptingAppointments ?? true }); }, [profile]);
  if (!enabled) return null;
  if (isLoading) return <Loader label="Loading profile..." />;

  return (
    <Card title="My Doctor Profile & Appointment Settings">
      <form onSubmit={(e) => { e.preventDefault(); save.mutate(f); }} className="grid gap-3 md:grid-cols-2">
        <DoctorProfileInputs f={f} setF={setF} />
        <ProfileActions pending={save.isPending} ok={save.isSuccess} err={save.error} />
      </form>
    </Card>
  );
}
