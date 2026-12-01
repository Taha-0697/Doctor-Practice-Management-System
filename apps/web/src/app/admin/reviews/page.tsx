"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { AdminReviewsCard } from "@/components/AdminReviewsCard";
import { Loader, RoleGate } from "@dpms/ui";
import { useAdminStats } from "@/hooks/useAdminStats";
import { useRole } from "@/hooks/useRole";

export default function AdminReviewsPage() {
  const role = useRole();
  const { stats, loadingStats, reviews } = useAdminStats();

  return (
    <AppShell>
      <RoleGate role={role} allow={["admin"]}>
        <h1 className="mb-4 text-2xl font-bold">Doctor Reviews</h1>
        {loadingStats ? (
          <Loader label="Loading reviews..." />
        ) : (
          <AdminReviewsCard
            reviews={reviews}
            doctors={stats?.onboarded ?? []}
          />
        )}
      </RoleGate>
    </AppShell>
  );
}
