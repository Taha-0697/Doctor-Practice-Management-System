"use client";
import React from "react";
import { AppShell } from "@/components/AppShell";
import { AddRoleCard } from "@/components/AddRoleCard";
import { AdminUserForm } from "@/components/AdminUserForm";
import { AdminUsersTable } from "@/components/AdminUsersTable";
import { Loader, RoleGate } from "@dpms/ui";
import { useAdminUsers } from "@/hooks/useAdminUsers";
import { useRole } from "@/hooks/useRole";

export default function AdminRolesPage() {
  const role = useRole();
  const { users, loadingUsers, create, updateRole } = useAdminUsers();

  return (
    <AppShell>
      <RoleGate role={role} allow={["admin"]}>
        <h1 className="mb-4 text-2xl font-bold">Role Management</h1>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4">
            <AddRoleCard />
            <AdminUserForm
              onCreate={(b) => create.mutateAsync(b)}
              busy={create.isPending}
            />
          </div>
          <div className="lg:col-span-2">
            {loadingUsers ? (
              <Loader label="Loading users..." />
            ) : (
              <AdminUsersTable
                users={users}
                onUpdate={(v) => updateRole.mutate(v)}
              />
            )}
          </div>
        </div>
      </RoleGate>
    </AppShell>
  );
}
