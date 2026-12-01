"use client";
import React from "react";
import { Button, Card } from "@dpms/ui";
import { AdminBasicInputs } from "@/components/AdminBasicInputs";
import { AdminRoleFields } from "@/components/AdminRoleFields";
import { useAdminRoles } from "@/hooks/useAdminRoles";
import { useAdminUserFormState } from "@/hooks/useAdminUserFormState";

export function AdminUserForm({ onCreate, busy }: { onCreate: (b: Record<string, unknown>) => Promise<unknown>; busy?: boolean }) {
  const { f, set, patch, submit } = useAdminUserFormState(onCreate);
  const { roleNames } = useAdminRoles();

  return (
    <Card title="Register User (Any Role)">
      <form onSubmit={submit} className="space-y-2.5">
        <select value={f.role} onChange={set("role")} className="w-full rounded-xl border px-3 py-2 text-sm dark:bg-slate-800">
          {roleNames.map((r) => <option key={r} value={r}>{r.toUpperCase()}</option>)}
        </select>
        <AdminBasicInputs f={f} set={set} />
        <AdminRoleFields f={f} patch={patch} />
        <Button type="submit" disabled={busy} className="w-full">{busy ? "Creating..." : "Create User"}</Button>
      </form>
    </Card>
  );
}
