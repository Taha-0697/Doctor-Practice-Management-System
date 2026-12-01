"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { AdminDashboard } from "@/components/AdminDashboard";
import { AssistantDashboard } from "@/components/AssistantDashboard";
import { DoctorDashboard } from "@/components/DoctorDashboard";
import { useRole } from "@/hooks/useRole";

export default function DashboardPage() {
  const role = String(useRole());
  return (
    <AppShell>
      {role === "admin" || role === "staff" ? <AdminDashboard /> : role === "assistant" ? <AssistantDashboard /> : <DoctorDashboard />}
    </AppShell>
  );
}
