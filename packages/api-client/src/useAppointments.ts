import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { BookAppointmentInput } from "@dpms/schemas";
import { apiFetch } from "./fetcher";

export function useAppointments(hospitalId?: string, date?: string) {
  const qs = new URLSearchParams();
  if (hospitalId) qs.set("hospitalId", hospitalId);
  if (date) qs.set("date", date);
  return useQuery({
    queryKey: ["appointments", hospitalId, date],
    queryFn: () => apiFetch<unknown[]>(`/api/appointments?${qs.toString()}`),
  });
}

export function useBookAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: BookAppointmentInput) =>
      apiFetch<Record<string, unknown>>("/api/appointments", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["appointments"] }),
  });
}

