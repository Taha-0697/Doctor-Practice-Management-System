"use client";
import React from "react";
import { AdminUserForm } from "@/components/AdminUserForm";
import { AdminUsersTable } from "@/components/AdminUsersTable";
import { OnboardedDoctorsTable } from "@/components/OnboardedDoctorsTable";
import { Loader } from "@dpms/ui";
import { useAdminUsers } from "@/hooks/useAdminUsers";

export function AdminRolesSection({ onboarded, loadingStats }: { onboarded: Array<Record<string, unknown>>; loadingStats: boolean }) {
  const { users, loadingUsers, create, updateRole } = useAdminUsers();
  return (
    <div id="roles" className="grid gap-6 lg:grid-cols-3">
      <AdminUserForm onCreate={(b) => create.mutateAsync(b)} busy={create.isPending} />
      <div className="space-y-6 lg:col-span-2">
        {loadingUsers ? <Loader /> : <AdminUsersTable users={users} onUpdate={(v) => updateRole.mutate(v)} />}
        <OnboardedDoctorsTable rows={onboarded} loading={loadingStats} />
      </div>
    </div>
  );
}

