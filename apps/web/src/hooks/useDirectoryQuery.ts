import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export type DirItem = {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
};

export function useDirectoryQuery(q: string) {
  const { data = [] } = useQuery({
    queryKey: ["dir-hospitals", q],
    queryFn: () =>
      apiFetch<DirItem[]>(
        `/api/directory/hospitals?q=${encodeURIComponent(q)}`,
      ),
  });
  return q ? data : data.slice(0, 6);
}
