"use client";
import React from "react";
import { Card, DataTable } from "@dpms/ui";

export function OnboardedDoctorsTable({
  rows,
  loading,
}: {
  rows: Array<Record<string, unknown>>;
  loading?: boolean;
}) {
  return (
    <Card title="Onboarded Doctors & Assistants">
      <DataTable
        loading={loading}
        columns={[
          {
            key: "fullName",
            label: "Doctor",
            render: (r) => `Dr. ${String(r.fullName)}`,
          },
          { key: "licenseNo", label: "License / PMDC" },
          { key: "assistants", label: "Assistants" },
        ]}
        rows={rows}
      />
    </Card>
  );
}
