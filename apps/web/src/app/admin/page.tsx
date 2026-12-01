"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { AdminStatsGrid } from "@/components/AdminStatsGrid";
import { OnboardedDoctorsTable } from "@/components/OnboardedDoctorsTable";
import { Loader, RoleGate } from "@dpms/ui";
import { useAdminStats } from "@/hooks/useAdminStats";
import { useRole } from "@/hooks/useRole";

export default function AdminOverviewPage() {
  const role = useRole();
  const { stats, loadingStats } = useAdminStats();

  return (
    <AppShell>
      <RoleGate role={role} allow={["admin"]}>
        <h1 className="mb-4 text-2xl font-bold">Overview Dashboard</h1>
        {loadingStats ? <Loader label="Loading system stats..." /> : <AdminStatsGrid counts={stats?.counts} />}
        <OnboardedDoctorsTable rows={stats?.onboarded ?? []} loading={loadingStats} />
      </RoleGate>
    </AppShell>
  );
}
