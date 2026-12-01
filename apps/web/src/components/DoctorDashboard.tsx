"use client";
import React, { useEffect, useState } from "react";
import { DASH_COLS } from "@/components/dashboardCols";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, DataTable, StatCard } from "@dpms/ui";
import { useAppointments, useEarningsSummary } from "@dpms/api-client";

const pkr = (v?: number) => `Rs ${((v ?? 0) / 100).toLocaleString()}`;

export function DoctorDashboard() {
  const [hospitalId, setHospitalId] = useState("");
  useEffect(() => {
    setHospitalId(localStorage.getItem("dpms_hospital_id") ?? "");
  }, []);
  const today = new Date().toISOString().slice(0, 10);
  const { data: appts = [] } = useAppointments(hospitalId || "all", today);
  const { data: e } = useEarningsSummary();
  const hospCharges = Math.max(0, (e?.gross ?? 0) - (e?.doctorShare ?? 0));
  return (
    <>
      <DashboardHeader
        today={today}
        hospitalId={hospitalId}
        setHospitalId={setHospitalId}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <StatCard
          label="Today's Appointments"
          value={String(appts.length)}
          hint={hospitalId ? "Active hospital" : "All hospitals"}
        />
        <StatCard label="Gross Fees" value={pkr(e?.gross)} />
        <StatCard label="Hospital Charges" value={pkr(hospCharges)} />
        <StatCard label="Net Doctor Income" value={pkr(e?.netIncome)} />
      </div>
      <Card title="Today's Appointments">
        <DataTable
          columns={DASH_COLS}
          rows={appts as Array<Record<string, unknown>>}
        />
      </Card>
    </>
  );
}
