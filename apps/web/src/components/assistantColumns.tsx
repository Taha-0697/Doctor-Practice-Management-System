import React from "react";
import { Badge, type Column } from "@dpms/ui";

export const ASSISTANT_COLS: Column<Record<string, unknown>>[] = [
  { key: "name", label: "Name" },
  { key: "payType", label: "Pay Type" },
  {
    key: "payAmount",
    label: "Salary (PKR)",
    render: (r) => `Rs ${(Number(r.payAmount ?? 0) / 100).toLocaleString()}`,
  },
  {
    key: "isActive",
    label: "Status",
    render: (r) => (
      <Badge tone={r.isActive ? "success" : "warn"}>
        {r.isActive ? "Active" : "Pending"}
      </Badge>
    ),
  },
];
