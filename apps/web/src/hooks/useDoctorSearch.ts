import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export type DocOption = { id: string; fullName: string; licenseNo: string };
export type HospOption = { id: string; name: string; city: string };

export function useDoctorSearch(q: string, doctorId: string) {
  const docs = useQuery({
    queryKey: ["doctors-search", q],
    queryFn: () =>
      apiFetch<DocOption[]>(`/api/doctors/search?q=${encodeURIComponent(q)}`),
  });
  const hosps = useQuery({
    queryKey: ["doc-hosps", doctorId],
    queryFn: () => apiFetch<HospOption[]>(`/api/doctors/${doctorId}/hospitals`),
    enabled: !!doctorId,
  });
  return { docs: docs.data ?? [], hosps: hosps.data ?? [] };
}
