import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export type AdminUserRow = {
  id: string;
  email: string | null;
  phone: string | null;
  role: string;
  isActive: boolean;
};

export function useAdminUsers() {
  const qc = useQueryClient();
  const users = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => apiFetch<AdminUserRow[]>("/api/admin/users"),
  });
  const create = useMutation({
    mutationFn: (b: Record<string, unknown>) =>
      apiFetch("/api/admin/users", { method: "POST", body: JSON.stringify(b) }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-users"] });
      qc.invalidateQueries({ queryKey: ["admin-stats"] });
    },
  });
  const updateRole = useMutation({
    mutationFn: ({
      id,
      ...b
    }: {
      id: string;
      role?: string;
      isActive?: boolean;
    }) =>
      apiFetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify(b),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-users"] }),
  });
  return {
    users: users.data ?? [],
    loadingUsers: users.isLoading,
    create,
    updateRole,
  };
}
