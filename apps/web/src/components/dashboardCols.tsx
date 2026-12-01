import React from "react";
import { Badge } from "@dpms/ui";

export const DASH_COLS = [
  { key: "queueNo", label: "#" },
  { key: "patientName", label: "Patient" },
  { key: "recordNumber", label: "MR#" },
  { key: "mobile", label: "Mobile" },
  { key: "hospitalName", label: "Hospital" },
  { key: "status", label: "Status" },
  {
    key: "isExtra",
    label: "Type",
    render: (r: Record<string, unknown>) =>
      r.isExtra ? (
        <Badge tone="warn">Extra</Badge>
      ) : (
        <Badge tone="success">Regular</Badge>
      ),
  },
];

export type Pay = {
  id: string;
  period: string;
  amount: number;
  currency: string;
  paidAt: string;
};
export type AsstMe = {
  isActive: boolean;
  totalEarned: number;
  payments: Pay[];
};
export const ASST_PAY_COLS = [
  { key: "period" as const, label: "Period" },
  { key: "amount" as const, label: "Amount" },
  { key: "paidAt" as const, label: "Credited" },
];
