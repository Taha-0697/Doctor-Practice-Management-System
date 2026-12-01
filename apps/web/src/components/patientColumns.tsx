import React from "react";
import Link from "next/link";
import type { Column } from "@dpms/ui";

const Actions = ({ r, role }: { r: Record<string, unknown>; role: string }) => {
  const q = `patientId=${r.id}&patientName=${encodeURIComponent(String(r.name ?? ""))}`;
  return (
    <div className="flex gap-2 text-xs">
      <Link href={`/appointments?${q}`} className="text-teal-700 underline">
        Book OPD
      </Link>
      {role === "doctor" && (
        <Link
          href={`/care-areas/icu?${q}`}
          className="text-indigo-700 underline"
        >
          Admit
        </Link>
      )}
    </div>
  );
};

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
    { key: "mobile", label: "Mobile" },
    {
      key: "id",
      label: "Action",
      render: (r) => <Actions r={r} role={role} />,
    },
  ];
}
