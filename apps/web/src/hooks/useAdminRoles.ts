import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export type AppRole = { id: string; name: string; isSystem: boolean };

export function useAdminRoles() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin-roles"],
    queryFn: () => apiFetch<AppRole[]>("/api/admin/roles"),
  });
  const createRole = useMutation({
    mutationFn: (name: string) =>
      apiFetch("/api/admin/roles", {
        method: "POST",
        body: JSON.stringify({ name }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-roles"] }),
  });
  const roleNames = (q.data ?? []).map((r) => r.name);
  return {
    roles: q.data ?? [],
    roleNames: roleNames.length
      ? roleNames
      : ["doctor", "assistant", "admin", "staff", "marketing"],
    createRole,
  };
}
