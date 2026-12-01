"use client";
import React from "react";
import { Card, DataTable } from "@dpms/ui";
import { getAdminUserCols } from "@/components/adminUserColumns";
import { useAdminRoles } from "@/hooks/useAdminRoles";
import type { AdminUserRow } from "@/hooks/useAdminUsers";

type UpdateFn = (v: { id: string; role?: string; isActive?: boolean }) => void;

export function AdminUsersTable({
  users,
  onUpdate,
}: {
  users: AdminUserRow[];
  onUpdate: UpdateFn;
}) {
  const { roleNames } = useAdminRoles();
  return (
    <Card title="Users & Roles">
      <DataTable
        columns={getAdminUserCols(roleNames, onUpdate)}
        rows={users as Array<Record<string, unknown>>}
      />
    </Card>
  );
}
