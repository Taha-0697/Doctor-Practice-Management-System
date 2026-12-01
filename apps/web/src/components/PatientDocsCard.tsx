"use client";
import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, FileUploader } from "@dpms/ui";
import { PatientDocRow } from "./PatientDocRow";
import { type PatientDoc } from "./patientTypes";
import { uploadDoc } from "./patientActions";

export function PatientDocsCard({
  patientId,
  docs,
}: {
  patientId: string;
  docs: PatientDoc[];
}) {
  const qc = useQueryClient();
  const refresh = () =>
    qc.invalidateQueries({ queryKey: ["patient-timeline", patientId] });
  return (
    <Card title="Medical Records & Documents">
      <FileUploader
        label="Upload Lab Report, X-Ray, Image or PDF"
        onFile={(f) => uploadDoc(patientId, f, refresh)}
      />
      <div className="mt-3 space-y-2 text-xs">
        {docs.map((d) => (
          <PatientDocRow key={d.id} d={d} />
        ))}
      </div>
    </Card>
  );
}
