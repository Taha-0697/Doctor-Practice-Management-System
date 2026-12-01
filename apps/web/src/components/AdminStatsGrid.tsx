import React from "react";
import { Card } from "@dpms/ui";

type Counts = {
  users: number;
  doctors: number;
  assistants: number;
  hospitals: number;
  appointments: number;
  reviews: number;
};

export function AdminStatsGrid({ counts }: { counts?: Counts }) {
  const items = [
    ["Total Users", counts?.users ?? 0],
    ["Onboarded Doctors", counts?.doctors ?? 0],
    ["Assistants", counts?.assistants ?? 0],
    ["Practice Hospitals", counts?.hospitals ?? 0],
    ["Appointments", counts?.appointments ?? 0],
    ["Doctor Reviews", counts?.reviews ?? 0],
  ];
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
      {items.map(([label, val]) => (
        <Card key={String(label)} className="p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-1 text-2xl font-bold text-teal-700 dark:text-teal-400">
            {val}
          </p>
        </Card>
      ))}
    </div>
  );
}
