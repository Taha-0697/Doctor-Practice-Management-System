import React from "react";
import { Badge, Card, DataTable } from "@dpms/ui";

export function AppointmentQueueCard({
  rows,
}: {
  rows: Array<Record<string, unknown>>;
}) {
  return (
    <Card title="Scheduled Queue">
      <DataTable
        columns={[
          { key: "queueNo", label: "Queue" },
          { key: "status", label: "Status" },
          {
            key: "isExtra",
            label: "Flag",
            render: (r) =>
              r.isExtra ? <Badge tone="warn">Extra</Badge> : "Normal",
          },
        ]}
        rows={rows}
      />
    </Card>
  );
}
