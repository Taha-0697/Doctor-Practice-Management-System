"use client";
import React, { useEffect, useState } from "react";
import { Button, Card, Loader } from "@dpms/ui";
import { DoctorProfileInputs } from "@/components/DoctorProfileInputs";
import { useDoctorProfile, type DocProfile } from "@/hooks/useDoctorProfile";

export function DoctorProfileCard({ enabled }: { enabled: boolean }) {
  const { profile, isLoading, save } = useDoctorProfile(enabled);
  const [f, setF] = useState<DocProfile>({
    fullName: "",
    licenseNo: "",
    yearsExperience: 0,
  });
  useEffect(() => {
    if (profile)
      setF({ ...profile, yearsExperience: profile.yearsExperience ?? 0 });
  }, [profile]);
  if (!enabled) return null;
  if (isLoading) return <Loader label="Loading profile..." />;

  return (
    <Card title="My Doctor Profile">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate(f);
        }}
        className="grid gap-3 md:grid-cols-2"
      >
        <DoctorProfileInputs f={f} setF={setF} />
        <Button type="submit" disabled={save.isPending}>
          {save.isPending ? "Saving..." : "Save Profile"}
        </Button>
      </form>
      {save.isSuccess && (
        <p className="mt-2 text-xs font-medium text-emerald-600">
          Profile updated!
        </p>
      )}
    </Card>
  );
}
