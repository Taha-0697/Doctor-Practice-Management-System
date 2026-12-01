import React from "react";
import Link from "next/link";
import type { Column } from "@dpms/ui";

export function getPatientColumns(
  role: string,
): Column<Record<string, unknown>>[] {
  return [
    { key: "recordNumber", label: "MR #" },
    {
      key: "name",
      label: "Name",
      render: (r) =>
        role === "doctor" ? (
          <Link href={`/patients/${r.id}`} className="text-teal-700 underline">
            {String(r.name)}
          </Link>
        ) : (
          String(r.name)
        ),
    },
    { key: "nic", label: "NIC" },
    { key: "mobile", label: "Mobile" },
  ];
}
