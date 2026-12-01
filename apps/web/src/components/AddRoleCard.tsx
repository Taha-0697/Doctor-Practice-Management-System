"use client";
import React, { useState } from "react";
import { Badge, Button, Card, Input } from "@dpms/ui";
import { useAdminRoles } from "@/hooks/useAdminRoles";

export function AddRoleCard() {
  const [name, setName] = useState("");
  const { roles, createRole } = useAdminRoles();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    await createRole.mutateAsync(name);
    setName("");
  }

  return (
    <Card title="System Roles">
      <form onSubmit={submit} className="mb-3 flex items-end gap-2">
        <Input
          label="New Role Name"
          placeholder="e.g. reception"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Button type="submit" disabled={createRole.isPending}>
          Add
        </Button>
      </form>
      <div className="flex flex-wrap gap-1.5">
        {roles.map((r) => (
          <Badge key={r.id} tone={r.isSystem ? "neutral" : "success"}>
            {r.name}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
