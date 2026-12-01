"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";
import { StatCard } from "@dpms/ui";

type Stats = {
  doctors: number;
  assistants: number;
  patients: number;
  hospitals: number;
};

export function AdminDashboard() {
  const { data } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => apiFetch<Stats>("/api/admin/stats"),
  });
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Operations & Onboarding Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard
          label="Onboarded Doctors"
          value={String(data?.doctors ?? 0)}
        />
        <StatCard label="Assistants" value={String(data?.assistants ?? 0)} />
        <StatCard label="Patients" value={String(data?.patients ?? 0)} />
        <StatCard label="Hospitals" value={String(data?.hospitals ?? 0)} />
      </div>
    </div>
  );
}
