import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, DataTable } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";
import { apptColumns } from "./appointmentCols";

export function AppointmentQueueCard({
  rows,
}: {
  rows: Array<Record<string, unknown>>;
}) {
  const qc = useQueryClient();
  const onStatus = async (id: string, status: string) => {
    await apiFetch(`/api/appointments/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    qc.invalidateQueries({ queryKey: ["appointments"] });
  };
  return (
    <Card title="Scheduled Queue">
      <DataTable columns={apptColumns(onStatus)} rows={rows} />
    </Card>
  );
}
