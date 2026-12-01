"use client";
import React from "react";
import { Button, Card, Input } from "@dpms/ui";
import { useUpdateAssistantPay } from "@/hooks/useUpdateAssistantPay";
import { PaySelects } from "./PaySelects";
import { HospitalSelect } from "./HospitalSelect";

export function UpdateAssistantPayCard({ rows }: { rows: Array<Record<string, unknown>> }) {
  const s = useUpdateAssistantPay(rows);
  if (rows.length === 0) return null;
  return (
    <Card>
      <h2 className="mb-3 font-semibold">Update Assistant Salary</h2>
      <div className="flex flex-wrap items-center gap-2">
        <HospitalSelect value={s.f.hospitalId} onChange={s.set("hospitalId")} label="All Hospitals" />
        <PaySelects rows={rows} targetId={s.targetId} setId={s.set("id")} payType={s.f.payType} setPayType={s.set("payType")} />
        <Input type="number" value={s.f.pkr} onChange={(e) => s.set("pkr")(e.target.value)} className="w-28" placeholder="PKR" />
        <Button onClick={s.save}>Save Pay</Button>
        {s.f.payType === "fixed" && <Button onClick={s.paySalary}>Pay Salary</Button>}
        {s.f.msg && <span className="text-xs text-emerald-600">{s.f.msg}</span>}
      </div>
    </Card>
  );
}
