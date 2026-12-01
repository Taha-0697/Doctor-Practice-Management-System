"use client";
import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, DataTable } from "@dpms/ui";
import { apiFetch } from "@dpms/api-client";
import { AppShell } from "@/components/AppShell";
import { PendingAssistantCard } from "@/components/PendingAssistantCard";
import { UpdateAssistantPayCard } from "@/components/UpdateAssistantPayCard";
import {
  ASST_COLS,
  AsstRow,
  mapAssistantRows,
} from "@/components/assistantTableCols";

export default function AssistantsPage() {
  const qc = useQueryClient();
  const { data: rows = [] } = useQuery({
    queryKey: ["assistants"],
    queryFn: () => apiFetch<AsstRow[]>("/api/assistants"),
  });
  return (
    <AppShell>
      <h1 className="mb-4 text-2xl font-bold">Practice Assistants</h1>
      <div className="space-y-4">
        {rows
          .filter((r) => !r.isActive)
          .map((a) => (
            <PendingAssistantCard
              key={a.id}
              assistant={a}
              onDone={() => qc.invalidateQueries({ queryKey: ["assistants"] })}
            />
          ))}
        <UpdateAssistantPayCard rows={rows} />
        <Card>
          <DataTable rows={mapAssistantRows(rows)} columns={ASST_COLS} />
        </Card>
      </div>
    </AppShell>
  );
}
