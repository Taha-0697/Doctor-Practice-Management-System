"use client";
import React from "react";
import { AssistantDoctorPicker } from "@/components/AssistantDoctorPicker";
import { DoctorHospitalFields } from "@/components/DoctorHospitalFields";
import { RegisterBasicFields } from "@/components/RegisterBasicFields";

export function RegisterFormBody(p: Record<string, any>) {
  const pick = (id: string, n: string) => { p.setField("doctorId", id); p.setField("doctorName", n); };
  const docEl = <DoctorHospitalFields form={p.form} setField={p.setField} extraHosps={p.extraHosps} onAddMore={p.addMoreHosp} onRemove={p.removeHosp} />;
  const asstEl = <AssistantDoctorPicker doctorId={p.form.doctorId} doctorName={p.form.doctorName} hospitalIds={p.hospitalIds} onSelect={pick} onToggleHosp={p.toggleHosp} />;
  return (
    <>
      <RegisterBasicFields role={p.role} form={p.form} setField={p.setField} />
      {p.role === "doctor" ? docEl : asstEl}
      {p.error && <p className="text-xs font-medium text-rose-600">{p.error}</p>}
      {p.notice && <p className="text-xs font-medium text-emerald-600">{p.notice}</p>}
    </>
  );
}
