"use client";
import React from "react";
import { HospitalSelect } from "./HospitalSelect";

export function DashboardHeader({ today, hospitalId, setHospitalId }: { today: string; hospitalId: string; setHospitalId: (v: string) => void }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-teal-700 via-emerald-700 to-cyan-700 p-5 text-white shadow-sm">
      <div>
        <h1 className="text-2xl font-bold">Practice Dashboard</h1>
        <p className="text-xs text-teal-100">Today ({today}) · Hospital-wise Queue & Revenue</p>
      </div>
      <div className="text-slate-900">
        <HospitalSelect value={hospitalId} onChange={setHospitalId} label="All Hospitals" />
      </div>
    </div>
  );
}
