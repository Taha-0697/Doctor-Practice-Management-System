"use client";
import React from "react";
import { Badge, Button, type Column } from "@dpms/ui";
import { AdminRoleCell } from "@/components/AdminRoleCell";

export function getAdminUserCols(roles: string[], upd: (v: { id: string; role?: string; isActive?: boolean }) => void): Column<Record<string, unknown>>[] {
  const ed = roles.filter((x) => x !== "doctor" && x !== "assistant");
  return [
    { key: "email", label: "User", render: (r) => String(r.email ?? r.phone ?? "-") },
    { key: "role", label: "Role", render: (r) => <AdminRoleCell role={String(r.role)} editable={ed} onChange={(role) => upd({ id: String(r.id), role })} /> },
    { key: "isActive", label: "Status", render: (r) => <Badge tone={r.isActive ? "success" : "warn"}>{r.isActive ? "Active" : "Inactive"}</Badge> },
    { key: "id", label: "Action", render: (r) => <Button variant="secondary" onClick={() => upd({ id: String(r.id), isActive: !r.isActive })}>{r.isActive ? "Disable" : "Enable"}</Button> },
  ];
}
