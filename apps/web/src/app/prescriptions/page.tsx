"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { MedOption } from "@/components/MedicineSearchCard";
import { PrescriptionPreview } from "@/components/PrescriptionPreview";
import { RxBuilderColumn } from "@/components/RxBuilderColumn";
import { RxHeader } from "@/components/RxHeader";
import { RoleGate } from "@dpms/ui";
import { useMedicinesSearch } from "@dpms/api-client";
import { useDoctorProfile } from "@/hooks/useDoctorProfile";
import { usePrescriptionState } from "@/hooks/usePrescriptionState";
import { useRole } from "@/hooks/useRole";

export default function PrescriptionsPage() {
  const role = useRole();
  const rx = usePrescriptionState();
  const { profile } = useDoctorProfile(role === "doctor");
  const { data: meds = [], isLoading } = useMedicinesSearch(rx.medQuery);
  return (
    <AppShell>
      <RoleGate role={role} allow={["doctor"]}>
        <RxHeader
          onSave={() => rx.savePrescription(false)}
          msg={rx.msg}
          err={rx.err}
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <RxBuilderColumn
            rx={rx}
            meds={meds as MedOption[]}
            isLoading={isLoading}
          />
          <PrescriptionPreview
            items={rx.items}
            notes={rx.notes}
            letterheadUrl={profile?.letterheadUrl}
            rxTemplateUrl={profile?.rxTemplateUrl}
          />
        </div>
      </RoleGate>
    </AppShell>
  );
}
